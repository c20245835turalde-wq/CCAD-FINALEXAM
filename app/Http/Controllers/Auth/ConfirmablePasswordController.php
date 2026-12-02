<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\ConfirmPasswordRequest;
<<<<<<< HEAD
use App\Services\AccountService;
=======
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ConfirmablePasswordController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('auth/confirm-password');
    }

<<<<<<< HEAD
    public function store(ConfirmPasswordRequest $request, AccountService $service): RedirectResponse
    {
        $service->confirmPassword($request->user(), $request->validated('password'));
=======
    /**
     * Confirm the user's password.
     */
    public function store(ConfirmPasswordRequest $request): RedirectResponse
    {
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
        $request->session()->put('auth.password_confirmed_at', time());

        return redirect()->intended(route('dashboard', absolute: false));
    }
}
