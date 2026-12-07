<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\SanitizesTextInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class DashboardRequest extends FormRequest
{
    use SanitizesTextInput;

    protected function prepareForValidation(): void
    {
        $this->sanitizeTextFields(['status', 'search', 'claim_date_from', 'claim_date_to']);
    }

    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $claimDateToRules = ['nullable', 'date'];

        if ($this->filled('claim_date_from')) {
            $claimDateToRules[] = 'after_or_equal:claim_date_from';
        }

        return [
            'status' => ['nullable', 'in:all,pending,approved,rejected'],
            'search' => ['nullable', 'string', 'max:100'],
            'claim_date_from' => ['nullable', 'date'],
            'claim_date_to' => $claimDateToRules,
        ];
    }
}
