import React, { useState } from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
import { Plus, Trash2 } from 'lucide-react';
export function InspectionTab() {
  const store = useWorkOrderStore();
  const [newChecklist, setNewChecklist] = useState('');
  const handleAddChecklist = () => {
    if (!newChecklist) return;
    store.addChecklist(newChecklist);
    setNewChecklist('');
  };
  return (
    <div className="space-y-8 p-4">
      {/* Checklist Section */}
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">
          ملاحظات المركبة (القائمة)
        </h3>

        <div className="flex gap-2 mb-4">
          <Input
            placeholder="إضافة ملاحظة فحص..."
            value={newChecklist}
            onChange={(e) => setNewChecklist(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddChecklist()} />
          
          <button
            onClick={handleAddChecklist}
            className="px-4 bg-teal-600 text-white rounded-md hover:bg-teal-700">
            
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 grid grid-cols-2 gap-3">
          {store.checklist.items.map((item) =>
          <label
            key={item.id}
            className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700/50 rounded-md cursor-pointer">
            
              <input
              type="checkbox"
              checked={item.checked}
              onChange={() => store.toggleChecklist(item.id)}
              className="w-4 h-4 text-teal-600 rounded border-gray-300 focus:ring-teal-500" />
            
              <span className="text-sm dark:text-gray-200">{item.label}</span>
            </label>
          )}
        </div>
      </div>

      {/* Damage Diagram Editor */}
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">
          الفحص النظري (الرسم)
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          انقر على الرسم في المعاينة لإضافة علامات الضرر.
        </p>

        <div className="space-y-2">
          {store.damageLocations.length === 0 ?
          <div className="text-sm text-gray-400 text-center py-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              لا توجد علامات ضرر مضافة
            </div> :

          store.damageLocations.map((loc) =>
          <div
            key={loc.id}
            className="flex items-center gap-3 bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700">
            
                <div className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs font-bold shrink-0">
                  {loc.number}
                </div>
                <div className="flex-1 text-sm dark:text-gray-200">
                  {loc.viewId === 'side1' ?
              'جانب أيمن' :
              loc.viewId === 'side2' ?
              'جانب أيسر' :
              loc.viewId === 'top' ?
              'أعلى' :
              loc.viewId === 'front' ?
              'أمامي' :
              'خلفي'}
                </div>
                <button
              onClick={() => store.removeDamageLocation(loc.id)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-md">
              
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
          )
          }
        </div>
      </div>
    </div>);

}