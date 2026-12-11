<?php

namespace App\Http\Controllers;

use App\Http\Requests\ApplianceIndexRequest;
use App\Http\Requests\StoreApplianceRequest;
use App\Http\Requests\UpdateApplianceRequest;
use App\Models\Appliance;
use App\Services\WarrantyService;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ApplianceController extends Controller
{
    public function index(ApplianceIndexRequest $request, WarrantyService $service): Response
    {
        return Inertia::render('appliances/index', $service->applianceListing($request->validated()));
    }

    public function create(): Response
    {
        return Inertia::render('appliances/create');
    }

    public function store(StoreApplianceRequest $request, WarrantyService $service): RedirectResponse
    {
        $service->createAppliance($request->validated());

        return to_route('appliances.index')->with('success', 'Appliance registered successfully.');
    }

    public function edit(Appliance $appliance): Response
    {
        $appliance->load(['customer', 'warrantyPolicy']);

        return Inertia::render('appliances/edit', [
            'appliance' => $appliance,
        ]);
    }

    public function update(UpdateApplianceRequest $request, Appliance $appliance, WarrantyService $service): RedirectResponse
    {
        $service->updateAppliance($appliance, $request->validated());

        return to_route('appliances.index')->with('success', 'Appliance updated successfully.');
    }

    public function destroy(Appliance $appliance, WarrantyService $service): RedirectResponse
    {
        $service->deleteAppliance($appliance);

        return to_route('appliances.index')->with('success', 'Appliance deleted successfully.');
    }
}
