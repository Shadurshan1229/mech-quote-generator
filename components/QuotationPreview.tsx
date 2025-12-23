'use client';

import { QuotationData } from '@/types/quotation';
import { calculateSubtotal, calculateTotal, formatCurrency } from '@/utils/calculations';
import { forwardRef } from 'react';
import Logo from './Logo';

interface QuotationPreviewProps {
  data: QuotationData;
}

const QuotationPreview = forwardRef<HTMLDivElement, QuotationPreviewProps>(
  ({ data }, ref) => {
    const subtotal = calculateSubtotal(data);
    const total = calculateTotal(data);

    return (
      <div
        ref={ref}
        className="w-full max-w-[210mm] mx-auto bg-[#faf8f3] p-[20mm]"
        style={{
          minHeight: '297mm', // A4 height
        }}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h1 className="font-termina text-3xl font-bold text-black tracking-tight leading-none">PROJECT QUOTE</h1>
          <Logo logoUrl={data.logoUrl} />
        </div>

        {/* Divider */}
        <div className="border-t border-black mb-4"></div>

        {/* Project Details */}
        <div className="mb-5 space-y-0.5 text-sm text-black">
          <div>
            <span className="font-normal">Title : {data.title}</span>
          </div>
          <div>
            <span className="font-normal">Date : {data.date}</span>
          </div>
          <div>
            <span className="font-normal">Valid untill : {data.validUntil}</span>
          </div>
        </div>

        {/* Description */}
        <div className="mb-5">
          <h2 className="font-termina text-base font-bold text-black underline mb-2">Description</h2>
          <p className="text-sm text-black leading-relaxed font-normal">{data.description}</p>
        </div>

        {/* Services and Pricing */}
        <div className="mb-5">
          <div className="flex justify-between items-baseline mb-2 pb-1 border-b border-black">
            <h2 className="font-termina text-base font-bold text-black">Description</h2>
            <div className="font-termina text-base font-bold text-black min-w-[140px] text-right">
              {data.lineItems.some(item => item.useQuantity) ? 'Total (LKR)' : 'Price (LKR)'}
            </div>
          </div>

          <div className="space-y-1.5 mb-3">
            {data.lineItems.map((item) => {
              const itemTotal = item.useQuantity && item.quantity && item.price !== null
                ? item.price * item.quantity
                : item.price;
              return (
                <div key={item.id} className="flex justify-between items-start">
                  <div className="flex-1 flex items-start gap-2">
                    <span className="text-[#FF6B35] font-medium text-sm">#{item.number}</span>
                    <div className="flex flex-col">
                      <span className="text-sm text-black font-normal">{item.title}</span>
                      {item.useQuantity && item.quantity && (
                        <span className="text-xs text-gray-600">Qty: {item.quantity}</span>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-black text-right min-w-[140px] font-normal">
                    {itemTotal !== null ? formatCurrency(itemTotal) : '-'}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="border-t border-black my-3"></div>

          {/* Subtotal and Total */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-sm text-black font-normal">Sub Total</span>
              <span className="text-sm text-black font-normal">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold text-black font-termina">TOTAL</span>
              <span className="text-sm font-bold text-[#FF6B35] font-termina">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>

        {/* Payment Terms */}
        <div className="mb-5">
          <h2 className="font-termina text-base font-bold text-black underline mb-2">Payment Terms</h2>
          <ul className="list-none space-y-0.5 text-sm text-black font-normal">
            {data.paymentTerms.option === '100% on completion' && (
              <li>Payment Schedule - 100% payment is due on project completion.</li>
            )}
            {data.paymentTerms.option === '100% on project start' && (
              <li>Payment Schedule - 100% payment is needed to start the project.</li>
            )}
            {data.paymentTerms.option === '40/60' && (
              <li>Payment Schedule - <span className="font-bold text-[#FF6B35]">40%</span> payment is needed to start the project. The remaining <span className="font-bold text-[#FF6B35]">60%</span> is due on project completion.</li>
            )}
            {data.paymentTerms.option === '50/50' && (
              <li>Payment Schedule - <span className="font-bold text-[#FF6B35]">50%</span> payment is needed to start the project. The remaining <span className="font-bold text-[#FF6B35]">50%</span> is due on project completion.</li>
            )}
            {data.paymentTerms.option === '60/40' && (
              <li>Payment Schedule - <span className="font-bold text-[#FF6B35]">60%</span> payment is needed to start the project. The remaining <span className="font-bold text-[#FF6B35]">40%</span> is due on project completion.</li>
            )}
            <li>Revisions - {data.paymentTerms.revisions}</li>
          </ul>
        </div>

        {/* Additional Notes */}
        <div className="mb-5">
          <h2 className="font-termina text-base font-bold text-black underline mb-2">Additional Notes</h2>
          <ul className="list-none space-y-0.5 text-xs text-black font-normal">
            {data.additionalNotes.map((note, index) => (
              <li key={index}>{note}</li>
            ))}
          </ul>
        </div>

        {/* Payment Account Details */}
        {(data.paymentAccountDetails.bankName || 
          data.paymentAccountDetails.accountNumber || 
          data.paymentAccountDetails.accountHolderName ||
          data.paymentAccountDetails.branch ||
          data.paymentAccountDetails.swiftCode) && (
          <div className="mb-5">
            <h2 className="font-termina text-base font-bold text-black underline mb-2">Payment Account Details</h2>
            <div className="text-xs text-black font-normal space-y-0.5">
              {data.paymentAccountDetails.bankName && (
                <div>Bank: {data.paymentAccountDetails.bankName}</div>
              )}
              {data.paymentAccountDetails.accountNumber && (
                <div>Account Number: {data.paymentAccountDetails.accountNumber}</div>
              )}
              {data.paymentAccountDetails.accountHolderName && (
                <div>Account Holder: {data.paymentAccountDetails.accountHolderName}</div>
              )}
              {data.paymentAccountDetails.branch && (
                <div>Branch: {data.paymentAccountDetails.branch}</div>
              )}
              {data.paymentAccountDetails.swiftCode && (
                <div>SWIFT Code: {data.paymentAccountDetails.swiftCode}</div>
              )}
            </div>
          </div>
        )}

        {/* Footer Divider */}
        <div className="border-t border-black mb-6"></div>

        {/* Footer */}
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm text-black font-normal mb-0.5">Quotation by</p>
            <p className="text-sm font-bold text-black mb-0.5 font-termina">{data.issuedBy.name}</p>
            <p className="text-sm text-[#FF6B35] font-normal">{data.issuedBy.email}</p>
            {data.issuedBy.phone && (
              <p className="text-sm text-black font-normal">{data.issuedBy.phone}</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-sm text-black font-normal mb-0.5">Quotation for</p>
            <p className="text-sm font-bold text-black mb-0.5 font-termina">{data.issuedFor.name}</p>
            {data.issuedFor.email && (
              <p className="text-sm text-[#FF6B35] font-normal">{data.issuedFor.email}</p>
            )}
            {data.issuedFor.phone && (
              <p className="text-sm text-black font-normal">{data.issuedFor.phone}</p>
            )}
          </div>
        </div>
      </div>
    );
  }
);

QuotationPreview.displayName = 'QuotationPreview';

export default QuotationPreview;

