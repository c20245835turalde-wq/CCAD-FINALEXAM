<?php

namespace App\Http\Requests;

use App\Models\Appliance;
use Illuminate\Validation\Rule;

class UpdateApplianceRequest extends ApplianceRequest
{
    protected function customerPhoneRules(): array
    {
        $appliance = $this->route('appliance');
        $customerId = $appliance instanceof Appliance
            ? $appliance->customer_id
            : Appliance::query()->whereKey((string) $appliance)->value('customer_id');

        return [Rule::unique('customers', 'phone')->ignore($customerId)];
    }

    protected function serialNumberRules(): array
    {
        $appliance = $this->route('appliance');
        $applianceId = $appliance instanceof Appliance
            ? $appliance->id
            : $appliance;

        return [Rule::unique('appliances', 'serial_number')->ignore($applianceId)];
    }
}
