import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Upload } from 'lucide-react';
import { useWorkOrderStore } from '../store/useWorkOrderStore';
import { Input } from './ui/Input';
export function SettingsView() {
  const store = useWorkOrderStore();
  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        store.updateCompanyLogo(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8" dir="rtl">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Link
            to="/"
            className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
            
            <ArrowRight className="w-5 h-5 dark:text-white" />
          </Link>
          <h1 className="text-2xl font-bold dark:text-white">إعدادات النظام</h1>
        </div>

        <div className="space-y-6">
          {/* Company Info */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold mb-4 dark:text-white">
              بيانات الشركة
            </h2>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                شعار الشركة
              </label>
              <div className="flex items-center gap-4">
                {store.company.logoUrl ?
                <img
                  src={store.company.logoUrl}
                  alt="Logo"
                  className="h-16 object-contain bg-gray-50 dark:bg-gray-900 rounded p-2 border border-gray-200 dark:border-gray-700" /> :


                <div className="h-16 w-32 bg-gray-100 dark:bg-gray-900 rounded border border-dashed border-gray-300 dark:border-gray-600 flex items-center justify-center text-gray-400">
                    لا يوجد شعار
                  </div>
                }
                <label className="cursor-pointer bg-teal-50 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 px-4 py-2 rounded-md font-medium hover:bg-teal-100 dark:hover:bg-teal-900/50 transition-colors flex items-center gap-2 border border-teal-200 dark:border-teal-800">
                  <Upload className="w-4 h-4" />
                  رفع شعار جديد
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLogoUpload} />
                  
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {store.company.contacts.map((contact, idx) =>
              <Input
                key={idx}
                label={`معلومة الاتصال ${idx + 1}`}
                value={contact.text}
                onChange={(e) =>
                store.updateCompanyContact(idx, e.target.value)
                }
                dir="ltr"
                className="text-right" />

              )}
            </div>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold mb-4 dark:text-white">
              الشروط والأحكام
            </h2>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                  نص الموافقة
                </label>
                <Input
                  value={store.terms.agreement}
                  onChange={(e) => store.updateTermsAgreement(e.target.value)} />
                
              </div>
            </div>
          </div>

          {/* QR Code */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h2 className="text-lg font-bold mb-4 dark:text-white">
              رمز الاستجابة السريعة (QR)
            </h2>
            <Input
              label="رابط الـ QR Code"
              value={store.footer.qrValue}
              onChange={(e) => store.updateQrValue(e.target.value)}
              dir="ltr"
              className="text-left" />
            
          </div>
        </div>
      </div>
    </div>);

}