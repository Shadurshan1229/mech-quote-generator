'use client';

import { QuotationData, LineItem, PaymentTermsOption } from '@/types/quotation';
import { calculateValidUntil, validUntilOptions } from '@/utils/dateHelpers';

interface InputPanelProps {
  data: QuotationData;
  onChange: (data: QuotationData) => void;
}

export default function InputPanel({ data, onChange }: InputPanelProps) {
  const updateField = <K extends keyof QuotationData>(
    field: K,
    value: QuotationData[K]
  ) => {
    onChange({ ...data, [field]: value });
  };

  const updateLineItem = (id: string, updates: Partial<LineItem>) => {
    const updatedItems = data.lineItems.map((item) =>
      item.id === id ? { ...item, ...updates } : item
    );
    updateField('lineItems', updatedItems);
  };

  const addLineItem = () => {
    const newItem: LineItem = {
      id: Date.now().toString(),
      number: String(data.lineItems.length + 1).padStart(2, '0'),
      title: '',
      price: null,
      quantity: null,
      useQuantity: false,
    };
    updateField('lineItems', [...data.lineItems, newItem]);
  };

  const parseDateString = (dateStr: string): Date | null => {
    if (!dateStr || dateStr === '-') return null;
    try {
      // Try parsing format like "Dec 03, 2025"
      const match = dateStr.match(/(\w+)\s+(\d+),\s+(\d+)/);
      if (match) {
        const [, monthStr, day, year] = match;
        const monthMap: { [key: string]: number } = {
          'Jan': 0, 'Feb': 1, 'Mar': 2, 'Apr': 3,
          'May': 4, 'Jun': 5, 'Jul': 6, 'Aug': 7,
          'Sep': 8, 'Oct': 9, 'Nov': 10, 'Dec': 11
        };
        const month = monthMap[monthStr] ?? 0;
        return new Date(parseInt(year), month, parseInt(day));
      }
      return new Date(dateStr);
    } catch (e) {
      return null;
    }
  };

  const handleValidUntilChange = (option: string) => {
    if (option === '-') {
      updateField('validUntil', '-');
    } else {
      // Use the selected date as base, or today if no date selected
      const baseDate = parseDateString(data.date);
      const calculatedDate = calculateValidUntil(option, baseDate || undefined);
      updateField('validUntil', calculatedDate);
    }
  };

  const getValidUntilDisplayValue = () => {
    if (data.validUntil === '-') return '-';
    // Check if current value matches any option's calculated date
    const baseDate = parseDateString(data.date);
    for (const option of validUntilOptions) {
      const calculated = calculateValidUntil(option, baseDate || undefined);
      if (calculated === data.validUntil) {
        return option;
      }
    }
    return data.validUntil; // Return as-is if custom
  };

  const removeLineItem = (id: string) => {
    const updatedItems = data.lineItems.filter((item) => item.id !== id);
    // Renumber items
    updatedItems.forEach((item, index) => {
      item.number = String(index + 1).padStart(2, '0');
    });
    updateField('lineItems', updatedItems);
  };

  const addNote = () => {
    updateField('additionalNotes', [...data.additionalNotes, '']);
  };

  const updateNote = (index: number, value: string) => {
    const updatedNotes = [...data.additionalNotes];
    updatedNotes[index] = value;
    updateField('additionalNotes', updatedNotes);
  };

  const removeNote = (index: number) => {
    const updatedNotes = data.additionalNotes.filter((_, i) => i !== index);
    updateField('additionalNotes', updatedNotes);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updateField('logoUrl', reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateValue = e.target.value;
    if (dateValue) {
      const date = new Date(dateValue);
      const month = date.toLocaleDateString('en-US', { month: 'short' });
      const day = date.getDate().toString().padStart(2, '0');
      const year = date.getFullYear();
      const formattedDate = `${month} ${day}, ${year}`;
      updateField('date', formattedDate);
      
      // Recalculate valid until if it's not '-' and is based on a dropdown option
      if (data.validUntil !== '-') {
        const currentOption = getValidUntilDisplayValue();
        if (currentOption !== data.validUntil) {
          // It's a dropdown option, recalculate
          const calculatedDate = calculateValidUntil(currentOption, date);
          updateField('validUntil', calculatedDate);
        }
      }
    }
  };

  const getDateInputValue = () => {
    // Convert formatted date back to YYYY-MM-DD for date input
    if (!data.date || data.date === '-') return '';
    try {
      const date = new Date(data.date);
      if (!isNaN(date.getTime())) {
        return date.toISOString().split('T')[0];
      }
    } catch (e) {
      // If parsing fails, try to extract from format like "Dec 03, 2025"
      const match = data.date.match(/(\w+)\s+(\d+),\s+(\d+)/);
      if (match) {
        const [, monthStr, day, year] = match;
        const monthMap: { [key: string]: string } = {
          'Jan': '01', 'Feb': '02', 'Mar': '03', 'Apr': '04',
          'May': '05', 'Jun': '06', 'Jul': '07', 'Aug': '08',
          'Sep': '09', 'Oct': '10', 'Nov': '11', 'Dec': '12'
        };
        const month = monthMap[monthStr] || '01';
        return `${year}-${month}-${day.padStart(2, '0')}`;
      }
    }
    return '';
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-sm border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-900">Quotation Editor</h2>
      
      <div className="space-y-6">
        {/* Logo Upload */}
        <section>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Logo</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Upload Logo Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleLogoUpload}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              {data.logoUrl && (
                <div className="mt-2">
                  <img 
                    src={data.logoUrl} 
                    alt="Logo preview" 
                    className="max-h-20 max-w-32 object-contain border border-gray-200 rounded"
                  />
                  <button
                    onClick={() => updateField('logoUrl', '')}
                    className="mt-2 px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded-md"
                  >
                    Remove Logo
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Project Details */}
        <section>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Project Details</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Title
              </label>
              <input
                type="text"
                value={data.title}
                onChange={(e) => updateField('title', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={getDateInputValue()}
                  onChange={handleDateChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Valid Until
                </label>
                <select
                  value={getValidUntilDisplayValue()}
                  onChange={(e) => handleValidUntilChange(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="-">-</option>
                  {validUntilOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Description */}
        <section>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Description</h3>
          <textarea
            value={data.description}
            onChange={(e) => updateField('description', e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </section>

        {/* Line Items */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Line Items</h3>
            <button
              onClick={addLineItem}
              className="px-3 py-1 text-sm bg-orange-500 text-white rounded-md hover:bg-orange-600"
            >
              + Add Item
            </button>
          </div>
          <div className="space-y-3">
            {data.lineItems.map((item) => (
              <div key={item.id} className="p-3 border border-gray-200 rounded-md">
                <div className="space-y-2">
                  <div className="grid grid-cols-12 gap-2 items-start">
                    <div className="col-span-1">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        #
                      </label>
                      <input
                        type="text"
                        value={item.number}
                        onChange={(e) => updateLineItem(item.id, { number: e.target.value })}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                      />
                    </div>
                    <div className="col-span-7">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Title
                      </label>
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => updateLineItem(item.id, { title: e.target.value })}
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Price (LKR)
                      </label>
                      <input
                        type="number"
                        value={item.price || ''}
                        onChange={(e) =>
                          updateLineItem(item.id, {
                            price: e.target.value ? parseFloat(e.target.value) : null,
                          })
                        }
                        placeholder="-"
                        className="w-full px-2 py-1 text-sm border border-gray-300 rounded"
                      />
                    </div>
                    <div className="col-span-1 flex items-end">
                      <button
                        onClick={() => removeLineItem(item.id)}
                        className="px-2 py-1 text-xs text-red-600 hover:bg-red-50 rounded"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id={`quantity-${item.id}`}
                      checked={item.useQuantity || false}
                      onChange={(e) =>
                        updateLineItem(item.id, {
                          useQuantity: e.target.checked,
                          quantity: e.target.checked ? (item.quantity || 1) : null,
                        })
                      }
                      className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <label htmlFor={`quantity-${item.id}`} className="text-xs text-gray-700">
                      Enable Quantity
                    </label>
                    {item.useQuantity && (
                      <div className="flex items-center gap-1">
                        <label className="text-xs text-gray-700">Qty:</label>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity || 1}
                          onChange={(e) =>
                            updateLineItem(item.id, {
                              quantity: e.target.value ? parseInt(e.target.value) : 1,
                            })
                          }
                          className="w-16 px-2 py-1 text-xs border border-gray-300 rounded"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Terms */}
        <section>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Payment Terms</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Payment Schedule
              </label>
              <select
                value={data.paymentTerms.option}
                onChange={(e) =>
                  updateField('paymentTerms', {
                    ...data.paymentTerms,
                    option: e.target.value as PaymentTermsOption,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="100% on completion">100% on completion</option>
                <option value="100% on project start">100% on project start</option>
                <option value="40/60">40/60</option>
                <option value="50/50">50/50</option>
                <option value="60/40">60/40</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Revisions
              </label>
              <input
                type="text"
                value={data.paymentTerms.revisions}
                onChange={(e) =>
                  updateField('paymentTerms', {
                    ...data.paymentTerms,
                    revisions: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
          </div>
        </section>

        {/* Additional Notes */}
        <section>
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-lg font-semibold text-gray-800">Additional Notes</h3>
            <button
              onClick={addNote}
              className="px-3 py-1 text-sm bg-orange-500 text-white rounded-md hover:bg-orange-600"
            >
              + Add Note
            </button>
          </div>
          <div className="space-y-2">
            {data.additionalNotes.map((note, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => updateNote(index, e.target.value)}
                  className="flex-1 px-2 py-1 text-xs border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  onClick={() => removeNote(index)}
                  className="px-2 py-1 text-red-600 hover:bg-red-50 rounded-md text-sm"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Payment Account Details */}
        <section>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Payment Account Details</h3>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Bank Name
              </label>
              <input
                type="text"
                value={data.paymentAccountDetails.bankName || ''}
                onChange={(e) =>
                  updateField('paymentAccountDetails', {
                    ...data.paymentAccountDetails,
                    bankName: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account Number
                </label>
                <input
                  type="text"
                  value={data.paymentAccountDetails.accountNumber || ''}
                  onChange={(e) =>
                    updateField('paymentAccountDetails', {
                      ...data.paymentAccountDetails,
                      accountNumber: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Account Holder Name
                </label>
                <input
                  type="text"
                  value={data.paymentAccountDetails.accountHolderName || ''}
                  onChange={(e) =>
                    updateField('paymentAccountDetails', {
                      ...data.paymentAccountDetails,
                      accountHolderName: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Branch
                </label>
                <input
                  type="text"
                  value={data.paymentAccountDetails.branch || ''}
                  onChange={(e) =>
                    updateField('paymentAccountDetails', {
                      ...data.paymentAccountDetails,
                      branch: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  SWIFT Code
                </label>
                <input
                  type="text"
                  value={data.paymentAccountDetails.swiftCode || ''}
                  onChange={(e) =>
                    updateField('paymentAccountDetails', {
                      ...data.paymentAccountDetails,
                      swiftCode: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Issued By/For */}
        <section>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">Issued By/For</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-md font-medium mb-2 text-gray-700">Issued By</h4>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={data.issuedBy.name}
                    onChange={(e) =>
                      updateField('issuedBy', { ...data.issuedBy, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.issuedBy.email}
                    onChange={(e) =>
                      updateField('issuedBy', { ...data.issuedBy, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={data.issuedBy.phone || ''}
                    onChange={(e) =>
                      updateField('issuedBy', { ...data.issuedBy, phone: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-md font-medium mb-2 text-gray-700">Issued For</h4>
              <div className="grid grid-cols-1 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    value={data.issuedFor.name}
                    onChange={(e) =>
                      updateField('issuedFor', { ...data.issuedFor, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    value={data.issuedFor.email || ''}
                    onChange={(e) =>
                      updateField('issuedFor', { ...data.issuedFor, email: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Phone
                  </label>
                  <input
                    type="tel"
                    value={data.issuedFor.phone || ''}
                    onChange={(e) =>
                      updateField('issuedFor', { ...data.issuedFor, phone: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}


