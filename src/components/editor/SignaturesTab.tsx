import React, { useEffect, useRef } from 'react';
import { useWorkOrderStore } from '../../store/useWorkOrderStore';
import { Input } from '../ui/Input';
export function SignaturesTab() {
  const store = useWorkOrderStore();
  const techCanvasRef = useRef<HTMLCanvasElement>(null);
  const custCanvasRef = useRef<HTMLCanvasElement>(null);
  // Simple drawing logic for signature pads
  const setupCanvas = (
  canvas: HTMLCanvasElement | null,
  setSignature: (url: string) => void) =>
  {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    let isDrawing = false;
    const startDrawing = (e: MouseEvent | TouchEvent) => {
      isDrawing = true;
      draw(e);
    };
    const stopDrawing = () => {
      isDrawing = false;
      ctx.beginPath();
      setSignature(canvas.toDataURL());
    };
    const draw = (e: MouseEvent | TouchEvent) => {
      if (!isDrawing) return;
      e.preventDefault();
      const rect = canvas.getBoundingClientRect();
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      ctx.lineWidth = 2;
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#000';
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y);
    };
    canvas.addEventListener('mousedown', startDrawing);
    canvas.addEventListener('mousemove', draw);
    canvas.addEventListener('mouseup', stopDrawing);
    canvas.addEventListener('mouseout', stopDrawing);
    canvas.addEventListener('touchstart', startDrawing, {
      passive: false
    });
    canvas.addEventListener('touchmove', draw, {
      passive: false
    });
    canvas.addEventListener('touchend', stopDrawing);
    return () => {
      canvas.removeEventListener('mousedown', startDrawing);
      canvas.removeEventListener('mousemove', draw);
      canvas.removeEventListener('mouseup', stopDrawing);
      canvas.removeEventListener('mouseout', stopDrawing);
      canvas.removeEventListener('touchstart', startDrawing);
      canvas.removeEventListener('touchmove', draw);
      canvas.removeEventListener('touchend', stopDrawing);
    };
  };
  useEffect(() => {
    const cleanupTech = setupCanvas(
      techCanvasRef.current,
      store.setTechnicianSignature
    );
    const cleanupCust = setupCanvas(
      custCanvasRef.current,
      store.setCustomerSignature
    );
    return () => {
      cleanupTech?.();
      cleanupCust?.();
    };
  }, []);
  const clearCanvas = (
  canvasRef: React.RefObject<HTMLCanvasElement>,
  setter: (v: undefined) => void) =>
  {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setter(undefined);
  };
  return (
    <div className="space-y-8 p-4">
      {/* Technician Info */}
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">بيانات الفني</h3>
        <div className="space-y-4 bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
          <Input
            label="اسم الفني"
            value={store.footer.technician.name}
            onChange={(e) => store.updateTechnicianName(e.target.value)} />
          
          <Input
            label="ملاحظات الفني (تظهر أسفل التوقيع)"
            value={store.footer.technician.notesValue}
            onChange={(e) => store.updateTechnicianFooterNotes(e.target.value)} />
          
        </div>
      </div>

      {/* Signatures */}
      <div>
        <h3 className="text-lg font-bold mb-4 dark:text-white">التواقيع</h3>

        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold dark:text-gray-200">
                توقيع الفني
              </label>
              <button
                onClick={() =>
                clearCanvas(techCanvasRef, store.setTechnicianSignature)
                }
                className="text-xs text-red-500 hover:underline">
                
                مسح
              </button>
            </div>
            <canvas
              ref={techCanvasRef}
              width={300}
              height={100}
              className="w-full border border-dashed border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-900 cursor-crosshair touch-none" />
            
          </div>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg border border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center mb-2">
              <label className="text-sm font-semibold dark:text-gray-200">
                توقيع العميل
              </label>
              <button
                onClick={() =>
                clearCanvas(custCanvasRef, store.setCustomerSignature)
                }
                className="text-xs text-red-500 hover:underline">
                
                مسح
              </button>
            </div>
            <canvas
              ref={custCanvasRef}
              width={300}
              height={100}
              className="w-full border border-dashed border-gray-300 dark:border-gray-600 rounded bg-gray-50 dark:bg-gray-900 cursor-crosshair touch-none" />
            
          </div>
        </div>
      </div>
    </div>);

}