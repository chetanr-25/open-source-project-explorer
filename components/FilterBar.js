export default function FilterBar({
  activeDomain,
  setActiveDomain,
  activeDifficulty,
  setActiveDifficulty,
  beginnerFriendlyOnly,
  setBeginnerFriendlyOnly,
  goodFirstIssueOnly,
  setGoodFirstIssueOnly,
  sortBy,
  setSortBy,
  domains = [],
  difficulties = ["Beginner", "Intermediate", "Advanced"]
}) {
  return (
    <div className="bg-surface-app border border-border-app rounded-[6px] p-5 flex flex-col gap-5">
      {/* Domain filters */}
      <div>
        <h4 className="font-mono text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2.5">Domain</h4>
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveDomain('')}
            className={`px-2.5 py-1 rounded-[6px] text-xs font-mono transition-all ${
              activeDomain === ''
                ? 'bg-accent-app text-background font-semibold'
                : 'bg-transparent text-text-secondary hover:text-text-primary border border-border-app'
            }`}
          >
            ALL
          </button>
          {domains.map(domain => (
            <button
              key={domain}
              onClick={() => setActiveDomain(domain)}
              className={`px-2.5 py-1 rounded-[6px] text-xs font-mono transition-all uppercase ${
                activeDomain === domain
                  ? 'bg-accent-app text-background font-semibold'
                  : 'bg-transparent text-text-secondary hover:text-text-primary border border-border-app'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty and Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
        {/* Difficulty */}
        <div>
          <h4 className="font-mono text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2.5">Difficulty</h4>
          <div className="flex gap-1.5">
            <button
              onClick={() => setActiveDifficulty('')}
              className={`flex-1 px-2.5 py-1 rounded-[6px] text-xs font-mono transition-all text-center border ${
                activeDifficulty === ''
                  ? 'bg-accent-app text-background border-accent-app font-semibold'
                  : 'bg-transparent text-text-secondary border-border-app hover:text-text-primary'
              }`}
            >
              ALL
            </button>
            {difficulties.map(diff => (
              <button
                key={diff}
                onClick={() => setActiveDifficulty(diff)}
                className={`flex-1 px-2.5 py-1 rounded-[6px] text-xs font-mono transition-all text-center border ${
                  activeDifficulty === diff
                    ? 'bg-accent-app text-background border-accent-app font-semibold'
                    : 'bg-transparent text-text-secondary border-border-app hover:text-text-primary'
                }`}
              >
                {diff.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Sorting */}
        <div>
          <h4 className="font-mono text-[10px] font-bold text-text-secondary uppercase tracking-wider mb-2.5">Sort By</h4>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-transparent border border-border-app rounded-[6px] px-3 py-1.5 text-text-secondary text-xs font-mono focus:outline-none focus:border-accent-app focus:ring-1 focus:ring-accent-app/50"
          >
            <option value="stars">STARS (HIGH TO LOW)</option>
            <option value="name">NAME (A-Z)</option>
            <option value="newest">RECENTLY ADDED</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap gap-4 pt-2 md:pt-0">
          <label className="flex items-center gap-2 cursor-pointer select-none text-text-secondary text-xs font-mono">
            <input
              type="checkbox"
              checked={beginnerFriendlyOnly}
              onChange={(e) => setBeginnerFriendlyOnly(e.target.checked)}
              className="w-3.5 h-3.5 rounded-[4px] border-border-app text-accent-app bg-surface-app focus:ring-accent-app focus:ring-offset-bg-app accent-accent-app"
            />
            <span>BEGINNER FRIENDLY</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-text-secondary text-xs font-mono">
            <input
              type="checkbox"
              checked={goodFirstIssueOnly}
              onChange={(e) => setGoodFirstIssueOnly(e.target.checked)}
              className="w-3.5 h-3.5 rounded-[4px] border-border-app text-accent-app bg-surface-app focus:ring-accent-app focus:ring-offset-bg-app accent-accent-app"
            />
            <span>GOOD FIRST ISSUE</span>
          </label>
        </div>
      </div>
    </div>
  );
}
