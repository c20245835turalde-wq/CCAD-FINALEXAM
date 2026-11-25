<?php

namespace App\Http\Requests\Concerns;

trait SanitizesTextInput
{
    /**
     * @param  list<string>  $fields
     */
    protected function sanitizeTextFields(array $fields): void
    {
        $sanitized = [];

        foreach ($fields as $field) {
            $value = $this->input($field);

            if (is_string($value)) {
                $sanitized[$field] = trim(strip_tags($value));
            }
        }

        $this->merge($sanitized);
    }

    protected function sanitizePhone(string $field): void
    {
        $value = $this->input($field);

        if (! is_string($value)) {
            return;
        }

        $value = trim(strip_tags($value));
        $formatted = preg_replace('/[\s().-]+/', '', $value);

        $this->merge([
            $field => is_string($formatted) && preg_match('/^\+?[0-9]+$/', $formatted)
                ? $formatted
                : $value,
        ]);
    }
}
