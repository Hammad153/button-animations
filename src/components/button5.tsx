"use client";

export function ElectricPulseButton() {
  return (
    <div className="flex items-center justify-center p-8">
      <button className="relative px-8 py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold text-lg rounded-full overflow-visible transition-all duration-300 group">
        <span className="relative z-10">Click me</span>

        <div className="absolute inset-0 rounded-full border-2 border-purple-400 opacity-70 group-hover:opacity-100 animate-pulse"></div>

        <div className="absolute -inset-1 rounded-full overflow-hidden">
          <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0deg,#fff_10deg,transparent_20deg)] opacity-30 animate-[spin_2s_linear_infinite]"></div>
        </div>

        <div className="absolute -inset-2 rounded-full bg-purple-500 opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300"></div>
      </button>
    </div>
  );
}
