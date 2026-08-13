import React, { useState } from 'react';
import { GOOGLE_APPS_SCRIPT_CODE } from '../data/gsCode';
import { Code2, Copy, Check, ExternalLink, Database, Layers } from 'lucide-react';
import Swal from 'sweetalert2';

export const GSCodeViewer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(GOOGLE_APPS_SCRIPT_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'คัดลอกโค้ด Google Apps Script แล้ว!',
      showConfirmButton: false,
      timer: 1800,
      customClass: {
        popup: 'font-["Sarabun"] rounded-2xl'
      }
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-4 space-y-6">
      {/* Header Banner */}
      <div className="glass-card-darker rounded-3xl p-6 md:p-8 border border-orange-200 shadow-xl shimmer-card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-bold mb-2">
              <Code2 className="w-3.5 h-3.5 text-sky-600" />
              ส่วนแสดงโค้ด Google Apps Script (Backend)
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              โครงสร้าง Google Sheet & สคริปต์อัตโนมัติ
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              ใช้ร่วมกับ Sheet ID: <code className="bg-white/80 px-2 py-0.5 rounded text-orange-600 font-bold">1AvVKg5YdaNXCVVW7lROul6tYXcq0cbJ2J12qBvzLcOw</code>
            </p>
          </div>

          <button
            onClick={copyCode}
            className="btn-soft bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-3 px-6 rounded-2xl flex items-center gap-2 cursor-pointer shadow-md text-sm shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" /> คัดลอกเรียบร้อยแล้ว
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" /> คัดลอกโค้ด GS
              </>
            )}
          </button>
        </div>
      </div>

      {/* Sheet Columns Info Card */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-lg">
        <h3 className="text-lg font-bold text-slate-800 mb-3 flex items-center gap-2">
          <Database className="w-5 h-5 text-orange-500" />
          โครงสร้างหัวข้อคอลัมน์ใน Google Sheet (Headers)
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 text-xs font-medium">
          <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-200">A: วันเวลาบันทึก</div>
          <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-200">B: ชื่อ-นามสกุล</div>
          <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-200">C: ระดับชั้น (ปวช.1)</div>
          <div className="bg-orange-50 p-2.5 rounded-xl border border-orange-200">D: วิชา (AI)</div>
          <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200">E: คะแนนก่อนเรียน</div>
          <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200">F: คะแนนหลังเรียน</div>
          <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200">G: พัฒนาการ (%)</div>
          <div className="bg-amber-50 p-2.5 rounded-xl border border-amber-200">H: ระดับคุณภาพ</div>
          <div className="bg-purple-50 p-2.5 rounded-xl border border-purple-200">I: เวลาเข้าสู่ระบบ</div>
          <div className="bg-purple-50 p-2.5 rounded-xl border border-purple-200">J: เวลาออกจากระบบ</div>
          <div className="bg-purple-50 p-2.5 rounded-xl border border-purple-200 col-span-2">K: เหตุการณ์บันทึก</div>
        </div>
      </div>

      {/* Code Block Container */}
      <div className="glass-card rounded-3xl p-6 border border-white/80 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-200/60 text-xs text-slate-500">
          <span>Code File: Code.gs</span>
          <span>Google Apps Script</span>
        </div>

        <pre className="bg-slate-900 text-slate-100 p-5 rounded-2xl overflow-x-auto text-xs font-mono leading-relaxed max-h-[500px]">
          <code>{GOOGLE_APPS_SCRIPT_CODE}</code>
        </pre>
      </div>
    </div>
  );
};
