import React from "react";

export function LoadingState({ config }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/20 to-teal-50/30">
      <div className="text-center">
        <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-teal-500 to-blue-600 flex items-center justify-center text-white font-semibold text-lg mx-auto mb-4 animate-pulse">
          {config.bankShortName || "..."}
        </div>
        <p className="text-sm text-slate-600">Loading {config.bankName || "Bank"}...</p>
      </div>
    </div>
  );
}