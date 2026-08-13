import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import confetti from 'canvas-confetti';
import { POST_TEST_QUESTIONS } from '../data/questions';
import { Timer, CheckCircle2, Award, Sparkles, AlertCircle } from 'lucide-react';

interface PostTestProps {
  preTestScore: number;
  onComplete: (score: number, timeSeconds: number) => void;
}

export const PostTest: React.FC<PostTestProps> = ({ preTestScore, onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(20);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [startTime] = useState<number>(Date.now());

  const currentQuestion = POST_TEST_QUESTIONS[currentIndex];

  // Timer per question (20 seconds)
  useEffect(() => {
    if (isSubmitted) return;

    setTimeLeft(20);
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleNextQuestion(null);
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

    if (currentIndex < POST_TEST_QUESTIONS.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      finishPostTest(newAnswers);
    }
  };

  const finishPostTest = (finalAnswers: number[]) => {
    setIsSubmitted(true);
    let calculatedScore = 0;
    finalAnswers.forEach((ans, idx) => {
      if (ans === POST_TEST_QUESTIONS[idx].correctAnswer) {
        calculatedScore += 1;
      }
    });

    const elapsedSeconds = Math.round((Date.now() - startTime) / 1000);

    // Calculate development score comparison
    const prePercent = (preTestScore / 5) * 100;
    const postPercent = (calculatedScore / 10) * 100;
    const devDiff = postPercent - prePercent;

    let quality = 'ควรปรับปรุง 💪';
    if (postPercent >= 80) quality = 'ยอดเยี่ยม 🏆';
    else if (postPercent >= 70) quality = 'ดีมาก 🌟';
    else if (postPercent >= 60) quality = 'ดี 👍';
    else if (postPercent >= 50) quality = 'ผ่านเกณฑ์ 👌';

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 }
    });

    Swal.fire({
      icon: 'success',
      title: 'ทำแบบทดสอบหลังเรียนเสร็จสิ้น!',
      html: `
        <div class="text-left bg-orange-50 p-4 rounded-2xl border border-orange-200 mt-2">
          <p class="text-slate-800 font-semibold mb-1">คะแนนก่อนเรียน: <strong>${preTestScore} / 5</strong> (${prePercent}%)</p>
          <p class="text-slate-800 font-semibold mb-1">คะแนนหลังเรียน: <strong class="text-orange-600 text-xl font-bold">${calculatedScore} / 10</strong> (${postPercent}%)</p>
          <p class="text-emerald-600 font-bold mb-1">พัฒนาการ: +${devDiff > 0 ? devDiff.toFixed(0) : 0}%</p>
          <p class="text-slate-700 font-semibold">ระดับคุณภาพ: <span class="text-orange-700 font-bold">${quality}</span></p>
        </div>
      `,
      confirmButtonText: 'ดูรายงานพัฒนาการ 📊',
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
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold mb-2">
              <Award className="w-3.5 h-3.5 text-rose-600" />
              ส่วนแบบทดสอบหลังเรียน (Post-Test 10 ข้อ)
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              ข้อที่ {currentIndex + 1} จาก {POST_TEST_QUESTIONS.length} ข้อ
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              วัดระดับความรู้ที่เพิ่มขึ้นหลังศึกษาบทเรียนเรื่อง AI ในชีวิตประจำวัน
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
            style={{ width: `${((currentIndex + 1) / POST_TEST_QUESTIONS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/80 shadow-xl mb-6">
        <div className="flex items-start gap-3 mb-6">
          <span className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-orange-500 to-amber-500 text-white font-bold flex items-center justify-center text-base shrink-0 shadow-md">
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
            {currentIndex === POST_TEST_QUESTIONS.length - 1 ? 'ส่งแบบทดสอบหลังเรียน 🏆' : 'ข้อถัดไป ➡️'}
          </button>
        </div>
      </div>
    </div>
  );
};
