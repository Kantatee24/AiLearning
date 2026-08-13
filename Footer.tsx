import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-6 mt-12 border-t border-orange-200/60 text-center text-xs sm:text-sm text-slate-600 font-medium relative z-10">
      <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© 2026 Copyright | พัฒนาโดย Kantatee</p>
        <p className="text-slate-500 text-xs">
          บทเรียนออนไลน์ วิชา AI (ปวช.1) เรื่อง AI ในชีวิตประจำวัน
        </p>
      </div>
    </footer>
  );
};
