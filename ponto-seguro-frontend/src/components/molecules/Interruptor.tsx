import type { ReactNode } from 'react';

export function Interruptor({ marcado, onChange, children }: { marcado: boolean; onChange: (v: boolean) => void; children: ReactNode }) {
  return (
    <label className="flex min-h-11 cursor-pointer items-center justify-between gap-4 print:hidden">
      <span className="min-w-0">{children}</span>
      <span className="relative inline-flex flex-none">
        <input type="checkbox" checked={marcado} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
        <span className="h-7 w-12 rounded-full bg-areia-3 transition peer-checked:bg-mar peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-mar" />
        <span className="absolute top-1 left-1 size-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
      </span>
    </label>
  );
}
