<?php

namespace App\Http\Requests\Settings;

<<<<<<< HEAD
use App\Http\Requests\Concerns\SanitizesTextInput;
=======
use App\Http\Requests\Concerns\SanitizesInput;
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
use App\Models\User;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class ProfileUpdateRequest extends FormRequest
{
<<<<<<< HEAD
    use SanitizesTextInput;

    protected function prepareForValidation(): void
    {
        $this->sanitizeTextFields(['name', 'email']);
        $this->merge([
            'email' => is_string($this->input('email')) ? mb_strtolower($this->input('email')) : $this->input('email'),
        ]);
=======
    use SanitizesInput;

    protected function prepareForValidation(): void
    {
        $this->merge($this->sanitizedStrings(['name', 'email']));

        if (is_string($this->input('email'))) {
            $this->merge(['email' => strtolower($this->input('email'))]);
        }
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:255'],

            'email' => [
                'required',
                'string',
                'lowercase',
                'email',
                'max:255',
                Rule::unique(User::class)->ignore($this->user()->id),
            ],
        ];
    }
}
