<?php

namespace App\Services;

use App\Models\Appliance;
use App\Models\WarrantyClaim;
use App\Models\WarrantyPolicy;
use Illuminate\Database\Eloquent\Builder;

class DashboardService
{
    /**
     * @return array{
     *     stats: array{appliances: int, activeWarranties: int, pendingClaims: int, approvedClaims: int, rejectedClaims: int},
     *     recentClaims: \Illuminate\Database\Eloquent\Collection<int, WarrantyClaim>,
     *     filters: array{status: string, search: string, claim_date_from: string, claim_date_to: string}
     * }
     */
    public function dashboardData(array $filters = []): array
    {
        $claims = WarrantyClaim::query()
            ->with(['warrantyPolicy.appliance.customer', 'payout'])
            ->when(
                ($filters['status'] ?? 'all') !== 'all',
                fn (Builder $query) => $query->where('claim_status', $filters['status']),
            )
            ->when($filters['search'] ?? null, function (Builder $query, string $search) {
                $query->where(function (Builder $query) use ($search) {
                    $query->where('defect_description', 'like', "%{$search}%")
                        ->orWhereHas('warrantyPolicy.appliance', function (Builder $query) use ($search) {
                            $query->where('appliance_type', 'like', "%{$search}%")
                                ->orWhere('model_number', 'like', "%{$search}%")
                                ->orWhere('serial_number', 'like', "%{$search}%")
                                ->orWhereHas('customer', fn (Builder $query) => $query->where('name', 'like', "%{$search}%"));
                        });
                });
            })
            ->when($filters['claim_date_from'] ?? null, fn (Builder $query, string $date) => $query->whereDate('claim_date', '>=', $date))
            ->when($filters['claim_date_to'] ?? null, fn (Builder $query, string $date) => $query->whereDate('claim_date', '<=', $date))
            ->orderByDesc('claim_date')
            ->orderByDesc('id')
            ->limit(5);

        return [
            'stats' => [
                'appliances' => Appliance::count(),
                'activeWarranties' => WarrantyPolicy::whereDate('warranty_expiry', '>=', today())->count(),
                'pendingClaims' => WarrantyClaim::where('claim_status', 'pending')->count(),
                'approvedClaims' => WarrantyClaim::where('claim_status', 'approved')->count(),
                'rejectedClaims' => WarrantyClaim::where('claim_status', 'rejected')->count(),
            ],
            'recentClaims' => $claims->get(),
            'filters' => [
                'status' => $filters['status'] ?? 'all',
                'search' => $filters['search'] ?? '',
                'claim_date_from' => $filters['claim_date_from'] ?? '',
                'claim_date_to' => $filters['claim_date_to'] ?? '',
            ],
        ];
    }
}
