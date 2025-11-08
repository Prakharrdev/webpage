"use client";

import { useEffect } from "react";
import DecryptedText from "../components/DecryptedText";
import { GridScan } from "../components/GridScan";
import HeroButton from "../components/HeroButton";

export default function WelcomePage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.location.href = '/home';
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#8b5cf6"
          scanColor="#ff66cc"
          gridScale={0.2}
          lineJitter={0.02}
          lineThickness={1}
          scanOpacity={0.6}
          scanGlow={1.0}
          bloomIntensity={0.5}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 gap-8">
        <div className="text-center">
          <h1 className="text-7xl font-bold text-white mb-4">
            <DecryptedText
              text="Welcome"
              speed={30}
              maxIterations={34}
              sequential={false}
              revealDirection="center"
              characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"
              className="text-white drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]"
              encryptedClassName="opacity-60 text-white"
              parentClassName="inline-block"
              animateOn="view"
            />
          </h1>
          <p className="text-xl text-white/80 mb-8">Experience the future of web design</p>
        </div>
        
        {/* Hero Button */}
        <HeroButton text="Enter Site" href="/home" />
        
        <p className="text-sm text-white/50">Auto-redirect in 3 seconds</p>
      </div>
    </div>
  );
}
