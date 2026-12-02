<?php

namespace App\Http\Requests;

use Illuminate\Validation\Rule;

class StoreApplianceRequest extends ApplianceRequest
{
    protected function customerPhoneRules(): array
    {
        return [];
    }

    protected function serialNumberRules(): array
    {
        return [Rule::unique('appliances', 'serial_number')];
    }
}
