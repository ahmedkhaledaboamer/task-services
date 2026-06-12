import React from 'react';
interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
}
export function Switch({ checked, onCheckedChange, label }: SwitchProps) {
  return (
    <label className="flex items-center cursor-pointer gap-3">
      <div className="relative">
        <input
          type="checkbox"
          className="sr-only"
          checked={checked}
          onChange={(e) => onCheckedChange(e.target.checked)} />
        
        <div
          className={`block w-10 h-6 rounded-full transition-colors ${checked ? 'bg-teal-500' : 'bg-gray-300 dark:bg-gray-600'}`}>
        </div>
        <div
          className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${checked ? 'transform translate-x-4' : ''}`}>
        </div>
      </div>
      {label &&
      <span className="text-sm font-medium text-gray-700 dark:text-gray-200">
          {label}
        </span>
      }
    </label>);

}