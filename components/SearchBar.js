export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full group">
      {/* Left prefix */}
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
        <span className="font-mono text-[11px] font-semibold text-text-muted group-focus-within:text-accent-app transition-colors select-none">
          grep:
        </span>
      </div>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="search by name, tech, or description..."
        className="block w-full pl-14 pr-24 py-2.5 bg-surface-app border border-border-app rounded-[4px] text-text-primary placeholder-text-muted/60 text-sm focus:outline-none focus:border-accent-app focus:ring-1 focus:ring-accent-app/30 transition-all duration-150 font-mono"
      />

      {/* Right: shortcut badge + clear */}
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2 pointer-events-none">
        {value ? (
          <button
            className="pointer-events-auto text-text-muted hover:text-text-primary text-xs font-mono transition-colors"
            onClick={() => onChange('')}
          >
            ✕
          </button>
        ) : (
          <span className="font-mono text-[9px] text-text-muted border border-border-app px-1.5 py-0.5 rounded-[3px] tracking-wider">
            /
          </span>
        )}
      </div>
    </div>
  );
}
