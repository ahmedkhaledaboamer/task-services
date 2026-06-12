import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { workOrderData } from '../data/workOrder';

export type DamageLocation = {
  id: string;
  viewId: 'side1' | 'side2' | 'top' | 'front' | 'rear';
  xPct: number;
  yPct: number;
  number: number;
  note: string;
};

export type SparePart = {
  id: string;
  desc: string;
  qty: string;
  unitPrice: string;
};

export type ServiceItem = {
  id: string;
  label: string;
  selected: boolean;
};

export type ChecklistItem = {
  id: string;
  label: string;
  checked: boolean;
};

export type NoteItem = {
  id: string;
  text: string;
};

interface WorkOrderState {
  printConfig: {
    header: boolean;
    customer: boolean;
    vehicle: boolean;
    inspection: boolean;
    damageDiagram: boolean;
    customerNotes: boolean;
    technicianNotes: boolean;
    services: boolean;
    spareParts: boolean;
    terms: boolean;
    signatures: boolean;
    qrCode: boolean;
  };
  company: typeof workOrderData.header & {logoUrl?: string;};
  titleBar: typeof workOrderData.titleBar;
  dates: typeof workOrderData.dates;
  customer: typeof workOrderData.customerInfo;
  vehicle: typeof workOrderData.vehicleInfo;
  checklist: {title: string;items: ChecklistItem[];};
  customerNotes: {title: string;items: NoteItem[];};
  technicianNotes: {title: string;items: NoteItem[];};
  services: {title: string;items: ServiceItem[];};
  spareParts: {title: string;columns: string[];items: SparePart[];};
  damageLocations: DamageLocation[];
  terms: typeof workOrderData.terms;
  termsAccepted: boolean;
  footer: typeof workOrderData.footer & {
    technicianSignature?: string;
    customerSignature?: string;
  };

  // Actions
  togglePrintSection: (section: keyof WorkOrderState['printConfig']) => void;
  updateCustomerField: (index: number, value: string) => void;
  updateVehicleValue: (index: number, value: string) => void;

  addSparePart: (part: SparePart) => void;
  removeSparePart: (id: string) => void;
  updateSparePart: (id: string, field: keyof SparePart, value: string) => void;

  toggleService: (id: string) => void;
  addService: (label: string) => void;

  toggleChecklist: (id: string) => void;
  addChecklist: (label: string) => void;

  addCustomerNote: (text: string) => void;
  removeCustomerNote: (id: string) => void;

  addTechnicianNote: (text: string) => void;
  removeTechnicianNote: (id: string) => void;

  addDamageLocation: (loc: Omit<DamageLocation, 'id' | 'number'>) => void;
  removeDamageLocation: (id: string) => void;

  setCustomerSignature: (dataUrl: string | undefined) => void;
  setTechnicianSignature: (dataUrl: string | undefined) => void;
  updateTechnicianName: (name: string) => void;
  updateTechnicianFooterNotes: (notes: string) => void;

  updateCompanyLogo: (url: string) => void;
  updateCompanyContact: (index: number, text: string) => void;
  updateTermsAgreement: (text: string) => void;
  toggleTermsAccepted: () => void;
  updateQrValue: (value: string) => void;
}

// Flatten the grouped spare parts for easier editing
const flattenedParts = workOrderData.spareParts.groups.
flat().
filter((p) => p.desc !== '').
map((p, i) => ({
  id: `part-${i}`,
  qty: p.qty,
  desc: p.desc,
  unitPrice: '0' // Default to 0 as original didn't have prices
}));

const initialServices = [
...workOrderData.services.items,
'تغيير زيت',
'صيانة فرامل',
'إصلاح تكييف',
'تبديل إطارات'].
map((label, i) => ({
  id: `service-${i}`,
  label,
  selected: i < workOrderData.services.items.length
}));

const initialChecklist = workOrderData.checklist.items.map((label, i) => ({
  id: `check-${i}`,
  label,
  checked: true
}));

const initialCustomerNotes = workOrderData.customerNotes.items.map(
  (text, i) => ({
    id: `cnote-${i}`,
    text
  })
);

const initialTechNotes = workOrderData.technicianNotes.items.map((text, i) => ({
  id: `tnote-${i}`,
  text
}));

