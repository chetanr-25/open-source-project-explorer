import Link from 'next/link';

export default function EmptyState({ title, message, actionText, actionLink }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-transparent border border-dashed border-border-app rounded-[6px] max-w-md mx-auto my-12">
      <div className="font-mono text-sm text-text-secondary mb-3 select-none">
        [ NULL ]
      </div>
      <h3 className="text-sm font-bold text-text-primary uppercase tracking-wider mb-1">
        {title}
      </h3>
      <p className="text-text-secondary text-xs max-w-xs mb-5 leading-relaxed">
        {message}
      </p>
      {actionText && actionLink && (
        <Link href={actionLink}>
          <span className="px-3 py-1.5 bg-text-primary text-bg-app hover:bg-text-primary/95 text-xs font-mono font-bold rounded-[6px] transition-all duration-150 inline-block cursor-pointer">
            {actionText.toUpperCase()}
          </span>
        </Link>
      )}
    </div>
  );
}
