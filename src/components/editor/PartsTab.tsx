import React, { useState } from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
import { Plus, Trash2 } from 'lucide-react';
export function PartsTab() {
  const store = useWorkOrderStore();
  const [newDesc, setNewDesc] = useState('');
  const [newQty, setNewQty] = useState('1');
  const [newPrice, setNewPrice] = useState('0');
  const handleAdd = () => {
    if (!newDesc) return;
    store.addSparePart({
      id: `part-${Date.now()}`,
      desc: newDesc,
      qty: newQty,
      unitPrice: newPrice
    });
    setNewDesc('');
    setNewQty('1');
    setNewPrice('0');
  };
  const grandTotal = store.spareParts.items.reduce((sum, part) => {
    const qty = parseFloat(part.qty) || 0;
    const price = parseFloat(part.unitPrice) || 0;
    return sum + qty * price;
  }, 0);
  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">قطع الغيار</h3>

        {/* Add New Part */}
        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700 mb-6 space-y-4">
          <h4 className="text-sm font-semibold dark:text-gray-200">
            إضافة قطعة جديدة
          </h4>
          <div className="grid grid-cols-12 gap-2">
            <div className="col-span-5">
              <Input
                placeholder="الوصف"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)} />
              
            </div>
            <div className="col-span-3">
              <Input
                placeholder="الكمية"
                type="number"
                value={newQty}
                onChange={(e) => setNewQty(e.target.value)} />
              
            </div>
            <div className="col-span-3">
              <Input
                placeholder="السعر"
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)} />
              
            </div>
            <div className="col-span-1 flex items-end">
              <button
                onClick={handleAdd}
                className="w-full h-10 bg-teal-600 text-white rounded-md flex items-center justify-center hover:bg-teal-700">
                
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Parts List */}
        <div className="space-y-2">
          {store.spareParts.items.map((part) => {
            const qty = parseFloat(part.qty) || 0;
            const price = parseFloat(part.unitPrice) || 0;
            const total = qty * price;
            return (
              <div
                key={part.id}
                className="bg-white dark:bg-gray-800 p-3 rounded-lg border border-gray-200 dark:border-gray-700 flex items-center gap-2">
                
                <div className="flex-1">
                  <Input
                    value={part.desc}
                    onChange={(e) =>
                    store.updateSparePart(part.id, 'desc', e.target.value)
                    } />
                  
                </div>
                <div className="w-20">
                  <Input
                    type="number"
                    value={part.qty}
                    onChange={(e) =>
                    store.updateSparePart(part.id, 'qty', e.target.value)
                    } />
                  
                </div>
                <div className="w-24">
                  <Input
                    type="number"
                    value={part.unitPrice}
                    onChange={(e) =>
                    store.updateSparePart(
                      part.id,
                      'unitPrice',
                      e.target.value
                    )
                    } />
                  
                </div>
                <div
                  className="w-20 text-center font-bold text-teal-600 dir-ltr"
                  dir="ltr">
                  
                  {total.toFixed(2)}
                </div>
                <button
                  onClick={() => store.removeSparePart(part.id)}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-md">
                  
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>);

          })}
        </div>

        {/* Total */}
        <div className="mt-4 p-4 bg-teal-50 dark:bg-teal-900/20 rounded-lg flex justify-between items-center">
          <span className="font-bold text-teal-800 dark:text-teal-200">
            الإجمالي الكلي:
          </span>
          <span
            className="font-bold text-xl text-teal-600 dark:text-teal-400 dir-ltr"
            dir="ltr">
            
            {grandTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </div>);

}