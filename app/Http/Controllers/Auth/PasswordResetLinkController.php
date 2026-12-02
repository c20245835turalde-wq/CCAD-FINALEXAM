<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
<<<<<<< HEAD
use App\Http\Requests\Auth\PasswordResetLinkRequest;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
=======
use App\Http\Requests\Auth\StorePasswordResetLinkRequest;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use Inertia\Inertia;
use Inertia\Response;

class PasswordResetLinkController extends Controller
{
    /**
     * Show the password reset link request page.
     */
    public function create(Request $request): Response
    {
        return Inertia::render('auth/forgot-password', [
            'status' => $request->session()->get('status'),
        ]);
    }

    /**
     * Handle an incoming password reset link request.
     *
     * @throws ValidationException
     */
<<<<<<< HEAD
    public function store(PasswordResetLinkRequest $request, AccountService $service): RedirectResponse
    {
        $service->sendPasswordResetLink($request->validated('email'));
=======
    public function store(StorePasswordResetLinkRequest $request, AccountService $service): RedirectResponse
    {
        $service->sendPasswordResetLink($request->validated()['email']);
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27

        return back()->with('status', __('A reset link will be sent if the account exists.'));
    }
}
