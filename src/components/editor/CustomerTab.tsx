import React from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
export function CustomerTab() {
  const store = useWorkOrderStore();
  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">
          بيانات العميل
        </h3>
        <div className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          {store.customer.fields.map((field, idx) =>
          <Input
            key={idx}
            label={field.label.replace(':', '')}
            value={field.value}
            onChange={(e) => store.updateCustomerField(idx, e.target.value)} />

          )}
        </div>
      </div>
    </div>);

}