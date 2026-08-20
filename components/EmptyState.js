import Link from 'next/link';

export default function EmptyState({ title, message, actionText, actionLink }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-8 max-w-sm mx-auto animate-fadein">
      {/* ASCII art frame */}
      <div className="font-mono text-text-muted mb-6 leading-tight text-left select-none">
        <div className="text-[11px] leading-5">
          <span>┌─────────────┐</span><br />
          <span>│  <span className="text-text-secondary font-bold">0 RESULTS</span>  │</span><br />
          <span>└─────────────┘</span>
        </div>
      </div>

      <h3 className="text-xs font-bold text-text-primary uppercase tracking-widest mb-2">
        {title}
      </h3>
      <p className="text-text-secondary text-xs leading-relaxed mb-6 max-w-xs">
        {message}
      </p>

      {actionText && actionLink && (
        <Link href={actionLink}>
          <span className="px-4 py-2 bg-text-primary text-bg-app hover:bg-text-primary/90 text-[10px] font-mono font-bold rounded-[4px] transition-all duration-150 inline-block cursor-pointer tracking-wider uppercase">
            {actionText}
          </span>
        </Link>
      )}
    </div>
  );
}
