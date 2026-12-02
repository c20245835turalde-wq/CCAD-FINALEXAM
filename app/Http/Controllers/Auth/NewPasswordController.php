<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
<<<<<<< HEAD
use App\Http\Requests\Auth\ResetPasswordRequest;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
=======
use App\Http\Requests\Auth\StorePasswordResetRequest;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Password;
use Illuminate\Validation\ValidationException;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use Inertia\Inertia;
use Inertia\Response;

class NewPasswordController extends Controller
{
    public function create(Request $request): Response
    {
        return Inertia::render('auth/reset-password', [
            'email' => $request->email,
            'token' => $request->route('token'),
        ]);
    }

<<<<<<< HEAD
    public function store(ResetPasswordRequest $request, AccountService $service): RedirectResponse
    {
        $service->resetPassword($request->validated());

        return to_route('login')->with('status', __('passwords.reset'));
=======
    /**
     * Handle an incoming new password request.
     *
     * @throws ValidationException
     */
    public function store(StorePasswordResetRequest $request, AccountService $service): RedirectResponse
    {
        $validated = $request->validated();

        $status = $service->resetPassword($validated);

        if ($status === Password::PasswordReset) {
            return to_route('login')->with('status', __($status));
        }

        throw ValidationException::withMessages([
            'email' => [__($status)],
        ]);
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    }
}
