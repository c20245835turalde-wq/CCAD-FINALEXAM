<?php

namespace App\Services;

use App\Models\Appliance;
use App\Models\Customer;
use App\Models\WarrantyClaim;
use App\Models\WarrantyPolicy;
use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class WarrantyService
{
    /**
     * @param  array{search?: string|null, purchase_date_from?: string|null, purchase_date_to?: string|null}  $filters
     * @return array{
     *     appliances: LengthAwarePaginator,
     *     stats: array{registered: int, major: int, small: int, electronic: int},
     *     filters: array{search: string, purchase_date_from: string, purchase_date_to: string}
     * }
     */
    public function applianceListing(array $filters = []): array
    {
        $query = Appliance::query()
            ->select(['id', 'customer_id', 'appliance_type', 'model_number', 'serial_number', 'purchase_date'])
            ->with([
                'customer:id,name,phone',
                'warrantyPolicy:id,appliance_id,warranty_expiry',
            ])
            ->when($filters['search'] ?? null, function (Builder $query, string $search) {
                $query->where(function (Builder $query) use ($search) {
                    $query->where('appliance_type', 'like', "%{$search}%")
                        ->orWhere('model_number', 'like', "%{$search}%")
                        ->orWhere('serial_number', 'like', "%{$search}%")
                        ->orWhereHas('customer', function (Builder $query) use ($search) {
                            $query->where('name', 'like', "%{$search}%")
                                ->orWhere('phone', 'like', "%{$search}%");
                        });
                });
            })
            ->when($filters['purchase_date_from'] ?? null, fn (Builder $query, string $date) => $query->whereDate('purchase_date', '>=', $date))
            ->when($filters['purchase_date_to'] ?? null, fn (Builder $query, string $date) => $query->whereDate('purchase_date', '<=', $date))
            ->orderByDesc('id');

        $stats = Appliance::query()
            ->selectRaw('COUNT(*) as registered')
            ->selectRaw('COALESCE(SUM(CASE WHEN appliance_type = ? THEN 1 ELSE 0 END), 0) as major', ['Major appliances'])
            ->selectRaw('COALESCE(SUM(CASE WHEN appliance_type = ? THEN 1 ELSE 0 END), 0) as small', ['Small appliances'])
            ->selectRaw('COALESCE(SUM(CASE WHEN appliance_type = ? THEN 1 ELSE 0 END), 0) as electronic', ['Consumer electronic'])
            ->first();

        return [
            'appliances' => $query->paginate(15)->withQueryString(),
            'stats' => [
                'registered' => (int) $stats->registered,
                'major' => (int) $stats->major,
                'small' => (int) $stats->small,
                'electronic' => (int) $stats->electronic,
            ],
            'filters' => [
                'search' => $filters['search'] ?? '',
                'purchase_date_from' => $filters['purchase_date_from'] ?? '',
                'purchase_date_to' => $filters['purchase_date_to'] ?? '',
            ],
        ];
    }

    /**
     * @return array{hasAppliances: bool, claims: LengthAwarePaginator}
     */
    public function claimListing(): array
    {
        return [
            'hasAppliances' => Appliance::exists(),
            'claims' => WarrantyClaim::query()
                ->select(['id', 'warranty_policy_id', 'claim_date', 'defect_description', 'claim_status'])
                ->with([
                    'warrantyPolicy:id,appliance_id',
                    'warrantyPolicy.appliance:id,customer_id,appliance_type,serial_number',
                    'warrantyPolicy.appliance.customer:id,name',
                    'payout:id,warranty_claim_id,approved_amount',
                ])
                ->orderByDesc('claim_date')
                ->paginate(15)
                ->withQueryString(),
        ];
    }

    /**
     * @return Collection<int, Appliance>
     */
    public function appliancesForClaimForm(): Collection
    {
        return Appliance::query()
            ->select(['id', 'customer_id', 'appliance_type', 'serial_number'])
            ->with('customer:id,name')
            ->orderBy('serial_number')
            ->get();
    }

    public function hasAppliances(): bool
    {
        return Appliance::exists();
    }

    public function createAppliance(array $data): Appliance
    {
        return DB::transaction(function () use ($data) {
            $phone = $this->formatPhone($data['customer_phone']);
            $customer = Customer::firstOrCreate(
                ['phone' => $phone],
                ['name' => $this->cleanText($data['customer_name'])],
            );

            $appliance = $customer->appliances()->create([
                'appliance_type' => $this->cleanText($data['appliance_type']),
                'model_number' => $this->uppercaseText($data['model_number']),
                'serial_number' => $this->uppercaseText($data['serial_number']),
                'purchase_date' => $data['purchase_date'],
            ]);

            $appliance->warrantyPolicy()->create([
                'warranty_expiry' => $data['warranty_expiry'],
            ]);

            return $appliance->load(['customer', 'warrantyPolicy']);
        });
    }

    public function updateAppliance(Appliance $appliance, array $data): Appliance
    {
        return DB::transaction(function () use ($appliance, $data) {
            $appliance->loadMissing(['customer', 'warrantyPolicy']);

            $appliance->customer->update([
                'name' => $this->cleanText($data['customer_name']),
                'phone' => $this->formatPhone($data['customer_phone']),
            ]);

            $appliance->update([
                'appliance_type' => $this->cleanText($data['appliance_type']),
                'model_number' => $this->uppercaseText($data['model_number']),
                'serial_number' => $this->uppercaseText($data['serial_number']),
                'purchase_date' => $data['purchase_date'],
            ]);

            $appliance->warrantyPolicy->update([
                'warranty_expiry' => $data['warranty_expiry'],
            ]);

            return $appliance->refresh()->load(['customer', 'warrantyPolicy']);
        });
    }

    public function createClaim(array $data): WarrantyClaim
    {
        return DB::transaction(function () use ($data) {
            $policy = WarrantyPolicy::where('appliance_id', $data['appliance_id'])->firstOrFail();

            return $this->saveClaim($policy, null, $data);
        });
    }

    public function updateClaim(WarrantyClaim $claim, array $data): WarrantyClaim
    {
        return DB::transaction(function () use ($claim, $data) {
            $policy = WarrantyPolicy::where('appliance_id', $data['appliance_id'])->firstOrFail();

            return $this->saveClaim($policy, $claim, $data);
        });
    }

    public function deleteAppliance(Appliance $appliance): void
    {
        DB::transaction(function () use ($appliance) {
            $appliance->loadMissing('warrantyPolicy.claims.payout');

            if ($appliance->warrantyPolicy) {
                foreach ($appliance->warrantyPolicy->claims as $claim) {
                    $claim->payout()->delete();
                    $claim->delete();
                }

                $appliance->warrantyPolicy->delete();
            }

            $appliance->delete();
        });
    }

    public function deleteClaim(WarrantyClaim $claim): void
    {
        DB::transaction(function () use ($claim) {
            $claim->payout()->delete();
            $claim->delete();
        });
    }

    private function saveClaim(WarrantyPolicy $policy, ?WarrantyClaim $claim, array $data): WarrantyClaim
    {
        $claimDate = CarbonImmutable::parse($data['claim_date'])->startOfDay();
        $purchaseDate = CarbonImmutable::parse($policy->appliance->purchase_date)->startOfDay();
        $warrantyExpiry = CarbonImmutable::parse($policy->warranty_expiry)->startOfDay();
        $withinPolicy = $claimDate->betweenIncluded($purchaseDate, $warrantyExpiry);
        $status = $withinPolicy ? $data['claim_status'] : 'rejected';

        if ($status === 'approved' && ($data['approved_amount'] ?? null) === null) {
            throw ValidationException::withMessages([
                'approved_amount' => 'An approved claim requires an approved amount.',
            ]);
        }

        $attributes = [
            'warranty_policy_id' => $policy->id,
            'claim_date' => $claimDate->toDateString(),
            'defect_description' => $this->cleanText($data['defect_description']),
            'claim_status' => $status,
        ];

        if ($claim === null) {
            $claim = WarrantyClaim::create($attributes);
        } else {
            $claim->update($attributes);
        }

        if ($status === 'approved') {
            $claim->payout()->updateOrCreate([], [
                'approved_amount' => number_format((float) $data['approved_amount'], 2, '.', ''),
            ]);
        } else {
            $claim->payout()->delete();
        }

        return $claim->load(['warrantyPolicy.appliance.customer', 'payout']);
    }

    private function cleanText(string $value): string
    {
        return trim(strip_tags($value));
    }

    private function uppercaseText(string $value): string
    {
        return mb_strtoupper($this->cleanText($value));
    }

    private function formatPhone(string $value): string
    {
        $value = $this->cleanText($value);
        $hasInternationalPrefix = str_starts_with($value, '+');
        $digits = preg_replace('/\D+/', '', $value);

        return ($hasInternationalPrefix ? '+' : '').$digits;
    }
}
