import React from 'react';

export default function BrandPanel() {
  return (
    <div className="hidden lg:flex flex-col justify-between gap-6 p-8 rounded-2xl bg-gradient-to-br from-indigo-700 to-purple-600 text-white shadow-2xl">
      <div>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">PC</div>
          <div>
            <div className="text-sm text-indigo-100">PariahCode</div>
            <div className="text-lg font-extrabold tracking-tight">Community Management</div>
          </div>
        </div>
        <p className="mt-4 text-indigo-100 max-w-sm">
          Empower connections, triage issues fast, and keep every member heard. Roles-aware workflows and clear SLAs.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="p-4 bg-white/10 rounded-lg">
          <div className="text-xs font-medium">SLA</div>
          <div className="text-2xl font-bold mt-1">98%</div>
        </div>
        <div className="p-4 bg-white/10 rounded-lg">
          <div className="text-xs font-medium">Avg Response</div>
          <div className="text-2xl font-bold mt-1">2.3h</div>
        </div>
      </div>
    </div>
  );
}
