import React from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
export function VehicleTab() {
  const store = useWorkOrderStore();
  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">
          بيانات المركبة
        </h3>
        <div className="grid grid-cols-2 gap-4 bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          {store.vehicle.columns.map((col, idx) =>
          <Input
            key={idx}
            label={col}
            value={store.vehicle.values[idx]}
            onChange={(e) => store.updateVehicleValue(idx, e.target.value)} />

          )}
        </div>
      </div>
    </div>);

}