import React, { useRef, Children, Fragment, Component } from 'react';
import {
  Phone,
  MapPin,
  Globe,
  Mail,
  CheckCircle2,
  Printer,
  CheckSquare } from
'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'framer-motion';
import { useWorkOrderStore } from '../store/useWorkOrderStore';
// --- Shared Components ---
const SectionHeader = ({ title }: {title: string;}) =>
<div className="bg-gray-200 text-gray-800 font-bold text-center py-1 px-4 rounded-t-md border-b border-gray-300 text-sm">
    {title}
  </div>;

const Card = ({
  children,
  className = ''



}: {children: React.ReactNode;className?: string;}) =>
<div
  className={`border border-gray-300 rounded-md bg-white overflow-hidden ${className}`}>
  
    {children}
  </div>;

// --- Specific Sections ---
const Header = () => {
  const { company } = useWorkOrderStore();
  const { logoText, contacts, logoUrl } = company;
  const getIcon = (name: string) => {
    switch (name) {
      case 'phone':
        return <Phone className="w-4 h-4" />;
      case 'map-pin':
        return <MapPin className="w-4 h-4" />;
      case 'globe':
        return <Globe className="w-4 h-4" />;
      case 'mail':
        return <Mail className="w-4 h-4" />;
      default:
        return null;
    }
  };
  return (
    <div className="flex justify-between items-start mb-6" dir="ltr">
      {/* Logo Area (left) */}
      <div className="flex items-center gap-2">
        {logoUrl ?
        <img
          src={logoUrl}
          alt="Company Logo"
          className="h-12 object-contain" /> :


        <>
            {/* Scalloped seal badge with check */}
            <svg
            viewBox="0 0 100 100"
            className="w-11 h-11 shrink-0"
            aria-hidden="true">
            
              <path
              fill="#1d9bf0"
              d="M50 4l9.6 6.5 11.5-1.9 5.3 10.4 10.4 5.3-1.9 11.5L91 50l-6.5 9.6 1.9 11.5-10.4 5.3-5.3 10.4-11.5-1.9L50 91l-9.6-6.5-11.5 1.9-5.3-10.4-10.4-5.3 1.9-11.5L9 50l6.5-9.6-1.9-11.5 10.4-5.3 5.3-10.4 11.5 1.9z" />
            
              <path
              fill="none"
              stroke="#ffffff"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M33 52l11 11 23-25" />
            
            </svg>
            <div className="flex items-end leading-none">
              <span
              className="font-extrabold text-4xl tracking-tight"
              style={{
                color: '#8b1a1a'
              }}>
              
                {logoText.main}
              </span>
              <span
              className="font-bold text-sm mr-0.5 mb-1"
              style={{
                color: '#8b1a1a'
              }}>
              
                {logoText.sub}
              </span>
            </div>
          </>
        }
      </div>

      {/* Contact Info */}
      <div
        className="flex flex-col gap-1 text-xs text-gray-700 dir-ltr text-right items-end"
        dir="ltr">
        
        {contacts.map((contact, idx) =>
        <div key={idx} className="flex items-center gap-2 justify-end">
            <span>{contact.text}</span>
            <div className="border border-gray-400 rounded-full p-1">
              {getIcon(contact.icon)}
            </div>
          </div>
        )}
      </div>
    </div>);

};
const TitleBar = () => {
  const { titleBar } = useWorkOrderStore();
  const { title, orderNumber } = titleBar;
  return (
    <div className="bg-gray-400 text-white rounded-xl px-16 py-2 text-center shadow-sm">
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="text-sm opacity-90">{orderNumber}</p>
    </div>);

};
const DateLabel = () => {
  const { dates } = useWorkOrderStore();
  const { currentLabel, currentValue } = dates;
  return (
    <div
      className="text-red-600 text-sm font-semibold flex gap-2 mb-2 dir-ltr"
      dir="ltr">
      
      <span>{currentLabel}</span>
      <span className='text-[#0E9488]'>{currentValue}</span>
    </div>);

};
const EntryExitRow = () => {
  const { dates } = useWorkOrderStore();
  const {
    currentLabel,
    currentValue,
    entryLabel,
    entryValue,
    exitLabel,
    exitValue
  } = dates;
  return (
    <div className="mb-4">
      {/* Exit on the left, Entry on the right */}
      <div
        className="flex justify-between items-center text-sm font-semibold"
        dir="ltr">
        
        {/* Exit (left) */}
        <div className="flex border border-gray-300 rounded-md overflow-hidden bg-white">
          <div className="px-3 py-1 dir-ltr" dir="ltr">
            {exitValue}
          </div>
          <div className="px-3 py-1 bg-gray-300 text-gray-700">{exitLabel}</div>
        </div>

        {/* Entry (right) */}
        <div className="flex border border-gray-300 rounded-md overflow-hidden bg-white">
          <div className="px-3 py-1 dir-ltr" dir="ltr">
            {entryValue}
          </div>
          <div className="px-3 py-1 bg-gray-300 text-gray-700">
            {entryLabel}
          </div>
        </div>
      </div>
    </div>);

};
const CustomerInfo = () => {
  const { customer } = useWorkOrderStore();
  const { title, fields } = customer;
  return (
    <Card className="mb-4">
      <SectionHeader title={title} />
      <div className="flex justify-between px-6 py-3 text-sm">
        {fields.map((field, idx) =>
        <div key={idx} className="flex gap-2">
            <span className="font-bold">{field.label}</span>
            <span className="text-gray-700 border-b border-dotted border-gray-400 pb-0.5 min-w-[120px]">
              {field.value}
            </span>
          </div>
        )}
      </div>
    </Card>);

};
const VehicleInfo = () => {
  const { vehicle } = useWorkOrderStore();
  const { title, columns, values } = vehicle;
  return (
    <Card className="mb-4">
      <SectionHeader title={title} />
      <div className="grid grid-cols-6 text-center text-sm divide-x divide-x-reverse divide-gray-300">
        {columns.map((col, idx) =>
        <div
          key={`col-${idx}`}
          className="font-bold bg-gray-50 py-1 border-b border-gray-300">
          
            {col}
          </div>
        )}
        {values.map((val, idx) =>
        <div key={`val-${idx}`} className="py-2 text-gray-700">
            {val}
          </div>
        )}
      </div>
    </Card>);

};
const DamageMarker = ({
  number,
  xPct,
  yPct




}: {number: number;xPct: number;yPct: number;}) =>
<div
  className="absolute w-4 h-4 -ml-2 -mt-2 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold border border-white pointer-events-none"
  style={{
    left: `${xPct}%`,
    top: `${yPct}%`
  }}>
  
    {number}
  </div>;

