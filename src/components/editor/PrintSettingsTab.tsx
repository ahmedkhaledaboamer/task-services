import React from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Switch } from '../ui/Switch';
export function PrintSettingsTab() {
  const store = useWorkOrderStore();
  const sections = [
  {
    id: 'header',
    label: 'الترويسة (الشعار والاتصال)'
  },
  {
    id: 'customer',
    label: 'بيانات العميل'
  },
  {
    id: 'vehicle',
    label: 'بيانات المركبة'
  },
  {
    id: 'inspection',
    label: 'الفحص النظري (الرسم)'
  },
  {
    id: 'damageDiagram',
    label: 'ملاحظات المركبة (القائمة)'
  },
  {
    id: 'customerNotes',
    label: 'ملاحظات العميل'
  },
  {
    id: 'technicianNotes',
    label: 'ملاحظات الفني'
  },
  {
    id: 'services',
    label: 'الخدمات'
  },
  {
    id: 'spareParts',
    label: 'قطع الغيار'
  },
  {
    id: 'terms',
    label: 'الشروط والأحكام'
  },
  {
    id: 'signatures',
    label: 'التواقيع'
  },
  {
    id: 'qrCode',
    label: 'رمز الاستجابة السريعة (QR)'
  }] as
  const;
  return (
    <div className="space-y-6 p-4">
      <div>
        <h3 className="text-lg font-bold mb-2 dark:text-white">
          إعدادات الطباعة
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          حدد الأقسام التي تريد ظهورها في الفاتورة/أمر العمل النهائي.
        </p>
      </div>

      <div className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
        {sections.map((section) =>
        <div
          key={section.id}
          className="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 pb-3 last:border-0 last:pb-0">
          
            <span className="text-sm font-medium dark:text-gray-200">
              {section.label}
            </span>
            <Switch
            checked={
            store.printConfig[section.id as keyof typeof store.printConfig]
            }
            onCheckedChange={() =>
            store.togglePrintSection(
              section.id as keyof typeof store.printConfig
            )
            } />
          
          </div>
        )}
      </div>
    </div>);

}