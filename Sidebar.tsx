import React from 'react';
import { ActiveTab, Student } from '../types';
import {
  BookOpen,
  FileText,
  Award,
  Gamepad2,
  BarChart3,
  LogOut,
  Lock,
  CheckCircle,
  GraduationCap,
  Bot,
  Code2,
  Menu,
  X
} from 'lucide-react';

interface SidebarProps {
  student: Student;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onLogout: () => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  student,
  activeTab,
  onSelectTab,
  onLogout,
  isOpenMobile,
  setIsOpenMobile,
}) => {
  const isLocked = !student.completedPreTest;

  const menuItems = [
    {
      id: 'pretest' as ActiveTab,
      label: '1. แบบทดสอบก่อนเรียน (5 ข้อ)',
      icon: FileText,
      badge: student.completedPreTest ? 'ทำแล้ว' : 'จำเป็น',
      completed: student.completedPreTest,
      locked: false,
      color: 'text-amber-500'
    },
    {
      id: 'content' as ActiveTab,
      label: '2. เนื้อหาความรู้ (แท็ป 1 & 2)',
      icon: BookOpen,
      badge: isLocked ? 'ล็อค' : 'พร้อมเรียน',
      completed: false,
      locked: isLocked,
      color: 'text-orange-500'
    },
    {
      id: 'posttest' as ActiveTab,
      label: '3. แบบทดสอบหลังเรียน (10 ข้อ)',
      icon: Award,
      badge: student.completedPostTest ? 'ทำแล้ว' : isLocked ? 'ล็อค' : 'พร้อมทำ',
      completed: student.completedPostTest,
      locked: isLocked,
      color: 'text-rose-500'
    },
    {
      id: 'game' as ActiveTab,
      label: '4. เกมโต้ตอบ AI',
      icon: Gamepad2,
      badge: isLocked ? 'ล็อค' : 'มินิเกม',
      completed: false,
      locked: isLocked,
      color: 'text-purple-500'
    },
    {
      id: 'scores' as ActiveTab,
      label: '5. ตรวจสอบคะแนนและการพัฒนา',
      icon: BarChart3,
      badge: isLocked ? 'ล็อค' : 'ผลการเรียน',
      completed: false,
      locked: isLocked,
      color: 'text-emerald-500'
    },
    {
      id: 'gscode' as ActiveTab,
      label: '6. โค้ด Google Apps Script',
      icon: Code2,
      badge: 'GS Code',
      completed: false,
      locked: false,
      color: 'text-sky-500'
    }
  ];

  return (
    <>
      {/* Mobile top navigation header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-md border-b border-orange-200 z-40 px-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-orange-500 text-white flex items-center justify-center font-bold">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-slate-800 text-sm leading-tight">AI ในชีวิตประจำวัน</h1>
            <p className="text-[11px] text-slate-500">วิชา AI • ปวช1</p>
          </div>
        </div>

        <button
          onClick={() => setIsOpenMobile(!isOpenMobile)}
          className="p-2 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 focus:outline-none"
        >
          {isOpenMobile ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Container (Desktop Persistent + Mobile Drawer) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 h-screen w-80 bg-white/80 backdrop-blur-xl border-r border-orange-200/80 shadow-xl z-50 flex flex-col justify-between transition-transform duration-300 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="p-5 overflow-y-auto flex-1">
          {/* Header 2.1 Top metadata inside sidebar */}
          <div className="glass-card-darker p-4 rounded-2xl border border-orange-300/60 mb-6 text-center shadow-sm">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-600 bg-orange-100 px-2.5 py-1 rounded-full mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              บทเรียนออนไลน์
            </div>
            <h2 className="text-lg font-bold text-slate-800 leading-snug">
              AI ในชีวิตประจำวัน
            </h2>
            <div className="flex items-center justify-center gap-2 mt-2 text-xs font-semibold text-slate-600">
              <span className="bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md">
                ระดับชั้น: ปวช1
              </span>
              <span className="bg-orange-100 text-orange-800 px-2 py-0.5 rounded-md">
                วิชา: AI
              </span>
            </div>
          </div>

          {/* Student Profile Info */}
          <div className="bg-orange-50/80 rounded-2xl p-3.5 border border-orange-200/60 mb-6 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-orange-500 to-amber-400 text-white font-bold flex items-center justify-center shadow-md shrink-0 text-sm">
              {student.name.charAt(0)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-slate-500">ผู้เรียนปัจจุบัน:</p>
              <p className="font-bold text-slate-800 text-sm truncate">{student.name}</p>
            </div>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-2">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider px-2 mb-2">
              เมนูนำทางบทเรียน
            </p>

            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => {
                    if (!item.locked) {
                      onSelectTab(item.id);
                      setIsOpenMobile(false);
                    }
                  }}
                  disabled={item.locked}
                  className={`w-full text-left p-3 rounded-2xl flex items-center justify-between transition-all duration-200 font-medium text-sm group ${
                    isActive
                      ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-300'
                      : item.locked
                      ? 'bg-slate-100/70 text-slate-400 cursor-not-allowed opacity-75'
                      : 'hover:bg-orange-100/70 text-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <Icon
                      className={`w-5 h-5 shrink-0 ${
                        isActive ? 'text-white' : item.color
                      }`}
                    />
                    <span className="truncate">{item.label}</span>
                  </div>

                  <div>
                    {item.locked ? (
                      <Lock className="w-4 h-4 text-slate-400" />
                    ) : item.completed ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-orange-100 text-orange-700'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Logout Section 2.7 */}
        <div className="p-4 border-t border-orange-200/80 bg-white/40">
          <button
            onClick={onLogout}
            className="w-full btn-soft bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold py-3 px-4 rounded-2xl flex items-center justify-center gap-2 cursor-pointer text-sm"
          >
            <LogOut className="w-4 h-4" />
            ออกจากระบบ
          </button>
        </div>
      </aside>

      {/* Backdrop for mobile drawer */}
      {isOpenMobile && (
        <div
          onClick={() => setIsOpenMobile(false)}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}
    </>
  );
};
