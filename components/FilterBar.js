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
    <div className="bg-slate-800/40 border border-slate-700/60 rounded-xl p-6 flex flex-col gap-6">
      {/* Domain filters */}
      <div>
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Domain</h4>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setActiveDomain('')}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeDomain === ''
                ? 'bg-teal-500 text-slate-950 font-semibold shadow-md shadow-teal-500/10'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
            }`}
          >
            All Domains
          </button>
          {domains.map(domain => (
            <button
              key={domain}
              onClick={() => setActiveDomain(domain)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                activeDomain === domain
                  ? 'bg-teal-500 text-slate-950 font-semibold shadow-md shadow-teal-500/10'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              {domain}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty and Toggles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-end">
        {/* Difficulty */}
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Difficulty</h4>
          <div className="flex gap-2">
            <button
              onClick={() => setActiveDifficulty('')}
              className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all text-center border ${
                activeDifficulty === ''
                  ? 'bg-teal-500 text-slate-950 border-teal-400 font-semibold'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
              }`}
            >
              All
            </button>
            {difficulties.map(diff => (
              <button
                key={diff}
                onClick={() => setActiveDifficulty(diff)}
                className={`flex-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-all text-center border ${
                  activeDifficulty === diff
                    ? 'bg-teal-500 text-slate-950 border-teal-400 font-semibold'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>

        {/* Sorting */}
        <div>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Sort By</h4>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          >
            <option value="stars">Stars (High to Low)</option>
            <option value="name">Name (A-Z)</option>
            <option value="newest">Recently Added</option>
          </select>
        </div>

        {/* Toggles */}
        <div className="flex flex-wrap gap-4 pt-2 md:pt-0">
          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300 text-sm">
            <input
              type="checkbox"
              checked={beginnerFriendlyOnly}
              onChange={(e) => setBeginnerFriendlyOnly(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 text-teal-500 bg-slate-800 focus:ring-teal-500 focus:ring-offset-slate-900 focus:ring-2 accent-teal-500"
            />
            <span>Beginner Friendly Only</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer select-none text-slate-300 text-sm">
            <input
              type="checkbox"
              checked={goodFirstIssueOnly}
              onChange={(e) => setGoodFirstIssueOnly(e.target.checked)}
              className="w-4 h-4 rounded border-slate-700 text-teal-500 bg-slate-800 focus:ring-teal-500 focus:ring-offset-slate-900 focus:ring-2 accent-teal-500"
            />
            <span>Good First Issue Only</span>
          </label>
        </div>
      </div>
    </div>
  );
}
