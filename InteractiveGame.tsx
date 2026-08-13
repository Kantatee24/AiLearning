import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import Swal from 'sweetalert2';
import { Gamepad2, Sparkles, CheckCircle2, RefreshCw, Trophy, HelpCircle } from 'lucide-react';

interface MatchItem {
  id: string;
  task: string;
  aiTool: string;
  emoji: string;
  description: string;
}

const GAME_PAIRS: MatchItem[] = [
  {
    id: 'm1',
    task: 'ปลดล็อกโทรศัพท์มือถือด้วยใบหน้า',
    aiTool: 'Face Recognition AI (สแกนใบหน้า)',
    emoji: '📲',
    description: 'ใช้ประมวลผลโครงสร้างใบหน้าเพื่อยืนยันตัวตนความปลอดภัย'
  },
  {
    id: 'm2',
    task: 'แนะนำวิดีโอบน YouTube / TikTok',
    aiTool: 'Recommendation System (ระบบแนะนำ)',
    emoji: '🎬',
    description: 'วิเคราะห์ประวัติการรับชมและเลือกเนื้อหาตรงใจผู้ฟัง'
  },
  {
    id: 'm3',
    task: 'สั่งงานเปิดเพลงหรือตั้งปลุกด้วยเสียงพูด',
    aiTool: 'Voice Assistant (Siri / Google Assistant)',
    emoji: '🎙️',
    description: 'แปลงเสียงพูดเป็นข้อความและทำตามคำสั่งทันที'
  },
  {
    id: 'm4',
    task: 'ถ่ายภาพวิว ภาพคน ภาพอาหารให้สีสวยงาม',
    aiTool: 'AI Camera Smart Scene Detection',
    emoji: '📸',
    description: 'จำแนกวัตถุตรงหน้าและปรับแต่งโทนสีภาพให้อัตโนมัติ'
  },
  {
    id: 'm5',
    task: 'คำนวณเส้นทางหนีรถติดแบบ Real-time',
    aiTool: 'Google Maps Traffic AI',
    emoji: '🗺️',
    description: 'วิเคราะห์ความแน่นหนาของการจราจรเพื่อเลือกทางที่ดีที่สุด'
  },
  {
    id: 'm6',
    task: 'ช่วยเขียนเรียงความ สรุปบทเรียน และตอบคำถาม',
    aiTool: 'Generative AI (ChatGPT / Gemini)',
    emoji: '🤖',
    description: 'สร้างสรรค์ข้อความใหม่เพื่อเป็นผู้ช่วยค้นคว้าข้อมูล'
  }
];

