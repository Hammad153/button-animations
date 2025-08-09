"use client";

export default function Button4() {
  return (
    <div className=" flex items-center justify-center p-8">
      <div className="text-center space-y-8">
        <div className="relative inline-block">
          <button
            className="
                relative
                px-8 py-4
                bg-red-500 hover:bg-red-600
                text-white font-semibold text-lg
                rounded-full
                border-2 border-transparent
                transition-all duration-300 ease-out
                overflow-visible
                z-10
            ">
            <span className="relative z-20">Click me</span>

            <div className="absolute -inset-1 rounded-full opacity-100">
              <div
                className="w-full h-full rounded-full animate-spin"
                style={{
                  background: `conic-gradient(
                    from 0deg,
                    transparent 0deg,
                    white 30deg,
                    transparent 40deg,
                    transparent 60deg,
                    white 90deg,
                    transparent 100deg,
                    transparent 120deg,
                    white 150deg,
                    transparent 160deg,
                    transparent 180deg,
                    white 210deg,
                    transparent 220deg,
                    transparent 240deg,
                    white 270deg,
                    transparent 280deg,
                    transparent 300deg,
                    white 330deg,
                    transparent 340deg,
                    transparent 360deg
                )`,
                  animationDuration: "1.5s",
                  filter: "blur(1px)",
                  mask: "radial-gradient(circle, transparent 70%, black 72%, black 100%)",
                }}
              />
            </div>

            {/* Inner lightning border */}
            <div className="absolute -inset-0.5 rounded-full opacity-100">
              <div
                className="w-full h-full rounded-full animate-spin"
                style={{
                  background: `conic-gradient(
from 90deg,
transparent 0deg,
rgba(255,255,255,0.8) 15deg,
transparent 25deg,
transparent 45deg,
rgba(255,255,255,0.8) 75deg,
transparent 85deg,
transparent 105deg,
rgba(255,255,255,0.8) 135deg,
transparent 145deg,
transparent 165deg,
rgba(255,255,255,0.8) 195deg,
transparent 205deg,
transparent 225deg,
rgba(255,255,255,0.8) 255deg,
transparent 265deg,
transparent 285deg,
rgba(255,255,255,0.8) 315deg,
transparent 325deg,
transparent 360deg
)`,
                  animationDuration: "2s",
                  animationDirection: "reverse",
                  mask: "radial-gradient(circle, transparent 75%, black 77%, black 100%)",
                }}
              />
            </div>

            <div className="absolute -inset-0.5 rounded-full opacity-100">
              <div
                className="w-full h-full rounded-full animate-spin"
                style={{
                  background: `conic-gradient(
from 180deg,
transparent 0deg,
white 5deg,
transparent 10deg,
transparent 90deg,
white 95deg,
transparent 100deg,
transparent 180deg,
white 185deg,
transparent 190deg,
transparent 270deg,
white 275deg,
transparent 280deg,
transparent 360deg
)`,
                  animationDuration: "0.8s",
                  filter: "blur(0.5px)",
                  mask: "radial-gradient(circle, transparent 75%, black 76%, black 100%)",
                }}
              />
            </div>

            <div
              className="absolute -inset-2 rounded-full opacity-60 shadow-[0_0_20px_rgba(255,255,255,0.5)]"
              style={{
                background:
                  "radial-gradient(circle, transparent 60%, rgba(255,255,255,0.1) 70%, transparent 80%)",
              }}
            />
          </button>
        </div>
      </div>
    </div>
  );
}
