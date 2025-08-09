import Button1 from "@/components/button1";
import Button2 from "@/components/button2";
import Button3 from "@/components/button3";
import Button4 from "@/components/button4";
import { ElectricPulseButton } from "@/components/button5";
import { HolographicButton } from "@/components/button6";

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-gray-900 to-black p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-2">
            Animated Button Collection
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            Interactive button components with various animation effects. Hover
            or tap to see the magic!
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <ButtonCard title="Button 1">
            <Button1 />
          </ButtonCard>

          <ButtonCard title="Button 2">
            <Button2 />
          </ButtonCard>

          <ButtonCard title="Button 3">
            <Button3 />
          </ButtonCard>

          <ButtonCard title="Button 4">
            <Button4 />
          </ButtonCard>

          <ButtonCard title="Button 5">
            <ElectricPulseButton />
          </ButtonCard>

          <ButtonCard title="Button 6">
            <HolographicButton />
          </ButtonCard>
        </div>
      </div>
    </div>
  );
}

function ButtonCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-gray-700/50 hover:border-gray-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/10">
      <h3 className="text-gray-300 font-medium mb-3 text-center">{title}</h3>
      <div className="flex items-center justify-center min-h-[120px]">
        {children}
      </div>
    </div>
  );
}
