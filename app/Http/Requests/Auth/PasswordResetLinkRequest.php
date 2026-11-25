<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\Concerns\SanitizesTextInput;
use Illuminate\Foundation\Http\FormRequest;

class PasswordResetLinkRequest extends FormRequest
{
    use SanitizesTextInput;

    protected function prepareForValidation(): void
    {
        $this->sanitizeTextFields(['email']);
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
        return ['email' => ['required', 'string', 'email', 'max:255']];
    }
}
