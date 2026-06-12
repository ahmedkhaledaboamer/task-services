import React, { useState } from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
import { Plus } from 'lucide-react';
export function ServicesTab() {
  const store = useWorkOrderStore();
  const [newService, setNewService] = useState('');
  const handleAdd = () => {
    if (!newService) return;
    store.addService(newService);
    setNewService('');
  };
  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">الخدمات</h3>

        <div className="flex gap-2 mb-6">
          <Input
            placeholder="إضافة خدمة جديدة..."
            value={newService}
            onChange={(e) => setNewService(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()} />
          
          <button
            onClick={handleAdd}
            className="px-4 bg-teal-600 text-white rounded-md hover:bg-teal-700">
            
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 grid grid-cols-1 gap-3">
          {store.services.items.map((service) =>
          <label
            key={service.id}
            className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-md cursor-pointer">
            
              <input
              type="checkbox"
              checked={service.selected}
              onChange={() => store.toggleService(service.id)}
              className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500" />
            
              <span className="text-sm dark:text-gray-200">
                {service.label}
              </span>
            </label>
          )}
        </div>
      </div>
    </div>);

}