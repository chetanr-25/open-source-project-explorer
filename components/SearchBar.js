export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
        <span className="font-mono text-xs font-bold text-text-secondary select-none">grep:</span>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="query dataset..."
        className="block w-full pl-14 pr-4 py-2.5 bg-surface-app border border-border-app rounded-[6px] text-text-primary placeholder-text-secondary/60 text-sm focus:outline-none focus:border-accent-app focus:ring-1 focus:ring-accent-app/50 transition-all duration-150 font-mono"
      />
    </div>
  );
}
