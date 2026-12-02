<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
<<<<<<< HEAD
use App\Http\Requests\Auth\StoreUserRequest;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
=======
use App\Http\Requests\Auth\RegisterUserRequest;
use App\Services\AccountService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    /**
     * Show the registration page.
     */
    public function create(): Response
    {
        return Inertia::render('auth/register');
    }

    /**
     * Handle an incoming registration request.
     *
     * @throws ValidationException
     */
<<<<<<< HEAD
    public function store(StoreUserRequest $request, AccountService $service): RedirectResponse
    {
        $service->register($request->validated());
=======
    public function store(RegisterUserRequest $request, AccountService $service): RedirectResponse
    {
        $user = $service->register($request->validated());

        Auth::login($user);
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27

        return to_route('dashboard');
    }
}
