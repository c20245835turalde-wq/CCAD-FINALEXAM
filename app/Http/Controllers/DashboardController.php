<?php

namespace App\Http\Controllers;

use App\Http\Requests\DashboardRequest;
use App\Services\DashboardService;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(DashboardRequest $request, DashboardService $service): Response
    {
        return Inertia::render('dashboard', $service->dashboardData($request->validated()));
    }
}
