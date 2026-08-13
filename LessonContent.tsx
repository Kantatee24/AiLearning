import React, { useState } from 'react';
import { TAB1_CONTENT, TAB2_CONTENT } from '../data/content';
import {
  Brain,
  Smartphone,
  Video,
  ScanFace,
  Mic,
  Camera,
  MapPin,
  Sparkles,
  UserCheck,
  Target,
  FileText,
  LayoutList,
  CheckCircle2,
  Copy,
  Check,
  Play,
  Lightbulb,
  Cpu,
  Layers
} from 'lucide-react';
import Swal from 'sweetalert2';

export const LessonContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tab1' | 'tab2'>('tab1');
  const [copiedPrompt, setCopiedPrompt] = useState<number | null>(null);

  const getIcon = (iconName?: string) => {
    switch (iconName) {
      case 'ScanFace': return ScanFace;
      case 'Video': return Video;
      case 'Mic': return Mic;
      case 'Camera': return Camera;
      case 'MapPin': return MapPin;
      case 'UserCheck': return UserCheck;
      case 'Target': return Target;
      case 'FileText': return FileText;
      case 'LayoutList': return LayoutList;
      case 'CheckCircle2': return CheckCircle2;
      default: return Brain;
    }
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(index);
    setTimeout(() => setCopiedPrompt(null), 2000);

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: 'คัดลอก Prompt เรียบร้อย!',
      showConfirmButton: false,
      timer: 1500,
      customClass: {
        popup: 'font-["Sarabun"] rounded-2xl'
      }
    });
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-6 px-4">
      {/* Tab Selector Header */}
      <div className="glass-card-darker rounded-3xl p-3 border border-orange-200/90 shadow-xl mb-8 flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => setActiveTab('tab1')}
          className={`flex-1 py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer ${
            activeTab === 'tab1'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-300/60 scale-[1.01]'
              : 'text-slate-700 hover:bg-orange-100/60'
          }`}
        >
          <Brain className="w-5 h-5" />
          แท็ปที่ 1: Ai (ปัญญาประดิษฐ์)
        </button>

        <button
          onClick={() => setActiveTab('tab2')}
          className={`flex-1 py-3.5 px-6 rounded-2xl font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 transition-all duration-300 cursor-pointer ${
            activeTab === 'tab2'
              ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-300/60 scale-[1.01]'
              : 'text-slate-700 hover:bg-orange-100/60'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          แท็ปที่ 2: บอกวิธีการพร้อมAI
        </button>
      </div>

      {/* TAB 1: AI Concepts & Examples */}
      {activeTab === 'tab1' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Banner */}
          <div className="glass-card rounded-3xl p-8 border border-white/80 shadow-xl shimmer-card text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-800 font-semibold text-xs mb-3">
              <Cpu className="w-4 h-4 text-orange-600" />
              {TAB1_CONTENT.title}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
              ทำความรู้จัก AI และเทคโนโลยีรอบตัว
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              {TAB1_CONTENT.description}
            </p>
          </div>

          {/* Sections list */}
          {TAB1_CONTENT.sections.map((section, idx) => (
            <div key={idx} className="glass-card rounded-3xl p-6 md:p-8 border border-white/80 shadow-lg">
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-orange-100">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${section.color} text-white flex items-center justify-center font-bold shadow-md`}>
                  {idx === 0 ? <Brain className="w-6 h-6" /> : <Smartphone className="w-6 h-6" />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{section.title}</h3>
                  <p className="text-xs text-slate-500">{section.subtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {section.items.map((item, itemIdx) => {
                  const ItemIcon = getIcon(item.iconName);

                  return (
                    <div
                      key={itemIdx}
                      className={`p-5 rounded-2xl border transition-all duration-300 card-hover ${
                        item.highlight
                          ? 'glass-card-darker border-orange-300/80 shadow-md shimmer-card md:col-span-2'
                          : 'bg-white/80 border-orange-100 hover:border-orange-300 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center shrink-0 font-bold">
                            <ItemIcon className="w-5 h-5" />
                          </div>
                          <h4 className="font-bold text-slate-800 text-base">{item.heading}</h4>
                        </div>
                        {item.badge && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-200 shrink-0">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed mt-2 pl-1">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 2: Tell Methods with AI & Embedded YouTube Video */}
      {activeTab === 'tab2' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Header Banner */}
          <div className="glass-card rounded-3xl p-8 border border-white/80 shadow-xl shimmer-card text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-800 font-semibold text-xs mb-3">
              <Lightbulb className="w-4 h-4 text-amber-600" />
              {TAB2_CONTENT.title}
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800 mb-2">
              เทคนิคการสั่งงาน AI (Prompt Engineering)
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
              {TAB2_CONTENT.description}
            </p>
          </div>

          {/* YouTube Video Section */}
          <div className="glass-card-darker rounded-3xl p-6 md:p-8 border border-orange-300/80 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-2xl bg-rose-500 text-white flex items-center justify-center shadow-md">
                <Play className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  วิดีโอสื่อการเรียนรู้: AI ในชีวิตประจำวัน
                </h3>
                <p className="text-xs text-slate-500">
                  รับชมสื่อวิดีโอเสริมสร้างความเข้าใจเกี่ยวกับการใช้งาน AI
                </p>
              </div>
            </div>

            {/* Responsive Embedded YouTube Frame */}
            <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-xl border-2 border-white bg-black">
              <iframe
                className="absolute top-0 left-0 w-full h-full"
                src={TAB2_CONTENT.youtubeEmbedUrl}
                title="AI ในชีวิตประจำวันและการประยุกต์ใช้"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>

          {/* 5 Steps Method List */}
          <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/80 shadow-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Layers className="w-5 h-5 text-orange-500" />
              5 ขั้นตอนง่ายๆ ในการใช้ AI ช่วยเรียนและทำงาน
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {TAB2_CONTENT.steps.map((st, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-white/90 p-5 rounded-2xl border border-orange-100 hover:border-orange-300 shadow-sm card-hover flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className={`w-9 h-9 rounded-xl ${st.color} text-white font-extrabold flex items-center justify-center text-sm shadow-md`}>
                        {st.stepNumber}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">Step</span>
                    </div>
                    <h4 className="font-bold text-slate-800 text-base mb-2">{st.title}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {st.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Prompt Examples Cards */}
          <div className="glass-card rounded-3xl p-6 md:p-8 border border-white/80 shadow-lg">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-500" />
              ตัวอย่าง Prompt พร้อมใช้สำหรับนักเรียน ปวช.
            </h3>

            <div className="space-y-4">
              {TAB2_CONTENT.promptExamples.map((ex, pIdx) => (
                <div
                  key={pIdx}
                  className="bg-white/90 p-4 rounded-2xl border border-orange-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:border-orange-300 transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-orange-100 text-orange-800">
                        {ex.tag}
                      </span>
                      <span className="font-bold text-slate-800 text-sm">{ex.topic}</span>
                    </div>
                    <p className="text-sm text-slate-700 font-mono bg-slate-50 p-2.5 rounded-xl border border-slate-200 mt-1">
                      "{ex.prompt}"
                    </p>
                  </div>

                  <button
                    onClick={() => copyToClipboard(ex.prompt, pIdx)}
                    className="btn-soft bg-orange-50 hover:bg-orange-100 border border-orange-200 text-orange-700 text-xs font-bold py-2.5 px-4 rounded-xl flex items-center gap-1.5 shrink-0 cursor-pointer"
                  >
                    {copiedPrompt === pIdx ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-600" /> คัดลอกแล้ว
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" /> คัดลอก Prompt
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
