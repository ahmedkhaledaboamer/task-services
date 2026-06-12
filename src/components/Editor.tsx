import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Settings,
  Printer,
  User,
  Car,
  Wrench,
  ClipboardCheck,
  FileText,
  PenTool,
  Moon,
  Sun } from
'lucide-react';
import { PrintSettingsTab } from './editor/PrintSettingsTab';
import { CustomerTab } from './editor/CustomerTab';
import { VehicleTab } from './editor/VehicleTab';
import { PartsTab } from './editor/PartsTab';
import { ServicesTab } from './editor/ServicesTab';
import { InspectionTab } from './editor/InspectionTab';
import { NotesTab } from './editor/NotesTab';
import { SignaturesTab } from './editor/SignaturesTab';
type TabId =
'print' |
'customer' |
'vehicle' |
'parts' |
'services' |
'inspection' |
'notes' |
'signatures';
export function Editor() {
  const [activeTab, setActiveTab] = useState<TabId>('print');
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };
  const tabs = [
  {
    id: 'print',
    icon: Printer,
    label: 'الطباعة'
  },
  {
    id: 'customer',
    icon: User,
    label: 'العميل'
  },
  {
    id: 'vehicle',
    icon: Car,
    label: 'المركبة'
  },
  {
    id: 'parts',
    icon: Wrench,
    label: 'القطع'
  },
  {
    id: 'services',
    icon: Wrench,
    label: 'الخدمات'
  },
  {
    id: 'inspection',
    icon: ClipboardCheck,
    label: 'الفحص'
  },
  {
    id: 'notes',
    icon: FileText,
    label: 'ملاحظات'
  },
  {
    id: 'signatures',
    icon: PenTool,
    label: 'تواقيع'
  }] as
  const;
  return (
    <div
      className="h-full flex flex-col bg-gray-50 dark:bg-gray-900 border-l border-gray-200 dark:border-gray-800"
      dir="rtl">
      
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shrink-0">
        <h2 className="font-bold text-lg dark:text-white">المحرر</h2>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            
            {isDark ?
            <Sun className="w-5 h-5" /> :

            <Moon className="w-5 h-5" />
            }
          </button>
          <Link
            to="/settings"
            className="p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
            
            <Settings className="w-5 h-5" />
          </Link>
        </div>
      </div>

      {/* Tabs Navigation (Scrollable horizontally on small screens) */}
      <div className="flex overflow-x-auto border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 shrink-0 hide-scrollbar">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabId)}
              className={`flex flex-col items-center gap-1 min-w-[72px] p-3 text-xs font-medium transition-colors border-b-2 ${isActive ? 'border-teal-500 text-teal-600 dark:text-teal-400' : 'border-transparent text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}>
              
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
            </button>);

        })}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'print' && <PrintSettingsTab />}
        {activeTab === 'customer' && <CustomerTab />}
        {activeTab === 'vehicle' && <VehicleTab />}
        {activeTab === 'parts' && <PartsTab />}
        {activeTab === 'services' && <ServicesTab />}
        {activeTab === 'inspection' && <InspectionTab />}
        {activeTab === 'notes' && <NotesTab />}
        {activeTab === 'signatures' && <SignaturesTab />}
      </div>
    </div>);

}