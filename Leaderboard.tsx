import React, { useState } from 'react';
import { LeaderboardEntry } from '../types';
import { Search, Trophy, Medal, Award, Sparkles, User, TrendingUp } from 'lucide-react';

interface LeaderboardProps {
  entries: LeaderboardEntry[];
}

export const Leaderboard: React.FC<LeaderboardProps> = ({ entries }) => {
  const [searchTerm, setSearchTerm] = useState('');

  // Filter real-time while typing
  const filteredEntries = entries.filter((entry) =>
    entry.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  // Sort descending by post-test score, then development percent
  const sortedEntries = [...filteredEntries].sort((a, b) => {
    if (b.postScore !== a.postScore) {
      return b.postScore - a.postScore;
    }
    return b.developmentPercent - a.developmentPercent;
  });

  return (
    <div className="w-full glass-card rounded-3xl p-6 md:p-8 border border-orange-200/80 shadow-xl shimmer-card mt-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-md shadow-orange-300">
            <Trophy className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              Leaderboard ลีดเดอร์บอร์ดผู้เรียน
              <Sparkles className="w-5 h-5 text-amber-500" />
            </h2>
            <p className="text-sm text-slate-600">
              ลำดับสถิติผู้เรียนเรียงตามคะแนนสอบหลังเรียนสูงสุด (อัปเดตแบบ Real-time)
            </p>
          </div>
        </div>

        {/* Real-time Search Input */}
        <div className="relative min-w-[280px]">
          <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-orange-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ค้นหารายชื่อผู้เรียน..."
            className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-orange-200 bg-white/90 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent text-sm shadow-inner transition-all"
          />
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="overflow-x-auto rounded-2xl border border-orange-100 bg-white/60">
        <table className="w-full text-left text-sm text-slate-700">
          <thead className="bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold">
            <tr>
              <th className="py-3.5 px-4 text-center w-16">อันดับ</th>
              <th className="py-3.5 px-4">ชื่อ-นามสกุล</th>
              <th className="py-3.5 px-4 text-center">คะแนนก่อนเรียน (5)</th>
              <th className="py-3.5 px-4 text-center">คะแนนหลังเรียน (10)</th>
              <th className="py-3.5 px-4 text-center">พัฒนาการ (%)</th>
              <th className="py-3.5 px-4 text-center">ระดับคุณภาพ</th>
              <th className="py-3.5 px-4 text-center hidden sm:table-cell">เวลาบันทึก</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-orange-100/60">
            {sortedEntries.length > 0 ? (
              sortedEntries.map((entry, index) => {
                const rank = index + 1;
                let rankBadge = null;
                let rowBg = "hover:bg-orange-50/50 transition-colors";

                if (rank === 1) {
                  rankBadge = (
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-400 text-amber-950 font-bold text-sm shadow-md">
                      🥇 1
                    </span>
                  );
                  rowBg = "bg-amber-50/80 font-medium hover:bg-amber-100/60";
                } else if (rank === 2) {
                  rankBadge = (
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-800 font-bold text-sm shadow">
                      🥈 2
                    </span>
                  );
                  rowBg = "bg-slate-50/70 hover:bg-slate-100/60";
                } else if (rank === 3) {
                  rankBadge = (
                    <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-700/20 text-amber-900 font-bold text-sm">
                      🥉 3
                    </span>
                  );
                  rowBg = "bg-orange-50/30 hover:bg-orange-50/70";
                } else {
                  rankBadge = (
                    <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-slate-100 text-slate-600 font-semibold text-xs">
                      #{rank}
                    </span>
                  );
                }

                return (
                  <tr key={entry.id || index} className={rowBg}>
                    <td className="py-3.5 px-4 text-center font-bold">
                      {rankBadge}
                    </td>
                    <td className="py-3.5 px-4 font-medium text-slate-900 flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold text-xs shrink-0">
                        {entry.name.charAt(0)}
                      </div>
                      <span className="truncate max-w-[180px] sm:max-w-none">{entry.name}</span>
                    </td>
                    <td className="py-3.5 px-4 text-center text-slate-600">
                      {entry.preScore} / 5
                    </td>
                    <td className="py-3.5 px-4 text-center font-bold text-orange-600">
                      {entry.postScore} / 10
                    </td>
                    <td className="py-3.5 px-4 text-center font-semibold text-emerald-600">
                      <span className="inline-flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-full text-xs">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                        +{entry.developmentPercent}%
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-orange-100 text-orange-800 border border-orange-200">
                        {entry.qualityLevel}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-center text-xs text-slate-400 hidden sm:table-cell">
                      {entry.timestamp}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={7} className="py-8 text-center text-slate-500 font-medium">
                  <User className="w-8 h-8 mx-auto mb-2 text-slate-300" />
                  ไม่พบรายชื่อที่ค้นหา "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
