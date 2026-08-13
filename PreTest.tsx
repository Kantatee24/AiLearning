import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import confetti from 'canvas-confetti';
import { PRE_TEST_QUESTIONS } from '../data/questions';
import { Timer, CheckCircle2, ArrowRight, HelpCircle, AlertCircle, Sparkles } from 'lucide-react';

interface PreTestProps {
  onComplete: (score: number, timeSeconds: number) => void;
}

export const PreTest: React.FC<PreTestProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [startTime] = useState<number>(Date.now());

  const currentQuestion = PRE_TEST_QUESTIONS[currentIndex];

  // 20-second timer per question
  useEffect(() => {
    if (isSubmitted) return;

    setTimeLeft(20);
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleNextQuestion(null); // Auto move on timeout
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentIndex, isSubmitted]);

  const handleNextQuestion = (chosenIndex: number | null) => {
    const finalChoice = chosenIndex !== null ? chosenIndex : selectedOption;
    const newAnswers = [...answers, finalChoice ?? -1];
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (currentIndex < PRE_TEST_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Calculate final pre-test score
      finishPreTest(newAnswers);
    }
  };

  const finishPreTest = (finalAnswers: number[]) => {
    setIsSubmitted(true);
    let calculatedScore = 0;
    finalAnswers.forEach((ans, idx) => {
      if (ans === PRE_TEST_QUESTIONS[idx].correctAnswer) {
        calculatedScore += 1;
      }
    });

    const elapsedSeconds = Math.round((Date.now() - startTime) / 1000);

    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    Swal.fire({
      icon: 'success',
      title: 'ทำแบบทดสอบก่อนเรียนสำเร็จ!',
      html: `
        <p class="text-base text-slate-700">คุณได้คะแนนก่อนเรียน: <strong class="text-orange-600 text-2xl font-bold">${calculatedScore} / 5</strong> คะแนน</p>
        <p class="text-sm text-slate-500 mt-2">ขณะนี้ระบบปลดล็อคเนื้อหาความรู้ แบบทดสอบหลังเรียน และมินิเกมเรียบร้อยแล้ว!</p>
      `,
      confirmButtonText: 'ไปศึกษาเนื้อหาความรู้ 📚',
      confirmButtonColor: '#f97316',
      customClass: {
        popup: 'rounded-3xl font-["Sarabun"]'
      }
    }).then(() => {
      onComplete(calculatedScore, elapsedSeconds);
    });
  };

  return (
    <div className="w-full max-w-3xl mx-auto py-6 px-4">
      {/* Top Banner Card */}
      <div className="glass-card-darker rounded-3xl p-6 border border-orange-200 shadow-lg mb-6 shimmer-card">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              ส่วนแบบทดสอบก่อนเรียน (Pre-Test)
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              ข้อที่ {currentIndex + 1} จาก {PRE_TEST_QUESTIONS.length} ข้อ
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              วัดความรู้พื้นฐานเรื่อง AI ในชีวิตประจำวันก่อนเริ่มเรียน
            </p>
          </div>

          {/* Question Timer */}
          <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-2xl border border-orange-200 shadow-sm shrink-0">
            <Timer className={`w-5 h-5 ${timeLeft <= 5 ? 'text-rose-500 animate-bounce' : 'text-orange-500'}`} />
            <span className="text-sm font-semibold text-slate-600">เวลาเหลือ:</span>
            <span className={`text-xl font-bold font-mono ${timeLeft <= 5 ? 'text-rose-600' : 'text-slate-800'}`}>
              {timeLeft}s
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-orange-100 h-2.5 rounded-full mt-4 overflow-hidden">
          <div
            className="bg-gradient-to-r from-orange-500 to-amber-500 h-full transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / PRE_TEST_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/80 shadow-xl mb-6">
        <div className="flex items-start gap-3 mb-6">
          <span className="w-9 h-9 rounded-2xl bg-orange-500 text-white font-bold flex items-center justify-center text-base shrink-0 shadow-md">
            {currentIndex + 1}
          </span>
          <h3 className="text-lg md:text-xl font-bold text-slate-800 leading-snug pt-1">
            {currentQuestion.question}
          </h3>
        </div>

        {/* Option choices */}
        <div className="space-y-3.5">
          {currentQuestion.options.map((optionText, optIdx) => {
            const isSelected = selectedOption === optIdx;

            return (
              <button
                key={optIdx}
                onClick={() => setSelectedOption(optIdx)}
                className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between text-base font-medium cursor-pointer ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50/90 text-orange-900 shadow-md ring-2 ring-orange-400'
                    : 'border-slate-200/80 bg-white/80 hover:bg-orange-50/50 text-slate-700 hover:border-orange-300'
                }`}
              >
                <div className="flex items-center gap-3 pr-2">
                  <span
                    className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                      isSelected
                        ? 'bg-orange-500 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </span>
                  <span>{optionText}</span>
                </div>

                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                    isSelected
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'border-slate-300'
                  }`}
                >
                  {isSelected && <CheckCircle2 className="w-4 h-4" />}
                </div>
              </button>
            );
          })}
        </div>

        {/* Action Button */}
        <div className="mt-8 flex justify-end">
          <button
            onClick={() => handleNextQuestion(selectedOption)}
            disabled={selectedOption === null}
            className="btn-soft bg-gradient-to-r from-orange-500 to-amber-500 text-white font-bold py-3.5 px-8 rounded-2xl flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed text-base shadow-lg"
          >
            {currentIndex === PRE_TEST_QUESTIONS.length - 1 ? 'ส่งแบบทดสอบก่อนเรียน 🏁' : 'ข้อถัดไป ➡️'}
          </button>
        </div>
      </div>
    </div>
  );
};
