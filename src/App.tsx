import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { WorkOrderDocument } from './components/WorkOrder';
import { Editor } from './components/Editor';
import { SettingsView } from './components/SettingsView';
function MainLayout() {
  return (
    <div className="print-root flex h-screen w-full overflow-hidden bg-white">
      {/* Left Side: Print Preview */}
      <div className="print-scroll flex-1 h-full overflow-auto bg-white">
        <WorkOrderDocument />
      </div>

      {/* Right Side: Editor Panel */}
      <div className="w-full max-w-md h-full shadow-xl z-10 print:hidden">
        <Editor />
      </div>
    </div>);

}
export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />} />
        <Route path="/settings" element={<SettingsView />} />
      </Routes>{' '}
    </BrowserRouter>);

}