<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\UpdatePasswordRequest;
use App\Services\AccountService;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PasswordController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('settings/password', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => $request->session()->get('status'),
        ]);
    }

<<<<<<< HEAD
    public function update(UpdatePasswordRequest $request, AccountService $service): RedirectResponse
    {
        $service->updatePassword($request->user(), $request->validated('password'));
=======
    /**
     * Update the user's password.
     */
    public function update(UpdatePasswordRequest $request, AccountService $service): RedirectResponse
    {
        $validated = $request->validated();

        $service->updatePassword($request->user(), $validated['password']);
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27

        return back();
    }
}
