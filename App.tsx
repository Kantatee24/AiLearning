/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { ActiveTab, Student, LeaderboardEntry } from './types';
import { INITIAL_LEADERBOARD } from './data/mockLeaderboard';
import { sendToAppsScript } from './utils/googleAppsScript';
import { FloatingCandies } from './components/FloatingCandies';
import { LoginScreen } from './components/LoginScreen';
import { Sidebar } from './components/Sidebar';
import { PreTest } from './components/PreTest';
import { LessonContent } from './components/LessonContent';
import { PostTest } from './components/PostTest';
import { InteractiveGame } from './components/InteractiveGame';
import { ScoresReport } from './components/ScoresReport';
import { GSCodeViewer } from './components/GSCodeViewer';
import { Footer } from './components/Footer';
import { Loader2, Sparkles, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [student, setStudent] = useState<Student | null>(null);
  const [activeTab, setActiveTab] = useState<ActiveTab>('pretest');
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(INITIAL_LEADERBOARD);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState('');
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  // Load saved student session & leaderboard from localStorage if available
  useEffect(() => {
    try {
      const savedLeaderboard = localStorage.getItem('ai_lesson_leaderboard');
      if (savedLeaderboard) {
        setLeaderboard(JSON.parse(savedLeaderboard));
      }

      const savedStudent = localStorage.getItem('ai_lesson_student');
      if (savedStudent) {
        const parsed = JSON.parse(savedStudent);
        setStudent(parsed);
        if (!parsed.completedPreTest) {
          setActiveTab('pretest');
        } else {
          setActiveTab('content');
        }
      }
    } catch (e) {
      console.warn('LocalStorage load error', e);
    }
  }, []);

  // Sync leaderboard changes to localStorage
  const saveLeaderboardLocal = (updatedList: LeaderboardEntry[]) => {
    setLeaderboard(updatedList);
    try {
      localStorage.setItem('ai_lesson_leaderboard', JSON.stringify(updatedList));
    } catch (e) {
      console.warn('LocalStorage save leaderboard error', e);
    }
  };

  // Login handler
  const handleLogin = async (studentName: string) => {
    const loginTimeStr = new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' });

    const newStudent: Student = {
      name: studentName,
      loginTime: loginTimeStr,
      preTestScore: null,
      preTestTotal: 5,
      postTestScore: null,
      postTestTotal: 10,
      completedPreTest: false,
      completedPostTest: false,
    };

    setStudent(newStudent);
    setActiveTab('pretest');
    try {
      localStorage.setItem('ai_lesson_student', JSON.stringify(newStudent));
    } catch (e) {
      console.warn('LocalStorage save student error', e);
    }

    // Auto sync login event to Google Apps Script
    setIsSyncing(true);
    setSyncStatusMsg('กำลังลงทะเบียนและบันทึกเวลาเข้าสู่ระบบไปยัง Google Sheet...');

    await sendToAppsScript({
      studentName: studentName,
      loginTime: loginTimeStr,
      action: 'เข้าสู่ระบบ (Login)'
    });

    setIsSyncing(false);
    setSyncStatusMsg('');
  };

  // Pre-test completion handler
  const handlePreTestComplete = async (score: number, timeSeconds: number) => {
    if (!student) return;

    const updatedStudent: Student = {
      ...student,
      preTestScore: score,
      completedPreTest: true,
      preTestTimeSeconds: timeSeconds
    };

    setStudent(updatedStudent);
    setActiveTab('content'); // Unlock and navigate to content
    try {
      localStorage.setItem('ai_lesson_student', JSON.stringify(updatedStudent));
    } catch (e) {
      console.warn('LocalStorage save error', e);
    }

    // Sync to Apps Script
    setIsSyncing(true);
    setSyncStatusMsg('กำลังบันทึกคะแนนก่อนเรียนไปยัง Google Sheet...');

    await sendToAppsScript({
      studentName: updatedStudent.name,
      preTestScore: score,
      loginTime: updatedStudent.loginTime,
      action: 'ทำแบบทดสอบก่อนเรียนเสร็จสิ้น'
    });

    setIsSyncing(false);
    setSyncStatusMsg('');
  };

  // Post-test completion handler
  const handlePostTestComplete = async (score: number, timeSeconds: number) => {
    if (!student) return;

    const prePercent = ((student.preTestScore ?? 0) / 5) * 100;
    const postPercent = (score / 10) * 100;
    const devDiff = Math.max(0, postPercent - prePercent);

    let quality = 'ควรปรับปรุง 💪';
    if (postPercent >= 80) quality = 'ยอดเยี่ยม 🏆';
    else if (postPercent >= 70) quality = 'ดีมาก 🌟';
    else if (postPercent >= 60) quality = 'ดี 👍';
    else if (postPercent >= 50) quality = 'ผ่านเกณฑ์ 👌';

    const updatedStudent: Student = {
      ...student,
      postTestScore: score,
      completedPostTest: true,
      postTestTimeSeconds: timeSeconds
    };

    setStudent(updatedStudent);
    setActiveTab('scores');
    try {
      localStorage.setItem('ai_lesson_student', JSON.stringify(updatedStudent));
    } catch (e) {
      console.warn('LocalStorage save error', e);
    }

    // Create / Update Leaderboard entry
    const nowStr = new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' });
    const newEntry: LeaderboardEntry = {
      id: Date.now().toString(),
      name: updatedStudent.name,
      preScore: updatedStudent.preTestScore ?? 0,
      postScore: score,
      developmentPercent: Math.round(devDiff),
      qualityLevel: quality,
      timestamp: nowStr
    };

    const updatedLeaderboard = [newEntry, ...leaderboard.filter(e => e.name !== updatedStudent.name)];
    saveLeaderboardLocal(updatedLeaderboard);

    // Sync to Apps Script
    setIsSyncing(true);
    setSyncStatusMsg('กำลังบันทึกผลคะแนนและพัฒนาการลง Google Sheet...');

    await sendToAppsScript({
      studentName: updatedStudent.name,
      preTestScore: updatedStudent.preTestScore,
      postTestScore: score,
      developmentPercent: Math.round(devDiff),
      qualityLevel: quality,
      loginTime: updatedStudent.loginTime,
      action: 'ทำแบบทดสอบหลังเรียนเสร็จสิ้น'
    });

    setIsSyncing(false);
    setSyncStatusMsg('');
  };

  // Manual sync button
  const handleManualSync = async () => {
    if (!student) return;

    setIsSyncing(true);
    setSyncStatusMsg('กำลังส่งข้อมูลอัปเดตไปยัง Google Sheet...');

    const prePercent = ((student.preTestScore ?? 0) / 5) * 100;
    const postPercent = ((student.postTestScore ?? 0) / 10) * 100;
    const devDiff = Math.max(0, postPercent - prePercent);

    let quality = 'ควรปรับปรุง 💪';
    if (postPercent >= 80) quality = 'ยอดเยี่ยม 🏆';
    else if (postPercent >= 70) quality = 'ดีมาก 🌟';
    else if (postPercent >= 60) quality = 'ดี 👍';
    else if (postPercent >= 50) quality = 'ผ่านเกณฑ์ 👌';

    const res = await sendToAppsScript({
      studentName: student.name,
      preTestScore: student.preTestScore,
      postTestScore: student.postTestScore,
      developmentPercent: student.completedPostTest ? Math.round(devDiff) : null,
      qualityLevel: student.completedPostTest ? quality : 'ทำแบบทดสอบไม่ครบ',
      loginTime: student.loginTime,
      action: 'กดบันทึกข้อมูลด้วยตนเอง'
    });

    setIsSyncing(false);
    setSyncStatusMsg('');

    Swal.fire({
      icon: 'success',
      title: 'บันทึกข้อมูลสำเร็จ!',
      text: res.message,
      confirmButtonColor: '#f97316',
      customClass: {
        popup: 'rounded-3xl font-["Sarabun"]'
      }
    });
  };

  // Logout handler
  const handleLogout = () => {
    Swal.fire({
      title: 'ยืนยันการออกจากระบบ?',
      text: 'คุณต้องการออกจากระบบบทเรียนออนไลน์ใช่หรือไม่?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#f97316',
      cancelButtonColor: '#64748b',
      confirmButtonText: 'ออกจากระบบ',
      cancelButtonText: 'ยกเลิก',
      customClass: {
        popup: 'rounded-3xl font-["Sarabun"]'
      }
    }).then(async (result) => {
      if (result.isConfirmed) {
        const logoutTimeStr = new Date().toLocaleString('th-TH', { timeZone: 'Asia/Bangkok' });

        if (student) {
          setIsSyncing(true);
          setSyncStatusMsg('กำลังบันทึกเวลาออกจากระบบลง Google Sheet...');

          await sendToAppsScript({
            studentName: student.name,
            preTestScore: student.preTestScore,
            postTestScore: student.postTestScore,
            loginTime: student.loginTime,
            logoutTime: logoutTimeStr,
            action: 'ออกจากระบบ (Logout)'
          });

          setIsSyncing(false);
          setSyncStatusMsg('');
        }

        setStudent(null);
        localStorage.removeItem('ai_lesson_student');

        Swal.fire({
          icon: 'success',
          title: 'ออกจากระบบเรียบร้อยแล้ว',
          timer: 1500,
          showConfirmButton: false,
          customClass: {
            popup: 'rounded-3xl font-["Sarabun"]'
          }
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-amber-50 text-slate-800 flex flex-col relative font-['Sarabun',sans-serif]">
      {/* Floating candies background graphics */}
      <FloatingCandies />

      {/* Syncing Loading Overlay */}
      {isSyncing && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-md z-[100] flex flex-col items-center justify-center p-4">
          <div className="bg-white p-6 rounded-3xl shadow-2xl border border-orange-200 flex flex-col items-center gap-4 text-center max-w-sm">
            <div className="w-12 h-12 rounded-full border-4 border-orange-500 border-t-transparent animate-spin flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-orange-500 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-slate-800 text-lg">กำลังประมวลผลระบบ</h3>
              <p className="text-xs text-slate-500 mt-1">{syncStatusMsg}</p>
            </div>
          </div>
        </div>
      )}

      {/* Render Login Screen if not logged in */}
      {!student ? (
        <div className="flex-1 flex flex-col">
          <main className="flex-1">
            <LoginScreen
              onLogin={handleLogin}
              leaderboardEntries={leaderboard}
              isSyncing={isSyncing}
            />
          </main>
          <Footer />
        </div>
      ) : (
        /* Main Layout with Left Sidebar */
        <div className="flex-1 flex flex-col lg:flex-row relative z-10 pt-16 lg:pt-0">
          <Sidebar
            student={student}
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onLogout={handleLogout}
            isOpenMobile={isOpenMobile}
            setIsOpenMobile={setIsOpenMobile}
          />

          <div className="flex-1 flex flex-col min-w-0">
            <main className="flex-1 p-3 sm:p-6 md:p-8">
              {activeTab === 'pretest' && (
                <PreTest onComplete={handlePreTestComplete} />
              )}

              {activeTab === 'content' && <LessonContent />}

              {activeTab === 'posttest' && (
                <PostTest
                  preTestScore={student.preTestScore ?? 0}
                  onComplete={handlePostTestComplete}
                />
              )}

              {activeTab === 'game' && <InteractiveGame />}

              {activeTab === 'scores' && (
                <ScoresReport
                  student={student}
                  onSyncManual={handleManualSync}
                  isSyncing={isSyncing}
                />
              )}

              {activeTab === 'gscode' && <GSCodeViewer />}
            </main>

            <Footer />
          </div>
        </div>
      )}
    </div>
  );
}
