<?php

namespace App\Http\Requests\Settings;

<<<<<<< HEAD
=======
use Illuminate\Contracts\Validation\ValidationRule;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules\Password;

class UpdatePasswordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

<<<<<<< HEAD
=======
    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    public function rules(): array
    {
        return [
            'current_password' => ['required', 'current_password'],
            'password' => ['required', Password::defaults(), 'confirmed'],
        ];
    }
}
