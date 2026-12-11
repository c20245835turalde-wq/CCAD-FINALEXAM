<?php

use App\Http\Controllers\ApplianceController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\WarrantyClaimController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');

    Route::resource('appliances', ApplianceController::class)->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);
    Route::resource('warranty-claims', WarrantyClaimController::class)->only(['index', 'create', 'store', 'edit', 'update', 'destroy']);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
