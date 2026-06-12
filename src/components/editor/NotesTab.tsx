import React, { useState } from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
import { Plus, Trash2 } from 'lucide-react';
export function NotesTab() {
  const store = useWorkOrderStore();
  const [newCustomerNote, setNewCustomerNote] = useState('');
  const [newTechNote, setNewTechNote] = useState('');
  const handleAddCustomerNote = () => {
    if (!newCustomerNote) return;
    store.addCustomerNote(newCustomerNote);
    setNewCustomerNote('');
  };
  const handleAddTechNote = () => {
    if (!newTechNote) return;
    store.addTechnicianNote(newTechNote);
    setNewTechNote('');
  };
  return (
    <div className="space-y-8 p-4">
      {/* Customer Notes */}
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">
          ملاحظات العميل
        </h3>

        <div className="flex gap-2 mb-4">
          <Input
            placeholder="إضافة ملاحظة عميل..."
            value={newCustomerNote}
            onChange={(e) => setNewCustomerNote(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddCustomerNote()} />
          
          <button
            onClick={handleAddCustomerNote}
            className="px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700">
            
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          {store.customerNotes.items.map((note) =>
          <div
            key={note.id}
            className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/20 p-2 rounded-md border border-blue-100 dark:border-blue-800">
            
              <span className="flex-1 text-sm text-blue-900 dark:text-blue-100">
                {note.text}
              </span>
              <button
              onClick={() => store.removeCustomerNote(note.id)}
              className="p-1 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-800 rounded">
              
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Technician Notes */}
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">
          ملاحظات الفني
        </h3>

        <div className="flex gap-2 mb-4">
          <Input
            placeholder="إضافة ملاحظة فني..."
            value={newTechNote}
            onChange={(e) => setNewTechNote(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddTechNote()} />
          
          <button
            onClick={handleAddTechNote}
            className="px-4 bg-teal-600 text-white rounded-md hover:bg-teal-700">
            
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2">
          {store.technicianNotes.items.map((note) =>
          <div
            key={note.id}
            className="flex items-center gap-2 bg-teal-50 dark:bg-teal-900/20 p-2 rounded-md border border-teal-100 dark:border-teal-800">
            
              <span className="flex-1 text-sm text-teal-900 dark:text-teal-100">
                {note.text}
              </span>
              <button
              onClick={() => store.removeTechnicianNote(note.id)}
              className="p-1 text-teal-500 hover:bg-teal-100 dark:hover:bg-teal-800 rounded">
              
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>);

}