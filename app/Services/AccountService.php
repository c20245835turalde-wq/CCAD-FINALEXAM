<?php

namespace App\Services;

use App\Models\User;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Auth\Events\Registered;
use Illuminate\Auth\Events\Verified;
<<<<<<< HEAD
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
=======
use Illuminate\Support\Facades\Password;
use Illuminate\Support\Str;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27

class AccountService
{
    public function register(array $data): User
    {
        $user = User::create([
            'name' => $data['name'],
            'email' => $data['email'],
<<<<<<< HEAD
            'password' => Hash::make($data['password']),
        ]);

        event(new Registered($user));
        Auth::login($user);
=======
            'password' => $data['password'],
        ]);

        event(new Registered($user));
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27

        return $user;
    }

    public function updateProfile(User $user, array $data): void
    {
        $user->fill($data);

        if ($user->isDirty('email')) {
            $user->email_verified_at = null;
        }

        $user->save();
    }

    public function updatePassword(User $user, string $password): void
    {
<<<<<<< HEAD
        $user->update(['password' => Hash::make($password)]);
=======
        $user->update(['password' => $password]);
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    }

    public function delete(User $user): void
    {
<<<<<<< HEAD
        Auth::guard('web')->logout();
        $user->delete();
    }

    public function logout(): void
    {
        Auth::guard('web')->logout();
    }

    public function hasVerifiedEmail(User $user): bool
    {
        return $user->hasVerifiedEmail();
    }

    public function sendPasswordResetLink(string $email): void
    {
        Password::sendResetLink(['email' => $email]);
    }

    public function resetPassword(array $data): void
    {
        $password = $data['password'];

        $status = Password::reset(
            $data,
            function (User $user) use ($password) {
                $user->forceFill([
                    'password' => Hash::make($password),
                    'remember_token' => Str::random(60),
                ])->save();

                event(new PasswordReset($user));
            }
        );

        if ($status !== Password::PasswordReset) {
            throw ValidationException::withMessages([
                'email' => [__($status)],
            ]);
        }
    }

    public function confirmPassword(User $user, string $password): void
    {
        if (! Auth::guard('web')->validate([
            'email' => $user->email,
            'password' => $password,
        ])) {
            throw ValidationException::withMessages([
                'password' => __('auth.password'),
            ]);
        }
    }

    public function sendVerificationNotification(User $user): bool
=======
        $user->delete();
    }

    public function sendEmailVerificationNotification(User $user): bool
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    {
        if ($user->hasVerifiedEmail()) {
            return false;
        }

        $user->sendEmailVerificationNotification();

        return true;
    }

<<<<<<< HEAD
    public function verifyEmail(User $user): void
    {
        if ($user->hasVerifiedEmail()) {
            return;
        }

        if ($user->markEmailAsVerified()) {
            event(new Verified($user));
        }
    }
=======
    public function markEmailAsVerified(User $user): void
    {
        if (! $user->hasVerifiedEmail() && $user->markEmailAsVerified()) {
            event(new Verified($user));
        }
    }

    public function sendPasswordResetLink(string $email): string
    {
        return Password::sendResetLink(['email' => $email]);
    }

    public function resetPassword(array $data): string
    {
        return Password::reset($data, function (User $user) use ($data) {
            $user->forceFill([
                'password' => $data['password'],
                'remember_token' => Str::random(60),
            ])->save();

            event(new PasswordReset($user));
        });
    }
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
}
