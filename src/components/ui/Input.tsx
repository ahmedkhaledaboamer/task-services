import React from 'react';
interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}
export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <>
      <div className="flex flex-col gap-1 w-full">
        {label &&
        <label className="text-xs font-semibold text-gray-600 dark:text-gray-300">
            {label}
          </label>
        }
        <input
          className={`border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white dark:bg-gray-800 dark:text-white ${className}`}
          {...props} />
        
      </div>
    </>);

}