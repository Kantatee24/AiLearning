import React, { useState } from 'react';
import Swal from 'sweetalert2';
import { Leaderboard } from './Leaderboard';
import { LeaderboardEntry } from '../types';
import { Sparkles, Bot, GraduationCap, BookOpen, ArrowRight, CheckCircle2 } from 'lucide-react';

interface LoginScreenProps {
  onLogin: (studentName: string) => void;
  leaderboardEntries: LeaderboardEntry[];
  isSyncing: boolean;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onLogin,
  leaderboardEntries,
  isSyncing,
}) => {
  const [nameInput, setNameInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      Swal.fire({
        icon: 'warning',
        title: 'กรุณากรอกชื่อ-นามสกุล',
        text: 'กรุณาระบุชื่อ-นามสกุลจริงของผู้เรียนเพื่อเข้าสู่ระบบบทเรียนออนไลน์',
        confirmButtonColor: '#f97316',
        customClass: {
          popup: 'rounded-3xl font-["Sarabun"]'
        }
      });
      return;
    }

    if (trimmed.length < 3) {
      Swal.fire({
        icon: 'info',
        title: 'ชื่อ-นามสกุล สั้นเกินไป',
        text: 'กรุณากรอกชื่อและนามสกุลให้ครบถ้วน',
        confirmButtonColor: '#f97316',
        customClass: {
          popup: 'rounded-3xl font-["Sarabun"]'
        }
      });
      return;
    }

    Swal.fire({
      icon: 'success',
      title: `ยินดีต้อนรับคุณ ${trimmed}!`,
      text: 'เข้าสู่บทเรียนออนไลน์ วิชา AI เรื่อง AI ในชีวิตประจำวัน',
      timer: 1800,
      showConfirmButton: false,
      customClass: {
        popup: 'rounded-3xl font-["Sarabun"]'
      }
    });

    onLogin(trimmed);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 relative z-10 flex flex-col items-center">
      {/* Top Header Card 1.1 */}
      <div className="w-full glass-card-darker rounded-3xl p-6 md:p-10 shadow-2xl border border-orange-200/90 text-center shimmer-card mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-400/30 text-orange-600 font-semibold text-sm mb-4 animate-bounce">
          <Sparkles className="w-4 h-4 text-orange-500" />
          บทเรียนออนไลน์ (Online Learning Lesson)
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight leading-tight mb-4">
          AI ในชีวิตประจำวัน
        </h1>

        <div className="flex flex-wrap items-center justify-center gap-3 text-sm md:text-base font-medium">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-amber-100 text-amber-900 border border-amber-200">
            <GraduationCap className="w-4 h-4 text-amber-600" />
            ระดับชั้น: <strong className="text-orange-600 font-bold">ปวช1</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-2xl bg-orange-100 text-orange-900 border border-orange-200">
            <BookOpen className="w-4 h-4 text-orange-600" />
            ชื่อวิชา: <strong className="text-orange-600 font-bold">AI (ปัญญาประดิษฐ์)</strong>
          </span>
        </div>
      </div>

      {/* Login Card 1.2 */}
      <div className="w-full max-w-lg glass-card rounded-3xl p-8 md:p-10 shadow-xl border border-white/80 card-hover mb-12">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-3xl bg-gradient-to-tr from-orange-500 to-amber-400 flex items-center justify-center text-white mx-auto shadow-lg shadow-orange-300 mb-3">
            <Bot className="w-9 h-9" />
          </div>
          <h2 className="text-2xl font-bold text-slate-800">เข้าสู่ระบบผู้เรียน</h2>
          <p className="text-slate-500 text-sm mt-1">
            กรอกชื่อ-นามสกุลเพื่อเริ่มทำแบบทดสอบและศึกษาเนื้อหา
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              ชื่อ - นามสกุล <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="ตัวอย่าง: นายกิตติพงษ์ ใจดี"
              className="w-full px-4 py-3.5 rounded-2xl border border-orange-200 bg-white/90 text-slate-800 text-base placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all shadow-inner"
            />
          </div>

          <button
            type="submit"
            disabled={isSyncing}
            className="w-full btn-soft bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-4 px-6 text-lg flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSyncing ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                กำลังลงทะเบียน...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                เริ่มเรียนออนไลน์ <ArrowRight className="w-5 h-5" />
              </span>
            )}
          </button>
        </form>

        <div className="mt-6 pt-5 border-t border-slate-200/60 text-xs text-slate-500 flex items-center justify-center gap-4">
          <span className="flex items-center gap-1 text-emerald-600 font-medium">
            <CheckCircle2 className="w-3.5 h-3.5" /> บันทึกข้อมูลไปยัง Google Sheet
          </span>
          <span>•</span>
          <span>วิชา AI (ปวช.1)</span>
        </div>
      </div>

      {/* Leaderboard section at the bottom of the home/login page */}
      <Leaderboard entries={leaderboardEntries} />
    </div>
  );
};