const CarDiagrams = () => {
  const { damageLocations, addDamageLocation } = useWorkOrderStore();
  const addMarker = (
  e: React.MouseEvent<HTMLDivElement>,
  viewId: DamageLocation['viewId']) =>
  {
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width * 100;
    const yPct = (e.clientY - rect.top) / rect.height * 100;
    addDamageLocation({
      viewId,
      xPct,
      yPct,
      note: ''
    });
  };
  const viewClass =
  'relative border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50 overflow-hidden cursor-crosshair print:cursor-default hover:border-teal-400 transition-colors';
  return (
    <div className="flex flex-col items-center gap-4 py-4" dir="ltr">
      {/* Side View */}
      <div
        className={`${viewClass} w-40 h-16`}
        onClick={(e) => addMarker(e, 'side1')}
        title="انقر لإضافة علامة">
        
        <svg
          viewBox="0 0 100 40"
          className="w-full h-full text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round">
          
          <path d="M8 29 L14 29 C15 23 19 19 27 18 L47 16.5 C53 16.5 59 18 65 22 L85 25 C90 26 92 27 92 29" />
          <path d="M13 29.5 L87 29.5" />
          <path d="M27 18 L33 24.5 L52 24.5 L52 17" />
          <path d="M55 17.2 L63 24.5 L52 24.5" />
          <circle cx="26" cy="31" r="6" />
          <circle cx="26" cy="31" r="2.4" />
          <circle cx="74" cy="31" r="6" />
          <circle cx="74" cy="31" r="2.4" />
        </svg>
        {damageLocations.
        filter((d) => d.viewId === 'side1').
        map((d) =>
        <DamageMarker
          key={d.id}
          number={d.number}
          xPct={d.xPct}
          yPct={d.yPct} />

        )}
      </div>

      {/* Top View */}
      <div
        className={`${viewClass} w-40 h-20`}
        onClick={(e) => addMarker(e, 'top')}
        title="انقر لإضافة علامة">
        
        <svg
          viewBox="0 0 100 50"
          className="w-full h-full text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round">
          
          <rect x="14" y="9" width="72" height="32" rx="13" />
          <rect x="34" y="15" width="30" height="20" rx="4" />
          <path d="M30 11 C30 18 30 32 30 39" />
          <path d="M68 11 C68 18 68 32 68 39" />
          <path d="M14 19 L9 16 M14 31 L9 34 M86 19 L91 16 M86 31 L91 34" />
        </svg>
        {damageLocations.
        filter((d) => d.viewId === 'top').
        map((d) =>
        <DamageMarker
          key={d.id}
          number={d.number}
          xPct={d.xPct}
          yPct={d.yPct} />

        )}
      </div>

      {/* Front / Rear Views (pair) */}
      <div className="flex gap-2">
        <div
          className={`${viewClass} w-16 h-16`}
          onClick={(e) => addMarker(e, 'front')}
          title="انقر لإضافة علامة">
          
          <svg
            viewBox="0 0 50 50"
            className="w-full h-full text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round">
            
            <path d="M7 41 L7 29 C7 22 13 16 25 16 C37 16 43 22 43 29 L43 41" />
            <path d="M5 42 L45 42" />
            <rect x="15" y="29" width="20" height="6" rx="1.5" />
            <circle cx="13" cy="25" r="2.6" />
            <circle cx="37" cy="25" r="2.6" />
          </svg>
          {damageLocations.
          filter((d) => d.viewId === 'front').
          map((d) =>
          <DamageMarker
            key={d.id}
            number={d.number}
            xPct={d.xPct}
            yPct={d.yPct} />

          )}
        </div>
        <div
          className={`${viewClass} w-16 h-16`}
          onClick={(e) => addMarker(e, 'rear')}
          title="انقر لإضافة علامة">
          
          <svg
            viewBox="0 0 50 50"
            className="w-full h-full text-gray-400 pointer-events-none"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round">
            
            <path d="M7 41 L7 29 C7 22 13 16 25 16 C37 16 43 22 43 29 L43 41" />
            <path d="M5 42 L45 42" />
            <rect x="15" y="20" width="20" height="9" rx="1.5" />
            <rect x="9" y="31" width="7" height="4" rx="1" />
            <rect x="34" y="31" width="7" height="4" rx="1" />
          </svg>
          {damageLocations.
          filter((d) => d.viewId === 'rear').
          map((d) =>
          <DamageMarker
            key={d.id}
            number={d.number}
            xPct={d.xPct}
            yPct={d.yPct} />

          )}
        </div>
      </div>

      {/* Second Side View */}
      <div
        className={`${viewClass} w-40 h-16`}
        onClick={(e) => addMarker(e, 'side2')}
        title="انقر لإضافة علامة">
        
        <svg
          viewBox="0 0 100 40"
          className="w-full h-full text-gray-400 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round">
          
          <path d="M8 29 L14 29 C15 23 19 19 27 18 L47 16.5 C53 16.5 59 18 65 22 L85 25 C90 26 92 27 92 29" />
          <path d="M13 29.5 L87 29.5" />
          <path d="M27 18 L33 24.5 L52 24.5 L52 17" />
          <path d="M55 17.2 L63 24.5 L52 24.5" />
          <circle cx="26" cy="31" r="6" />
          <circle cx="26" cy="31" r="2.4" />
          <circle cx="74" cy="31" r="6" />
          <circle cx="74" cy="31" r="2.4" />
        </svg>
        {damageLocations.
        filter((d) => d.viewId === 'side2').
        map((d) =>
        <DamageMarker
          key={d.id}
          number={d.number}
          xPct={d.xPct}
          yPct={d.yPct} />

        )}
      </div>
    </div>);

};
const MiddleSection = () => {
  const { printConfig, checklist, customerNotes, technicianNotes } =
  useWorkOrderStore();
  const showLeftCol =
  printConfig.inspection ||
  printConfig.customerNotes ||
  printConfig.technicianNotes;
  const showRightCol = printConfig.damageDiagram;
  if (!showLeftCol && !showRightCol) return null;
  return (
    <div className="flex gap-4 mb-4">
      {/* Left Column (Checklist & Notes) */}
      {showLeftCol &&
      <div className="flex-1 flex flex-col gap-4">
          {/* Checklist (ملاحظات المركبة) */}
          {printConfig.inspection &&
        <Card>
              <div className="p-3 text-right leading-loose" dir="rtl">
                <span className="float-right ms-3 mb-1 bg-gray-200 text-gray-800 font-bold text-sm rounded-md px-3 py-1">
                  {checklist.title}
                </span>
                {checklist.items.some((i) => i.checked) ?
            checklist.items.
            filter((i) => i.checked).
            map((item) =>
            <span
              key={item.id}
              className="inline-flex items-center gap-1.5 mx-2 align-middle text-sm font-semibold">
              
                        <CheckSquare className="w-4 h-4 text-teal-600 shrink-0" />
                        <span>{item.label}</span>
                      </span>
            ) :

            <span className="inline-block mr-3 mt-1 text-sm text-gray-400 font-medium">
                    لا يوجد ملاحظات
                  </span>
            }
              </div>
            </Card>
        }

          {/* Customer Notes (ملاحظات العميل) */}
          {printConfig.customerNotes &&
        <Card>
              <div className="p-3 text-right leading-loose" dir="rtl">
                <span className="float-right ms-3 mb-1 bg-gray-200 text-gray-800 font-bold text-sm rounded-md px-3 py-1">
                  {customerNotes.title}
                </span>
                {customerNotes.items.length > 0 ?
            customerNotes.items.map((item) =>
            <span
              key={item.id}
              className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-md text-xs font-medium mx-1 my-1 align-middle">
              
                      {item.text}
                    </span>
            ) :

            <span className="inline-block mr-3 mt-1 text-sm text-gray-400 font-medium">
                    لا يوجد ملاحظات
                  </span>
            }
              </div>
            </Card>
        }

          {/* Technician Notes (ملاحظات الفني) */}
          {printConfig.technicianNotes &&
        <Card>
              <div className="p-3 text-right leading-loose" dir="rtl">
                <span className="float-right ms-3 mb-1 bg-gray-200 text-gray-800 font-bold text-sm rounded-md px-3 py-1">
                  {technicianNotes.title}
                </span>
                {technicianNotes.items.length > 0 ?
            technicianNotes.items.map((item) =>
            <span
              key={item.id}
              className="inline-block bg-gray-200 text-gray-700 px-3 py-1 rounded-md text-xs font-medium mx-1 my-1 align-middle">
              
                      {item.text}
                    </span>
            ) :

            <span className="inline-block mr-3 mt-1 text-sm text-gray-400 font-medium">
                    لا يوجد ملاحظات
                  </span>
            }
              </div>
            </Card>
        }
        </div>
      }

      {/* Right Column (Diagrams) */}
      {showRightCol &&
      <div className="w-64 shrink-0">
          <Card className="h-full">
            <div className="p-3 pb-0 text-right" dir="rtl">
              <span className="inline-block bg-gray-200 text-gray-800 font-bold text-sm rounded-md px-3 py-1">
                الفحص النظري
              </span>
            </div>
            <CarDiagrams />
          </Card>
        </div>
      }
    </div>);

};
const ServicesList = () => {
  const { services } = useWorkOrderStore();
  const { title, items } = services;
  const selectedItems = items.filter((i) => i.selected);
  return (
    <Card className="mb-4">
      <SectionHeader title={title} />
      <div className="p-4 text-sm font-semibold text-teal-700 leading-relaxed text-center">
        {selectedItems.length > 0 ?
        selectedItems.map((item, idx) =>
        <Fragment key={item.id}>
              <span className="inline-block mx-2">{item.label}</span>

              {idx < selectedItems.length - 1 &&
          <span className="text-gray-400">•</span>
          }
            </Fragment>
        ) :

        <span className="text-gray-400 font-medium">لا يوجد خدمات</span>
        }
      </div>
    </Card>);

};
const SparePartsTable = () => {
  const { spareParts } = useWorkOrderStore();
  const { title, items } = spareParts;
  // Split the flat parts list into 2 quantity/description column groups (4 columns total)
  const COLUMN_COUNT = 2;
  const perColumn = Math.ceil(items.length / COLUMN_COUNT) || 1;
  const groups = Array.from(
    {
      length: COLUMN_COUNT
    },
    (_, c) => items.slice(c * perColumn, c * perColumn + perColumn)
  );
  const maxRows = Math.max(1, ...groups.map((g) => g.length));
  // RTL: render columns right-to-left so the first group sits on the right
  const orderedGroups = [...groups].reverse();
  return (
    <Card className="mb-4">
      <SectionHeader title={title} />
      <div className="overflow-hidden">
        <table className="w-full text-xs text-center border-collapse table-fixed">
          <thead>
            <tr className="bg-gray-50 font-bold">
              {orderedGroups.map((_, gIdx) =>
              <Fragment key={`head-${gIdx}`}>
                  <th className="py-1.5 px-2 border border-gray-300 w-16 whitespace-nowrap">
                    الكمية
                  </th>
                  <th className="py-1.5 border border-gray-300">الوصف</th>
                </Fragment>
              )}
            </tr>
          </thead>
          <tbody>
            {Array.from({
              length: maxRows
            }).map((_, rIdx) =>
            <tr key={`row-${rIdx}`}>
                {orderedGroups.map((group, gIdx) => {
                const cell = group[rIdx] || {
                  qty: '',
                  desc: ''
                };
                return (
                  <Fragment key={`cell-${gIdx}-${rIdx}`}>
                      <td className="py-1.5 border border-gray-300 text-teal-600 font-bold">
                        {cell.qty}
                      </td>
                      <td className="py-1.5 border border-gray-300 text-teal-800 font-semibold px-2">
                        {cell.desc}
                      </td>
                    </Fragment>);

              })}
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Card>);

};
const TermsAndConditions = () => {
  const { terms, termsAccepted, toggleTermsAccepted } = useWorkOrderStore();
  const { title, clauses, agreement } = terms;
  return (
    <Card className="mb-4 bg-gray-50">
      <SectionHeader title={title} />
      <div className="p-4 text-xs font-semibold text-teal-800 leading-relaxed space-y-1">
        {clauses.map((clause, idx) =>
        <div key={idx}>{clause}</div>
        )}
        <label className="mt-4 flex items-center gap-2 text-teal-900 font-bold pt-2 border-t border-gray-300 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={termsAccepted}
            onChange={toggleTermsAccepted}
            className="w-4 h-4 accent-teal-600 rounded border-gray-400 shrink-0" />
          
          <span>{agreement}</span>
        </label>
      </div>
    </Card>);

};
const Footer = () => {
  const { footer, printConfig } = useWorkOrderStore();
  const { technician, customer, qrValue } = footer;
  if (!printConfig.signatures && !printConfig.qrCode) return null;
  return (
    <div className="flex justify-between items-stretch gap-4 mt-6" dir="ltr">
      {/* QR Code */}
      {printConfig.qrCode ?
      <div className="w-32 h-32 shrink-0">
          <QRCodeSVG value={qrValue} size={128} className="w-full h-full" />
        </div> :

      <div className="w-32 h-32 shrink-0" />
      }

      {printConfig.signatures &&
      <>
          {/* Technician Signature */}
          <Card className="flex-1 p-4 flex flex-col justify-between">
            <div className="flex justify-between font-bold text-sm">
              <div>
                <span>{technician.label} </span>
                <span className="text-gray-700">{technician.name}</span>
              </div>
              <div>{technician.signatureLabel}</div>
            </div>
            <div className="flex justify-center py-4 h-20 items-center">
              {footer.technicianSignature &&
            <img
              src={footer.technicianSignature}
              alt="Technician Signature"
              className="max-h-full max-w-[150px] object-contain" />

            }
            </div>
            <div className="text-xs font-bold text-gray-500 text-center">
              {technician.notes} {technician.notesValue}
            </div>
          </Card>

          {/* Customer Signature */}
          <Card className="flex-1 p-4 flex flex-col justify-between">
            <div className="font-bold text-sm text-left">
              {customer.signatureLabel}
            </div>
            <div className="flex justify-center py-4 h-20 items-center">
              {footer.customerSignature &&
            <img
              src={footer.customerSignature}
              alt="Customer Signature"
              className="max-h-full max-w-[150px] object-contain" />

            }
            </div>
          </Card>
        </>
      }
    </div>);

};
// --- Main Document Component ---
export const WorkOrderDocument = () => {
  const { printConfig } = useWorkOrderStore();
  const documentRef = useRef<HTMLDivElement>(null);
  const containerVariants = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  const itemVariants = {
    hidden: {
      opacity: 0,
      y: 10
    },
    visible: {
      opacity: 1,
      y: 0
    }
  };
  return (
    <div
      className="print-root bg-white py-8 px-4 flex justify-center print:p-0 print:bg-white overflow-auto h-full"
      dir="rtl">
      
      {/* Action Buttons - Hidden when printing */}
      <div className="print-hide fixed bottom-8 left-8 flex flex-col gap-3 z-50">
        <button
          onClick={() => window.print()}
          className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
          title="طباعة">
          
          <Printer className="w-6 h-6" />
        </button>
      </div>

      {/* A4 Sheet Container */}
      <motion.div
        ref={documentRef}
        className="print-document bg-white w-full max-w-[210mm] rounded-sm p-8 print:shadow-none print:p-0 print:max-w-none origin-top"
        variants={containerVariants}
        initial="hidden"
        animate="visible">
        
        {printConfig.header &&
        <motion.div variants={itemVariants}>
            <Header />
          </motion.div>
        }

        {/* Date label sits above the bordered body */}
        {printConfig.header &&
        <motion.div variants={itemVariants}>
            <DateLabel />
          </motion.div>
        }

        {/* Single border around ALL content, with the title bar half-overlapping the top */}
        <motion.div variants={itemVariants} className="relative">
          {printConfig.header &&
          <div className="title-bar-center absolute left-1/2 -translate-x-1/2 -top-6 z-10">
              <TitleBar />
            </div>
          }

          <div
            className={`border border-gray-400 rounded-2xl px-5 pb-5 ${printConfig.header ? 'pt-12' : 'pt-5'}`}>
            
            {printConfig.header && <EntryExitRow />}
            {printConfig.customer && <CustomerInfo />}
            {printConfig.vehicle && <VehicleInfo />}
            <MiddleSection />
            {printConfig.services && <ServicesList />}
            {printConfig.spareParts && <SparePartsTable />}
          </div>
        </motion.div>

        {/* Terms & signatures sit OUTSIDE the body border */}
        <div className="mt-6">
          {printConfig.terms && <TermsAndConditions />}
          <Footer />
        </div>
      </motion.div>
    </div>);

};