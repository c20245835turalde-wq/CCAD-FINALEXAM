<?php

namespace App\Http\Requests;

use App\Http\Requests\Concerns\SanitizesTextInput;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

abstract class ApplianceRequest extends FormRequest
{
    use SanitizesTextInput;

    public const TYPES = [
        'Major appliances',
        'Small appliances',
        'Consumer electronic',
    ];

    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->sanitizeTextFields([
            'customer_name',
            'appliance_type',
            'model_number',
            'serial_number',
        ]);
        $this->sanitizePhone('customer_phone');

        if (is_string($this->input('serial_number'))) {
            $this->merge([
                'serial_number' => mb_strtoupper($this->input('serial_number')),
            ]);
        }
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => array_merge(
                ['required', 'string', 'max:30', 'regex:/^\+?[0-9]+$/'],
                $this->customerPhoneRules(),
            ),
            'appliance_type' => ['required', 'string', 'max:100', Rule::in(self::TYPES)],
            'model_number' => ['required', 'string', 'max:100', 'regex:/^[0-9]+$/'],
            'serial_number' => array_merge(
                ['required', 'string', 'max:100'],
                $this->serialNumberRules(),
            ),
            'purchase_date' => ['required', 'date'],
            'warranty_expiry' => ['required', 'date', 'after_or_equal:purchase_date'],
        ];
    }

    public function messages(): array
    {
        return [
            'customer_phone.regex' => 'Enter a valid phone number.',
            'customer_phone.unique' => 'A customer with this phone number already exists.',
            'appliance_type.in' => 'Select a valid appliance type.',
            'model_number.regex' => 'Model number must contain numbers only.',
            'serial_number.unique' => 'This serial number is already registered.',
            'warranty_expiry.after_or_equal' => 'The warranty must expire on or after the purchase date.',
        ];
    }

    /**
     * @return array<ValidationRule|string>
     */
    abstract protected function customerPhoneRules(): array;

    /**
     * @return array<ValidationRule|string>
     */
    abstract protected function serialNumberRules(): array;
}