export const InteractiveGame: React.FC = () => {
  const [selectedTask, setSelectedTask] = useState<MatchItem | null>(null);
  const [selectedTool, setSelectedTool] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongFlash, setWrongFlash] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  // Shuffle tools list for game challenge
  const [shuffledTools] = useState<string[]>(() =>
    [...GAME_PAIRS].map((item) => item.aiTool).sort(() => Math.random() - 0.5)
  );

  const handleTaskClick = (item: MatchItem) => {
    if (matchedIds.includes(item.id)) return;
    setSelectedTask(item);

    if (selectedTool) {
      checkMatch(item, selectedTool);
    }
  };

  const handleToolClick = (toolName: string) => {
    if (matchedIds.some((id) => GAME_PAIRS.find((g) => g.id === id)?.aiTool === toolName)) return;
    setSelectedTool(toolName);

    if (selectedTask) {
      checkMatch(selectedTask, toolName);
    }
  };

  const checkMatch = (taskItem: MatchItem, toolName: string) => {
    if (taskItem.aiTool === toolName) {
      // Correct Match!
      const newMatched = [...matchedIds, taskItem.id];
      setMatchedIds(newMatched);
      setScore((prev) => prev + 10);
      setSelectedTask(null);
      setSelectedTool(null);

      if (newMatched.length === GAME_PAIRS.length) {
        // Game complete!
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 }
        });

        Swal.fire({
          icon: 'success',
          title: 'ยินดีด้วย! คุณจับคู่ครบถูกต้องทั้งหมด 🎉',
          text: 'คุณมีความเข้าใจในเครื่องมือ AI และการประยุกต์ใช้ในชีวิตประจำวันเป็นอย่างดี!',
          confirmButtonText: 'เล่นใหม่อีกครั้ง 🔄',
          confirmButtonColor: '#f97316',
          customClass: {
            popup: 'rounded-3xl font-["Sarabun"]'
          }
        }).then(() => {
          resetGame();
        });
      }
    } else {
      // Wrong Match
      setWrongFlash(taskItem.id);
      setTimeout(() => setWrongFlash(null), 800);
      setSelectedTask(null);
      setSelectedTool(null);
    }
  };

  const resetGame = () => {
    setMatchedIds([]);
    setSelectedTask(null);
    setSelectedTool(null);
    setScore(0);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-6 px-4">
      {/* Header Banner */}
      <div className="glass-card-darker rounded-3xl p-6 md:p-8 border border-orange-200 shadow-xl mb-8 text-center shimmer-card">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-100 text-purple-800 font-semibold text-xs mb-3">
          <Gamepad2 className="w-4 h-4 text-purple-600" />
          มินิเกมโต้ตอบ (Interactive Matching Game)
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
          เกมจับคู่ "AI กับงานในชีวิตประจำวัน"
        </h2>
        <p className="text-slate-600 text-sm max-w-xl mx-auto">
          คลิกเลือก <strong className="text-orange-600">"โจทย์งานในชีวิตประจำวัน"</strong> ฝั่งซ้าย จากนั้นคลิกเลือก <strong className="text-purple-600">"เครื่องมือ AI ที่ถูกต้อง"</strong> ฝั่งขวา เพื่อจับคู่
        </p>

        {/* Score & Reset bar */}
        <div className="flex items-center justify-center gap-6 mt-6">
          <div className="bg-white px-5 py-2 rounded-2xl border border-orange-200 shadow-sm flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-semibold text-slate-600">คะแนนเกม:</span>
            <span className="text-xl font-bold text-orange-600">{score}</span>
          </div>

          <button
            onClick={resetGame}
            className="btn-soft bg-white hover:bg-orange-50 text-slate-700 font-bold py-2 px-4 rounded-2xl border border-orange-200 text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4 text-orange-500" /> เริ่มเล่นใหม่
          </button>
        </div>
      </div>

      {/* Matching Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Left Column: Tasks */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2 px-2">
            <span>📌</span> โจทย์งานในชีวิตประจำวัน
          </h3>

          {GAME_PAIRS.map((item) => {
            const isMatched = matchedIds.includes(item.id);
            const isSelected = selectedTask?.id === item.id;
            const isWrong = wrongFlash === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleTaskClick(item)}
                disabled={isMatched}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between text-sm md:text-base font-semibold cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                    : isWrong
                    ? 'bg-rose-100 border-rose-400 text-rose-900 animate-shake'
                    : isSelected
                    ? 'bg-orange-500 text-white border-orange-600 shadow-lg ring-2 ring-orange-300 scale-[1.02]'
                    : 'bg-white/90 border-orange-100 hover:border-orange-300 hover:bg-orange-50/50 text-slate-800 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl shrink-0">{item.emoji}</span>
                  <div>
                    <p>{item.task}</p>
                    <p className={`text-xs mt-0.5 ${isSelected ? 'text-orange-100' : 'text-slate-500'}`}>
                      {item.description}
                    </p>
                  </div>
                </div>

                {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>

        {/* Right Column: AI Tools */}
        <div className="space-y-3">
          <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2 px-2">
            <span>🤖</span> เครื่องมือ/ระบบ AI ที่สอดคล้อง
          </h3>

          {shuffledTools.map((toolName, tIdx) => {
            const isMatched = matchedIds.some(
              (id) => GAME_PAIRS.find((g) => g.id === id)?.aiTool === toolName
            );
            const isSelected = selectedTool === toolName;

            return (
              <button
                key={tIdx}
                onClick={() => handleToolClick(toolName)}
                disabled={isMatched}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between text-sm md:text-base font-semibold cursor-pointer ${
                  isMatched
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800 opacity-80 cursor-default'
                    : isSelected
                    ? 'bg-purple-600 text-white border-purple-700 shadow-lg ring-2 ring-purple-300 scale-[1.02]'
                    : 'bg-white/90 border-purple-100 hover:border-purple-300 hover:bg-purple-50/50 text-slate-800 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center font-bold text-xs ${
                    isSelected ? 'bg-white/20 text-white' : 'bg-purple-100 text-purple-700'
                  }`}>
                    AI
                  </div>
                  <span>{toolName}</span>
                </div>

                {isMatched && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
