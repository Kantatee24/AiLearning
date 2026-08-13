import React from 'react';
import { Student } from '../types';
import { BarChart3, TrendingUp, Award, Sparkles, CheckCircle, RefreshCw, Send } from 'lucide-react';

interface ScoresReportProps {
  student: Student;
  onSyncManual: () => void;
  isSyncing: boolean;
}

export const ScoresReport: React.FC<ScoresReportProps> = ({
  student,
  onSyncManual,
  isSyncing,
}) => {
  const preScore = student.preTestScore ?? 0;
  const postScore = student.postTestScore ?? 0;

  const prePercent = (preScore / 5) * 100;
  const postPercent = (postScore / 10) * 100;
  const devDiff = postPercent - prePercent;

  let qualityLevel = 'ยังไม่ได้ทำแบบทดสอบหลังเรียน';
  let qualityBadgeClass = 'bg-slate-100 text-slate-700';

  if (student.completedPostTest) {
    if (postPercent >= 80) {
      qualityLevel = 'ระดับคุณภาพ: ยอดเยี่ยม 🏆✨';
      qualityBadgeClass = 'bg-amber-100 text-amber-900 border-amber-300';
    } else if (postPercent >= 70) {
      qualityLevel = 'ระดับคุณภาพ: ดีมาก 🌟';
      qualityBadgeClass = 'bg-emerald-100 text-emerald-900 border-emerald-300';
    } else if (postPercent >= 60) {
      qualityLevel = 'ระดับคุณภาพ: ดี 👍';
      qualityBadgeClass = 'bg-orange-100 text-orange-900 border-orange-300';
    } else if (postPercent >= 50) {
      qualityLevel = 'ระดับคุณภาพ: ผ่านเกณฑ์ 👌';
      qualityBadgeClass = 'bg-sky-100 text-sky-900 border-sky-300';
    } else {
      qualityLevel = 'ระดับคุณภาพ: ควรปรับปรุง 💪';
      qualityBadgeClass = 'bg-rose-100 text-rose-900 border-rose-300';
    }
  }

  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-4 space-y-8">
      {/* Header Banner */}
      <div className="glass-card-darker rounded-3xl p-6 md:p-8 border border-orange-200 shadow-xl text-center shimmer-card">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-800 font-semibold text-xs mb-3">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          ส่วนตรวจสอบคะแนนและการพัฒนา (Scores & Development)
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
          สรุปพัฒนาการการเรียนรู้ของคุณ {student.name}
        </h2>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          เปรียบเทียบผลคะแนนก่อนเรียนและหลังเรียน เพื่อประเมินระดับพัฒนาการความรู้เรื่อง AI ในชีวิตประจำวัน
        </p>

        {student.completedPostTest && (
          <div className="mt-4">
            <span className={`inline-block px-5 py-2 rounded-2xl text-base font-bold border shadow-sm ${qualityBadgeClass}`}>
              {qualityLevel}
            </span>
          </div>
        )}
      </div>

      {/* Comparison Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Pre-Test Score Card */}
        <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-lg text-center card-hover">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-600 font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
            📝
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            คะแนนก่อนเรียน (Pre-Test)
          </p>
          <div className="text-4xl font-extrabold text-slate-800 mb-2">
            {student.completedPreTest ? `${preScore} / 5` : 'ยังไม่ได้ทำ'}
          </div>
          <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-amber-500 h-full transition-all duration-500"
              style={{ width: `${prePercent}%` }}
            />
          </div>
          <p className="text-xs text-slate-500 mt-2 font-medium">คิดเป็น {prePercent.toFixed(0)}%</p>
        </div>

        {/* Post-Test Score Card */}
        <div className="glass-card-darker rounded-3xl p-6 border border-orange-300 shadow-xl text-center shimmer-card card-hover">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-bold flex items-center justify-center mx-auto mb-3 shadow-md">
            🏆
          </div>
          <p className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-1">
            คะแนนหลังเรียน (Post-Test)
          </p>
          <div className="text-4xl font-extrabold text-orange-600 mb-2">
            {student.completedPostTest ? `${postScore} / 10` : 'ยังไม่ได้ทำ'}
          </div>
          <div className="w-full bg-orange-100 h-2 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-500"
              style={{ width: `${postPercent}%` }}
            />
          </div>
          <p className="text-xs text-orange-700 font-semibold mt-2">คิดเป็น {postPercent.toFixed(0)}%</p>
        </div>

        {/* Development Percentage Card */}
        <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-lg text-center card-hover">
          <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-600 font-bold flex items-center justify-center mx-auto mb-3 shadow-sm">
            <TrendingUp className="w-6 h-6" />
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
            การพัฒนาความรู้ (Development)
          </p>
          <div className="text-4xl font-extrabold text-emerald-600 mb-2">
            {student.completedPostTest
              ? `${devDiff >= 0 ? '+' : ''}${devDiff.toFixed(0)}%`
              : '-'}
          </div>
          <p className="text-xs text-slate-500 font-medium mt-3">
            {student.completedPostTest
              ? devDiff > 0
                ? 'ความรู้เพิ่มขึ้นอย่างเห็นได้ชัด 👍'
                : 'ระดับคะแนนคงที่ ทบทวนเนื้อหาเพิ่มเติมได้'
              : 'รอทำแบบทดสอบหลังเรียน'}
          </p>
        </div>
      </div>

      {/* Manual Sync to Google Sheet Button */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-bold text-slate-800 text-base flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-emerald-500" />
            สถานะการบันทึกข้อมูลลง Google Sheet
          </h4>
          <p className="text-xs text-slate-500 mt-1">
            บันทึกข้อมูลลงชีตอัตโนมัติ ID: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700">1AvVKg5YdaNXCVVW7lROul6tYXcq0cbJ2J12qBvzLcOw</code>
          </p>
        </div>

        <button
          onClick={onSyncManual}
          disabled={isSyncing}
          className="btn-soft bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-3 px-6 rounded-2xl flex items-center gap-2 cursor-pointer disabled:opacity-50 text-sm shrink-0 shadow-md"
        >
          {isSyncing ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" /> กำลังบันทึก...
            </>
          ) : (
            <>
              <Send className="w-4 h-4" /> กดส่งข้อมูลลง Google Sheet อีกครั้ง
            </>
          )}
        </button>
      </div>
    </div>
  );
};
