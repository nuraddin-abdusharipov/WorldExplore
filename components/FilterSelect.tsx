import { ChevronDown } from 'lucide-react';

interface FilterProps {
  value: string;
  onChange: (value: string) => void;
  options: { label: string; value: string }[];
  placeholder?: string;
  className?: string;
}

export function FilterSelect({ value, onChange, options, placeholder, className = '' }: FilterProps) {
  return (
    <div className={`relative min-w-[200px] ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="block w-full appearance-none bg-white/5 border border-white/10 rounded-full py-2.5 pl-4 pr-10 focus:outline-none focus:border-indigo-500 transition-colors text-sm text-slate-200 placeholder:text-slate-500 cursor-pointer"
      >
        {placeholder && (
          <option value="" className="bg-slate-900">
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value} className="bg-slate-900">
            {opt.label}
          </option>
        ))}
      </select>
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-4">
        <ChevronDown className="h-5 w-5 text-slate-400" />
      </div>
    </div>
  );
}
