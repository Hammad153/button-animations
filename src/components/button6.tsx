export function HolographicButton() {
  return (
    <div className="flex items-center justify-center p-8 ">
      <button className="relative px-8 py-4 bg-transparent text-white font-bold text-lg rounded-full overflow-hidden transition-all duration-300 group">
        <span className="relative z-10">Click me</span>

        <div className="absolute inset-0 bg-[conic-gradient(from_90deg_at_50%_50%,#ff00cc_0deg,#00ccff_120deg,#00ffcc_240deg,#ff00cc_360deg)] opacity-70 animate-[spin_4s_linear_infinite]"></div>

        <div className="absolute inset-[2px] rounded-full bg-gray-900"></div>

        <div className="absolute inset-0 rounded-full border-2 border-transparent group-hover:border-white/30 transition-all duration-500"></div>

        <div className="absolute inset-0 rounded-full overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${Math.random() * 4 + 1}px`,
                height: `${Math.random() * 4 + 1}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                opacity: Math.random() * 0.5 + 0.1,
                animation: `float ${Math.random() * 5 + 3}s linear infinite`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </button>
    </div>
  );
}
