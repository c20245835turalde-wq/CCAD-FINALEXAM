<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\DeleteProfileRequest;
use App\Http\Requests\Settings\ProfileUpdateRequest;
use App\Services\AccountService;
use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        return Inertia::render('settings/profile', [
            'mustVerifyEmail' => $request->user() instanceof MustVerifyEmail,
            'status' => $request->session()->get('status'),
        ]);
    }

<<<<<<< HEAD
=======
    /**
     * Update the user's profile settings.
     */
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    public function update(ProfileUpdateRequest $request, AccountService $service): RedirectResponse
    {
        $service->updateProfile($request->user(), $request->validated());

        return to_route('profile.edit');
    }

<<<<<<< HEAD
    public function destroy(DeleteProfileRequest $request, AccountService $service): RedirectResponse
    {
        $user = $request->user();
=======
    /**
     * Delete the user's account.
     */
    public function destroy(DeleteProfileRequest $request, AccountService $service): RedirectResponse
    {
        $user = $request->user();

        auth()->logout();
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
        $service->delete($user);

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
