'use client';

import React, { useState } from 'react';
import { Plus, Trash2, Printer, Edit3 } from 'lucide-react';
import type { CrmClient } from '@/actions/crm';
import {
  type AgencySettingsItem,
  type ExpenseItem,
  type InvoiceItem,
  STATUS_BADGE,
  formatDate,
  formatMoney,
} from './types';

interface FinanceModuleProps {
  invoices: InvoiceItem[];
  expenses: ExpenseItem[];
  clients: CrmClient[];
  settings: AgencySettingsItem;
  onOpenNewInvoice: () => void;
  onEditInvoice: (inv: InvoiceItem) => void;
  onDeleteInvoice: (id: string) => void;
  onOpenNewExpense: () => void;
  onDeleteExpense: (id: string) => void;
}

export default function FinanceModule({
  invoices,
  expenses,
  clients,
  settings,
  onOpenNewInvoice,
  onEditInvoice,
  onDeleteInvoice,
  onOpenNewExpense,
  onDeleteExpense,
}: FinanceModuleProps) {
  const [subTab, setSubTab] = useState<'invoices' | 'expenses'>('invoices');

  const paid = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + Number(i.total_amount || 0), 0);
  const outstanding = invoices
    .filter((i) => i.status === 'sent' || i.status === 'overdue')
    .reduce((sum, i) => sum + Number(i.total_amount || 0), 0);
  const totalExp = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);
  const net = paid - totalExp;

  const getClient = (id?: string | null) => clients.find((c) => c.id === id);

  const escapeHtml = (value: unknown) =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const handlePrintInvoice = (inv: InvoiceItem) => {
    const client = getClient(inv.client_id);
    const rows = (inv.line_items || [])
      .map(
        (li) =>
          `<tr>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0">${escapeHtml(li.description)}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right">${escapeHtml(li.qty)}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right">${escapeHtml(formatMoney(li.rate, inv.currency))}</td>
            <td style="padding:10px;border-bottom:1px solid #e2e8f0;text-align:right">${escapeHtml(formatMoney(li.qty * li.rate, inv.currency))}</td>
          </tr>`
      )
      .join('');

    const win = window.open('', '_blank', 'width=820,height=900,noopener,noreferrer');
    if (!win) return;
    win.opener = null;
    win.document.write(`<!doctype html><html><head><title>Invoice ${escapeHtml(inv.invoice_number)}</title></head>
      <body style="font-family:system-ui,-apple-system,sans-serif;padding:40px;color:#0f172a;max-width:760px;margin:auto">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:32px">
          <div>
            <h1 style="margin:0;font-size:28px">${escapeHtml(settings.company_name)}.</h1>
            <p style="margin:4px 0;color:#475569;font-size:13px">${escapeHtml(settings.address)}</p>
            <p style="margin:0;color:#475569;font-size:13px">${escapeHtml(settings.contact_email)} &bull; ${escapeHtml(settings.website_url)}</p>
          </div>
          <div style="text-align:right">
            <h2 style="margin:0;font-size:18px;letter-spacing:0.08em;color:#0284c7">INVOICE</h2>
            <p style="margin:6px 0 0;font-family:monospace;font-size:14px">${escapeHtml(inv.invoice_number)}</p>
            <p style="margin:4px 0 0;font-size:12px;color:#64748b">Issued: ${escapeHtml(formatDate(inv.issue_date))}</p>
            ${inv.due_date ? `<p style="margin:2px 0 0;font-size:12px;color:#64748b">Due: ${escapeHtml(formatDate(inv.due_date))}</p>` : ''}
          </div>
        </div>
        <div style="margin-bottom:28px;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px">
          <div style="font-size:11px;text-transform:uppercase;color:#64748b;margin-bottom:4px">Bill To</div>
          <div style="font-weight:700">${escapeHtml(client?.full_name || 'Client')}</div>
          ${client?.company_name ? `<div style="font-size:13px">${escapeHtml(client.company_name)}</div>` : ''}
          ${client?.email ? `<div style="font-size:13px;color:#475569">${escapeHtml(client.email)}</div>` : ''}
        </div>
        <table style="width:100%;border-collapse:collapse;font-size:14px;margin-bottom:24px">
          <thead>
            <tr style="background:#f1f5f9;text-align:left">
              <th style="padding:10px">Description</th>
              <th style="padding:10px;text-align:right">Qty</th>
              <th style="padding:10px;text-align:right">Rate</th>
              <th style="padding:10px;text-align:right">Amount</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
        <div style="margin-left:auto;max-width:260px;font-size:14px">
          <div style="display:flex;justify-content:space-between;padding:6px 0"><span>Subtotal</span><span>${escapeHtml(formatMoney(inv.subtotal, inv.currency))}</span></div>
          <div style="display:flex;justify-content:space-between;padding:6px 0"><span>Tax (${escapeHtml(inv.tax_rate)}%)</span><span>${escapeHtml(formatMoney(inv.subtotal * (inv.tax_rate / 100), inv.currency))}</span></div>
          <div style="display:flex;justify-content:space-between;padding:10px 0;border-top:2px solid #0f172a;font-weight:800;font-size:16px"><span>Total</span><span>${escapeHtml(formatMoney(inv.total_amount, inv.currency))}</span></div>
        </div>
        ${inv.notes ? `<p style="margin-top:32px;font-size:12px;color:#475569;border-top:1px solid #e2e8f0;padding-top:12px">${escapeHtml(inv.notes)}</p>` : ''}
        <script>window.print();</script>
      </body></html>`);
    win.document.close();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="card-studio p-5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Paid Revenue</span>
          <div className="text-2xl font-extrabold text-[#34D399] mt-2">{formatMoney(paid, settings.currency)}</div>
        </div>
        <div className="card-studio p-5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Outstanding</span>
          <div className="text-2xl font-extrabold text-amber-300 mt-2">{formatMoney(outstanding, settings.currency)}</div>
        </div>
        <div className="card-studio p-5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Total Expenses</span>
          <div className="text-2xl font-extrabold text-rose-300 mt-2">{formatMoney(totalExp, settings.currency)}</div>
        </div>
        <div className="card-studio p-5">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">Net Cashflow</span>
          <div className={`text-2xl font-extrabold mt-2 ${net >= 0 ? 'text-white' : 'text-rose-400'}`}>
            {formatMoney(net, settings.currency)}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[#05080F] border border-white/[0.08] p-1 gap-1">
          <button
            type="button"
            onClick={() => setSubTab('invoices')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              subTab === 'invoices' ? 'bg-[#06B6D4]/15 text-[#22D3EE]' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Invoices ({invoices.length})
          </button>
          <button
            type="button"
            onClick={() => setSubTab('expenses')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
              subTab === 'expenses' ? 'bg-[#06B6D4]/15 text-[#22D3EE]' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Expenses ({expenses.length})
          </button>
        </div>

        {subTab === 'invoices' ? (
          <button type="button" onClick={onOpenNewInvoice} className="btn-primary text-xs py-2 px-4">
            <Plus className="w-3.5 h-3.5" />
            <span>Create Invoice</span>
          </button>
        ) : (
          <button type="button" onClick={onOpenNewExpense} className="btn-primary text-xs py-2 px-4">
            <Plus className="w-3.5 h-3.5" />
            <span>Add Expense</span>
          </button>
        )}
      </div>

      {subTab === 'invoices' ? (
        <div className="card-studio p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#05080F] border-b border-white/[0.07] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-5 py-3.5">Invoice #</th>
                  <th className="px-5 py-3.5">Client / Title</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5">Status</th>
                  <th className="px-5 py-3.5">Due Date</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-mono text-xs text-[#22D3EE]">{inv.invoice_number}</td>
                    <td className="px-5 py-4">
                      <p className="font-semibold text-white">{inv.title}</p>
                      <p className="text-xs text-[#94A3B8]">{getClient(inv.client_id)?.full_name || 'No client linked'}</p>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-white">
                      {formatMoney(inv.total_amount, inv.currency)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[inv.status]}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-mono text-xs text-[#64748B]">{formatDate(inv.due_date)}</td>
                    <td className="px-5 py-4 text-right whitespace-nowrap space-x-1">
                      <button
                        type="button"
                        onClick={() => handlePrintInvoice(inv)}
                        title="Download / Print PDF"
                        className="p-1.5 rounded-lg text-[#22D3EE] hover:bg-cyan-500/10 cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditInvoice(inv)}
                        title="Edit Invoice"
                        className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteInvoice(inv.id)}
                        title="Delete Invoice"
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {invoices.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-xs text-[#64748B]">
                      No invoices yet. Click &ldquo;Create Invoice&rdquo; to generate printable PDF invoices.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="card-studio p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#05080F] border-b border-white/[0.07] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-5 py-3.5">Title</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Vendor</th>
                  <th className="px-5 py-3.5">Date</th>
                  <th className="px-5 py-3.5">Amount</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {expenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-white/[0.02]">
                    <td className="px-5 py-4 font-semibold text-white">{exp.title}</td>
                    <td className="px-5 py-4 text-xs text-[#CBD5E1] capitalize">{exp.category}</td>
                    <td className="px-5 py-4 text-xs text-[#94A3B8]">{exp.vendor || '—'}</td>
                    <td className="px-5 py-4 font-mono text-xs text-[#64748B]">{formatDate(exp.expense_date)}</td>
                    <td className="px-5 py-4 font-mono text-xs text-rose-300">{formatMoney(exp.amount, exp.currency)}</td>
                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => onDeleteExpense(exp.id)}
                        className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {expenses.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-5 py-12 text-center text-xs text-[#64748B]">
                      No expenses recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
