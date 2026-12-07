<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\SanitizesTextInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class ApplianceIndexRequest extends FormRequest
{
    use SanitizesTextInput;

    protected function prepareForValidation(): void
    {
        $this->sanitizeTextFields(['search', 'purchase_date_from', 'purchase_date_to']);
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
        $purchaseDateToRules = ['nullable', 'date'];

        if ($this->filled('purchase_date_from')) {
            $purchaseDateToRules[] = 'after_or_equal:purchase_date_from';
        }

        return [
            'search' => ['nullable', 'string', 'max:100'],
            'purchase_date_from' => ['nullable', 'date'],
            'purchase_date_to' => $purchaseDateToRules,
        ];
    }
}
