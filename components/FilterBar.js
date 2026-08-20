"use client";

import { useState } from 'react';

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
  difficulties = ['Beginner', 'Intermediate', 'Advanced'],
}) {
  const [collapsed, setCollapsed] = useState(false);

  const activeCount = [
    activeDomain,
    activeDifficulty,
    beginnerFriendlyOnly,
    goodFirstIssueOnly,
    sortBy !== 'stars',
  ].filter(Boolean).length;

  const clearAll = () => {
    setActiveDomain('');
    setActiveDifficulty('');
    setBeginnerFriendlyOnly(false);
    setGoodFirstIssueOnly(false);
    setSortBy('stars');
  };

  const DIFF_COLORS = {
    Beginner:     'data-[active=true]:text-emerald-500 data-[active=true]:border-emerald-500/30 data-[active=true]:bg-emerald-500/[0.06]',
    Intermediate: 'data-[active=true]:text-amber-400  data-[active=true]:border-amber-400/30  data-[active=true]:bg-amber-400/[0.06]',
    Advanced:     'data-[active=true]:text-rose-500   data-[active=true]:border-rose-500/30   data-[active=true]:bg-rose-500/[0.06]',
  };

  return (
    <div className="bg-surface-app border border-border-app rounded-[4px] overflow-hidden">
      {/* Filter bar header */}
      <div
        className="flex items-center justify-between px-4 py-2.5 cursor-pointer select-none hover:bg-surface-2 transition-colors"
        onClick={() => setCollapsed(c => !c)}
      >
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] font-bold text-text-secondary uppercase tracking-wider">
            Filters
          </span>
          {activeCount > 0 && (
            <span className="font-mono text-[9px] bg-accent-bg text-accent-app border border-accent-app/20 px-1.5 py-px rounded-[3px] font-bold">
              {activeCount} active
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          {activeCount > 0 && (
            <button
              onClick={(e) => { e.stopPropagation(); clearAll(); }}
              className="font-mono text-[10px] text-text-muted hover:text-text-secondary transition-colors"
            >
              RESET
            </button>
          )}
          <span className="font-mono text-[10px] text-text-muted">
            {collapsed ? '▸' : '▾'}
          </span>
        </div>
      </div>

      {/* Collapsible body */}
      {!collapsed && (
        <div className="border-t border-border-app p-4 flex flex-col gap-5">

          {/* Domain */}
          <div>
            <h4 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-2.5">
              Domain
            </h4>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveDomain('')}
                className={`px-2.5 py-1 rounded-[3px] text-[10px] font-mono font-semibold transition-all border ${
                  activeDomain === ''
                    ? 'bg-accent-app text-bg-app border-accent-app'
                    : 'bg-transparent text-text-secondary border-border-app hover:border-text-muted hover:text-text-primary'
                }`}
              >
                ALL
              </button>
              {domains.map(domain => (
                <button
                  key={domain}
                  onClick={() => setActiveDomain(domain)}
                  className={`px-2.5 py-1 rounded-[3px] text-[10px] font-mono font-semibold transition-all border uppercase ${
                    activeDomain === domain
                      ? 'bg-accent-app text-bg-app border-accent-app'
                      : 'bg-transparent text-text-secondary border-border-app hover:border-text-muted hover:text-text-primary'
                  }`}
                >
                  {domain}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            {/* Difficulty */}
            <div>
              <h4 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-2.5">
                Difficulty
              </h4>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => setActiveDifficulty('')}
                  className={`px-2.5 py-1 rounded-[3px] text-[10px] font-mono font-semibold border transition-all ${
                    activeDifficulty === ''
                      ? 'bg-accent-app text-bg-app border-accent-app'
                      : 'bg-transparent text-text-secondary border-border-app hover:border-text-muted hover:text-text-primary'
                  }`}
                >
                  ALL
                </button>
                {difficulties.map(diff => (
                  <button
                    key={diff}
                    data-active={activeDifficulty === diff}
                    onClick={() => setActiveDifficulty(diff)}
                    className={`px-2.5 py-1 rounded-[3px] text-[10px] font-mono font-semibold border transition-all ${DIFF_COLORS[diff]} ${
                      activeDifficulty === diff
                        ? 'border-current'
                        : 'bg-transparent text-text-secondary border-border-app hover:border-text-muted hover:text-text-primary'
                    }`}
                  >
                    {diff.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div>
              <h4 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-2.5">
                Sort By
              </h4>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-surface-2 border border-border-app rounded-[3px] px-3 py-1.5 text-text-secondary text-[10px] font-mono focus:outline-none focus:border-accent-app focus:ring-1 focus:ring-accent-app/30 cursor-pointer hover:border-text-muted transition-colors"
              >
                <option value="stars">★ Stars (high → low)</option>
                <option value="name">A → Z  Name</option>
                <option value="newest">⏱ Recently Added</option>
              </select>
            </div>

            {/* Toggles */}
            <div>
              <h4 className="font-mono text-[9px] font-bold text-text-muted uppercase tracking-widest mb-2.5">
                Labels
              </h4>
              <div className="flex flex-col gap-2">
                <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                  <div
                    onClick={() => setBeginnerFriendlyOnly(v => !v)}
                    className={`w-7 h-4 rounded-full border transition-all flex items-center ${
                      beginnerFriendlyOnly
                        ? 'bg-emerald-500 border-emerald-500'
                        : 'bg-surface-2 border-border-app group-hover:border-text-muted'
                    }`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full bg-white transition-transform mx-0.5 ${beginnerFriendlyOnly ? 'translate-x-3' : 'translate-x-0'}`} />
                  </div>
                  <span className="font-mono text-[10px] text-text-secondary group-hover:text-text-primary transition-colors">
                    ▸ Beginner Friendly
                  </span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                  <div
                    onClick={() => setGoodFirstIssueOnly(v => !v)}
                    className={`w-7 h-4 rounded-full border transition-all flex items-center ${
                      goodFirstIssueOnly
                        ? 'bg-purple-500 border-purple-500'
                        : 'bg-surface-2 border-border-app group-hover:border-text-muted'
                    }`}
                  >
                    <div className={`w-2.5 h-2.5 rounded-full bg-white transition-transform mx-0.5 ${goodFirstIssueOnly ? 'translate-x-3' : 'translate-x-0'}`} />
                  </div>
                  <span className="font-mono text-[10px] text-text-secondary group-hover:text-text-primary transition-colors">
                    # Good First Issue
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
