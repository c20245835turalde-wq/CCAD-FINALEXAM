<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class EmailVerificationNotificationController extends Controller
{
    /**
     * Send a new email verification notification.
     */
    public function store(Request $request, AccountService $service): RedirectResponse
    {
<<<<<<< HEAD
        if (! $service->sendVerificationNotification($request->user())) {
=======
        if (! $service->sendEmailVerificationNotification($request->user())) {
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
            return redirect()->intended(route('dashboard', absolute: false));
        }

        return back()->with('status', 'verification-link-sent');
    }
}