export const useWorkOrderStore = create<WorkOrderState>()(
  persist(
    (set) => ({
      printConfig: {
        header: true,
        customer: true,
        vehicle: true,
        inspection: true,
        damageDiagram: true,
        customerNotes: true,
        technicianNotes: true,
        services: true,
        spareParts: true,
        terms: true,
        signatures: true,
        qrCode: true
      },
      company: workOrderData.header,
      titleBar: workOrderData.titleBar,
      dates: workOrderData.dates,
      customer: workOrderData.customerInfo,
      vehicle: workOrderData.vehicleInfo,
      checklist: {
        title: workOrderData.checklist.title,
        items: initialChecklist
      },
      customerNotes: {
        title: workOrderData.customerNotes.title,
        items: initialCustomerNotes
      },
      technicianNotes: {
        title: workOrderData.technicianNotes.title,
        items: initialTechNotes
      },
      services: { title: workOrderData.services.title, items: initialServices },
      spareParts: {
        title: workOrderData.spareParts.title,
        columns: workOrderData.spareParts.columns,
        items: flattenedParts
      },
      damageLocations: [],
      terms: workOrderData.terms,
      termsAccepted: true,
      footer: workOrderData.footer,

      togglePrintSection: (section) =>
      set((state) => ({
        printConfig: {
          ...state.printConfig,
          [section]: !state.printConfig[section]
        }
      })),

      updateCustomerField: (index, value) =>
      set((state) => {
        const newFields = [...state.customer.fields];
        newFields[index] = { ...newFields[index], value };
        return { customer: { ...state.customer, fields: newFields } };
      }),

      updateVehicleValue: (index, value) =>
      set((state) => {
        const newValues = [...state.vehicle.values];
        newValues[index] = value;
        return { vehicle: { ...state.vehicle, values: newValues } };
      }),

      addSparePart: (part) =>
      set((state) => ({
        spareParts: {
          ...state.spareParts,
          items: [...state.spareParts.items, part]
        }
      })),

      removeSparePart: (id) =>
      set((state) => ({
        spareParts: {
          ...state.spareParts,
          items: state.spareParts.items.filter((p) => p.id !== id)
        }
      })),

      updateSparePart: (id, field, value) =>
      set((state) => ({
        spareParts: {
          ...state.spareParts,
          items: state.spareParts.items.map((p) =>
          p.id === id ? { ...p, [field]: value } : p
          )
        }
      })),

      toggleService: (id) =>
      set((state) => ({
        services: {
          ...state.services,
          items: state.services.items.map((s) =>
          s.id === id ? { ...s, selected: !s.selected } : s
          )
        }
      })),

      addService: (label) =>
      set((state) => ({
        services: {
          ...state.services,
          items: [
          ...state.services.items,
          { id: `service-${Date.now()}`, label, selected: true }]

        }
      })),

      toggleChecklist: (id) =>
      set((state) => ({
        checklist: {
          ...state.checklist,
          items: state.checklist.items.map((c) =>
          c.id === id ? { ...c, checked: !c.checked } : c
          )
        }
      })),

      addChecklist: (label) =>
      set((state) => ({
        checklist: {
          ...state.checklist,
          items: [
          ...state.checklist.items,
          { id: `check-${Date.now()}`, label, checked: true }]

        }
      })),

      addCustomerNote: (text) =>
      set((state) => ({
        customerNotes: {
          ...state.customerNotes,
          items: [
          ...state.customerNotes.items,
          { id: `cnote-${Date.now()}`, text }]

        }
      })),

      removeCustomerNote: (id) =>
      set((state) => ({
        customerNotes: {
          ...state.customerNotes,
          items: state.customerNotes.items.filter((n) => n.id !== id)
        }
      })),

      addTechnicianNote: (text) =>
      set((state) => ({
        technicianNotes: {
          ...state.technicianNotes,
          items: [
          ...state.technicianNotes.items,
          { id: `tnote-${Date.now()}`, text }]

        }
      })),

      removeTechnicianNote: (id) =>
      set((state) => ({
        technicianNotes: {
          ...state.technicianNotes,
          items: state.technicianNotes.items.filter((n) => n.id !== id)
        }
      })),

      addDamageLocation: (loc) =>
      set((state) => {
        const number = state.damageLocations.length + 1;
        return {
          damageLocations: [
          ...state.damageLocations,
          { ...loc, id: `dmg-${Date.now()}`, number }]

        };
      }),

      removeDamageLocation: (id) =>
      set((state) => ({
        damageLocations: state.damageLocations.filter((d) => d.id !== id)
      })),

      setCustomerSignature: (dataUrl) =>
      set((state) => ({
        footer: { ...state.footer, customerSignature: dataUrl }
      })),

      setTechnicianSignature: (dataUrl) =>
      set((state) => ({
        footer: { ...state.footer, technicianSignature: dataUrl }
      })),

      updateTechnicianName: (name) =>
      set((state) => ({
        footer: {
          ...state.footer,
          technician: { ...state.footer.technician, name }
        }
      })),

      updateTechnicianFooterNotes: (notesValue) =>
      set((state) => ({
        footer: {
          ...state.footer,
          technician: { ...state.footer.technician, notesValue }
        }
      })),

      updateCompanyLogo: (url) =>
      set((state) => ({
        company: { ...state.company, logoUrl: url }
      })),

      updateCompanyContact: (index, text) =>
      set((state) => {
        const newContacts = [...state.company.contacts];
        newContacts[index] = { ...newContacts[index], text };
        return { company: { ...state.company, contacts: newContacts } };
      }),

      updateTermsAgreement: (text) =>
      set((state) => ({
        terms: { ...state.terms, agreement: text }
      })),

      toggleTermsAccepted: () =>
      set((state) => ({ termsAccepted: !state.termsAccepted })),

      updateQrValue: (value) =>
      set((state) => ({
        footer: { ...state.footer, qrValue: value }
      }))
    }),
    {
      name: 'work-order-storage'
    }
  )
);