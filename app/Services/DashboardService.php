<?php

namespace App\Services;

use App\Models\Appliance;
use App\Models\WarrantyClaim;
use App\Models\WarrantyPolicy;

class DashboardService
{
    /**
     * @return array{
     *     stats: array{appliances: int, activeWarranties: int, pendingClaims: int, approvedClaims: int},
     *     recentClaims: \Illuminate\Database\Eloquent\Collection<int, WarrantyClaim>
     * }
     */
    public function dashboardData(): array
    {
        return [
            'stats' => [
                'appliances' => Appliance::count(),
                'activeWarranties' => WarrantyPolicy::whereDate('warranty_expiry', '>=', today())->count(),
                'pendingClaims' => WarrantyClaim::where('claim_status', 'pending')->count(),
                'approvedClaims' => WarrantyClaim::where('claim_status', 'approved')->count(),
            ],
            'recentClaims' => WarrantyClaim::with(['warrantyPolicy.appliance.customer'])
                ->orderByDesc('claim_date')
                ->orderByDesc('id')
                ->limit(5)
                ->get(),
        ];
    }
}
