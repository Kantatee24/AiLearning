import React from 'react';

export const FloatingCandies: React.FC = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Background radial subtle ambient glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-1/4 w-[30rem] h-[30rem] bg-amber-300/20 rounded-full blur-3xl" />

      {/* Floating Candy Item 1 - Lollipop */}
      <div className="absolute top-[12%] left-[5%] text-4xl animate-float-slow opacity-80 filter drop-shadow-sm">
        🍭
      </div>

      {/* Floating Candy Item 2 - Wrapped Candy */}
      <div className="absolute top-[25%] right-[7%] text-5xl animate-float-fast opacity-85 filter drop-shadow-md">
        🍬
      </div>

      {/* Floating Item 3 - Robot AI mascot */}
      <div className="absolute top-[60%] left-[3%] text-4xl animate-float-delay opacity-75 filter drop-shadow-sm">
        🤖
      </div>

      {/* Floating Candy Item 4 - Donut */}
      <div className="absolute bottom-[18%] right-[4%] text-4xl animate-float-slow opacity-80 filter drop-shadow-sm">
        🍩
      </div>

      {/* Floating Item 5 - Sparkles */}
      <div className="absolute top-[40%] left-[88%] text-3xl animate-float-fast opacity-70 filter drop-shadow-sm">
        ✨
      </div>

      {/* Floating Candy Item 6 - Wrapped Candy 2 */}
      <div className="absolute bottom-[35%] left-[6%] text-3xl animate-float-delay opacity-75">
        🍬
      </div>

      {/* Floating Candy Item 7 - Cupcake */}
      <div className="absolute top-[80%] left-[45%] text-3xl animate-float-slow opacity-60">
        🧁
      </div>
    </div>
  );
};
