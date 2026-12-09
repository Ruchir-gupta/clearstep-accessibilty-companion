/**
 * Clean Printable Action Sheet (@media print view)
 * Renders large-print high-contrast document breakdown for printing or saving to PDF.
 */

import React from 'react';
import { SimplifiedResult } from '../utils/simplifier';

interface PrintableActionSheetProps {
  documentTitle: string;
  simplified: SimplifiedResult;
}

export const PrintableActionSheet: React.FC<PrintableActionSheetProps> = ({
  documentTitle,
  simplified,
}) => {
  return (
    <div className="hidden print:block print-sheet p-8 font-sans text-black bg-white">
      {/* Header */}
      <div className="border-b-2 border-black pb-4 mb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-black uppercase tracking-tight">
            ClearStep Accessible Action Sheet
          </h1>
          <span className="text-xs font-mono">
            {new Date().toLocaleDateString()}
          </span>
        </div>
        <div className="text-lg font-bold mt-1">
          Document: {documentTitle}
        </div>
        <div className="text-xs text-gray-700 mt-1">
          Readability: Original Grade {simplified.originalMetrics.gradeLevel.toFixed(1)} → Simplified Grade {simplified.simplifiedMetrics.gradeLevel.toFixed(1)} Plain English
        </div>
      </div>

      {/* 1. In Plain Words */}
      <div className="print-card border border-black p-4 mb-4">
        <h2 className="text-base font-black uppercase tracking-wider mb-2 border-b border-black pb-1">
          1. In Plain Words (Summary)
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm">
          {simplified.plainWordsSummary.map((pt, i) => (
            <li key={i} className="leading-snug">
              {pt}
            </li>
          ))}
        </ul>
      </div>

      {/* 2. Deadlines & Financial Figures */}
      <div className="print-card border border-black p-4 mb-4">
        <h2 className="text-base font-black uppercase tracking-wider mb-2 border-b border-black pb-1">
          2. Critical Deadlines & Financial Figures
        </h2>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <strong className="block text-xs uppercase mb-1">Due Dates:</strong>
            {simplified.extractedEntities.deadlines.map((dl, i) => (
              <div key={i} className="mb-1">
                • <strong>{dl.label}</strong> ({dl.context})
              </div>
            ))}
          </div>
          <div>
            <strong className="block text-xs uppercase mb-1">Amounts & Contacts:</strong>
            {simplified.extractedEntities.amounts.map((am, i) => (
              <div key={i} className="mb-1">
                • <strong>{am.value}</strong>
              </div>
            ))}
            {simplified.extractedEntities.contacts.map((ct, i) => (
              <div key={i} className="mb-1">
                • {ct.type}: <strong>{ct.contact}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Action Checklist */}
      <div className="print-card border border-black p-4 mb-4">
        <h2 className="text-base font-black uppercase tracking-wider mb-2 border-b border-black pb-1">
          3. Step-by-Step Action Checklist
        </h2>
        <div className="space-y-2 text-sm">
          {simplified.actionChecklist.map((step) => (
            <div key={step.id} className="flex items-start gap-2">
              <span className="inline-block w-4 h-4 border-2 border-black mt-0.5" />
              <div>
                <strong>Step {step.stepNumber}:</strong> {step.text}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Watch Out — Red Flags */}
      {simplified.redFlags.length > 0 && (
        <div className="print-card border-2 border-black p-4 mb-4 bg-gray-50">
          <h2 className="text-base font-black uppercase tracking-wider mb-2 border-b border-black pb-1">
            4. Watch Out — Red Flags & Risks
          </h2>
          <div className="space-y-2 text-sm">
            {simplified.redFlags.map((flag, idx) => (
              <div key={idx}>
                <strong>⚠️ {flag.title}:</strong> {flag.warningText}
                <div className="text-xs text-gray-800 italic mt-0.5">
                  Advice: {flag.actionAdvice}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <div className="mt-8 pt-4 border-t border-black text-xs text-center text-gray-600">
        Confidential Document · Processed 100% locally on-device by ClearStep Companion · Zero server upload.
      </div>
    </div>
  );
};
