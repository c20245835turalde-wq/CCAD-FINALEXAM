<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;

class StoreApplianceRequest extends ApplianceRequest
{
<<<<<<< HEAD
    protected function customerPhoneRules(): array
    {
        return [];
=======
    use Concerns\SanitizesInput;

    protected function prepareForValidation(): void
    {
        $this->merge($this->sanitizedStrings([
            'customer_name',
            'customer_phone',
            'appliance_type',
            'model_number',
            'serial_number',
            'purchase_date',
            'warranty_expiry',
        ]));

        if (is_string($this->input('serial_number'))) {
            $this->merge(['serial_number' => mb_strtoupper($this->input('serial_number'))]);
        }
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    }

    protected function serialNumberRules(): array
    {
<<<<<<< HEAD
        return [Rule::unique('appliances', 'serial_number')];
=======
        return true;
    }

    /**
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'customer_name' => ['required', 'string', 'max:255'],
            'customer_phone' => ['required', 'string', 'max:30', 'regex:/^(?=.*\d)\+?[0-9\s().-]+$/'],
            'appliance_type' => ['required', 'string', 'max:100'],
            'model_number' => ['required', 'string', 'max:100'],
            'serial_number' => ['required', 'string', 'max:100', Rule::unique('appliances', 'serial_number')],
            'purchase_date' => ['required', 'date'],
            'warranty_expiry' => ['required', 'date', 'after_or_equal:purchase_date'],
        ];
    }

    public function messages(): array
    {
        return [
            'customer_phone.regex' => 'Enter a valid phone number.',
            'serial_number.unique' => 'This serial number is already registered.',
            'warranty_expiry.after_or_equal' => 'The warranty must expire on or after the purchase date.',
        ];
>>>>>>> 7d9fd378136c1ecab2ffb7547e458d6fe07bac27
    }
}
