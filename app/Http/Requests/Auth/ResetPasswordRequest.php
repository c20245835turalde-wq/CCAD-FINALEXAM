<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\Concerns\SanitizesTextInput;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rules;

class ResetPasswordRequest extends FormRequest
{
    use SanitizesTextInput;

    protected function prepareForValidation(): void
    {
        $this->sanitizeTextFields(['token', 'email']);
        $this->merge([
            'email' => is_string($this->input('email')) ? mb_strtolower($this->input('email')) : $this->input('email'),
        ]);
    }

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'token' => ['required', 'string'],
            'email' => ['required', 'string', 'email', 'max:255'],
            'password' => ['required', 'confirmed', Rules\Password::defaults()],
            'password_confirmation' => ['required', 'string'],
        ];
    }
}
