<?php

namespace App\Http\Requests\Auth;

<<<<<<< HEAD
=======
use Illuminate\Contracts\Validation\ValidationRule;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use Illuminate\Foundation\Http\FormRequest;

class ConfirmPasswordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

<<<<<<< HEAD
    public function rules(): array
    {
        return ['password' => ['required', 'string']];
=======
    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'password' => ['required', 'string', 'current_password'],
        ];
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    }
}
