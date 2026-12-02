<?php

namespace App\Services;

use App\Models\Appliance;
use App\Models\Customer;
use App\Models\WarrantyClaim;
use App\Models\WarrantyPolicy;
use Carbon\CarbonImmutable;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class WarrantyService
{
<<<<<<< HEAD
    public function applianceListing(): LengthAwarePaginator
=======
    public function applianceListings(): LengthAwarePaginator
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    {
        return Appliance::query()
            ->select(['id', 'customer_id', 'appliance_type', 'model_number', 'serial_number', 'purchase_date'])
            ->with([
                'customer:id,name,phone',
                'warrantyPolicy:id,appliance_id,warranty_expiry',
            ])
            ->orderByDesc('id')
            ->paginate(15)
            ->withQueryString();
    }

<<<<<<< HEAD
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
=======
    public function claimListings(): LengthAwarePaginator
    {
        return WarrantyClaim::query()
            ->select(['id', 'warranty_policy_id', 'claim_date', 'defect_description', 'claim_status'])
            ->with([
                'warrantyPolicy:id,appliance_id',
                'warrantyPolicy.appliance:id,customer_id,appliance_type,serial_number',
                'warrantyPolicy.appliance.customer:id,name',
                'payout:id,warranty_claim_id,approved_amount',
            ])
            ->orderByDesc('claim_date')
            ->paginate(15)
            ->withQueryString();
    }

>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    public function appliancesForClaimForm(): Collection
    {
        return Appliance::query()
            ->select(['id', 'customer_id', 'appliance_type', 'serial_number'])
            ->with('customer:id,name')
            ->orderBy('serial_number')
            ->get();
    }

<<<<<<< HEAD
=======
    public function hasAppliances(): bool
    {
        return Appliance::exists();
    }

>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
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
