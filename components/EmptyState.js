import Link from 'next/link';

export default function EmptyState({ icon, title, message, actionText, actionLink }) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 bg-slate-800/20 border border-slate-700/40 rounded-2xl max-w-lg mx-auto my-12">
      <div className="text-5xl mb-4 filter drop-shadow-[0_0_15px_rgba(20,184,166,0.2)]">
        {icon || '📭'}
      </div>
      <h3 className="text-xl font-bold text-slate-100 mb-2">
        {title}
      </h3>
      <p className="text-slate-400 text-sm max-w-sm mb-6 leading-relaxed">
        {message}
      </p>
      {actionText && actionLink && (
        <Link href={actionLink}>
          <span className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-slate-950 font-bold rounded-xl shadow-lg shadow-teal-500/10 transition-all duration-200 inline-block hover:scale-[1.02]">
            {actionText}
          </span>
        </Link>
      )}
    </div>
  );
}
