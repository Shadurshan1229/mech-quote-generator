'use client';

import { useState, useEffect, useRef } from 'react';
import { QuotationData, defaultQuotationData } from '@/types/quotation';
import InputPanel from '@/components/InputPanel';
import QuotationPreview from '@/components/QuotationPreview';
import { saveQuotationData, loadQuotationData } from '@/utils/storage';
import { exportToPDF, exportToPNG } from '@/utils/export';

export default function Home() {
  const [quotationData, setQuotationData] = useState<QuotationData>(defaultQuotationData);
  const previewRef = useRef<HTMLDivElement>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = loadQuotationData();
    if (saved) {
      setQuotationData(saved);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    saveQuotationData(quotationData);
  }, [quotationData]);

  const handleExportPDF = async () => {
    if (previewRef.current) {
      await exportToPDF(previewRef.current, 'quotation');
    }
  };

  const handleExportPNG = async () => {
    if (previewRef.current) {
      await exportToPNG(previewRef.current, 'quotation');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">MECH Quote Generator</h1>
          <p className="text-gray-600">Professional quotation generator for design studio</p>
        </div>

        <div className="flex gap-6 justify-center mb-6">
          <button
            onClick={handleExportPDF}
            className="px-6 py-2 bg-[#FF6B35] text-white rounded-md hover:bg-[#e55a2b] font-medium transition-colors"
          >
            Export PDF
          </button>
          <button
            onClick={handleExportPNG}
            className="px-6 py-2 bg-gray-700 text-white rounded-md hover:bg-gray-800 font-medium transition-colors"
          >
            Export PNG
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="lg:sticky lg:top-8 lg:h-fit">
            <InputPanel data={quotationData} onChange={setQuotationData} />
          </div>

          {/* Preview */}
          <div className="flex justify-center">
            <div className="w-full shadow-2xl">
              <QuotationPreview ref={previewRef} data={quotationData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


