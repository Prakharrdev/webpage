"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TextType from "../components/TextType";
import { GridScan } from "../components/GridScan";
import HeroButton from "../components/HeroButton";

export default function WelcomePage() {
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [showDescription, setShowDescription] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Show subtitle after SIGBED completes (approx 1.2s for 6 chars at 200ms)
    const subtitleTimer = setTimeout(() => setShowSubtitle(true), 1500);
    // Show description after subtitle
    const descTimer = setTimeout(() => setShowDescription(true), 4000);
    
    // Auto-redirect after 8 seconds for smoother experience
    const redirectTimer = setTimeout(() => {
      router.push('/home');
    }, 8000);
    
    return () => {
      clearTimeout(subtitleTimer);
      clearTimeout(descTimer);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background - Reduced Intensity */}
      <div className="absolute inset-0 z-0 opacity-30">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#a78bfa"
          scanColor="#f0abfc"
          gridScale={0.25}
          lineJitter={0.012}
          lineThickness={0.7}
          scanOpacity={0.25}
          scanGlow={0.5}
          bloomIntensity={0.3}
          noiseIntensity={0.008}
        />
      </div>

      {/* Gradient Overlay for Depth */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-black via-transparent to-black opacity-60"></div>

      {/* Content */}
      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-8 gap-12">
        {/* Logo/Brand Section */}
        <div className="text-center space-y-8">
          {/* Main Title with TextType Animation */}
          <div className="mb-6">
            <h1 className="text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-500 mb-4 drop-shadow-[0_0_40px_rgba(168,85,247,0.7)] tracking-tight leading-none">
              <TextType
                text="SIGBED"
                typingSpeed={200}
                showCursor={true}
                cursorCharacter="_"
                cursorClassName="text-purple-400"
                loop={false}
                as="span"
                className="inline-block"
              />
            </h1>
          </div>

          {/* Subtitle with TextType Animation */}
          <div className="space-y-4 min-h-[100px]">
            {showSubtitle && (
              <>
                <h2 className="text-3xl md:text-4xl font-bold text-purple-300 tracking-wide">
                  <TextType
                    text="ACM Special Interest Group"
                    typingSpeed={80}
                    showCursor={false}
                    loop={false}
                    as="span"
                    className="inline-block"
                  />
                </h2>
                
                <p className="text-xl md:text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                  <TextType
                    text="Embedded Systems"
                    typingSpeed={100}
                    initialDelay={1200}
                    showCursor={false}
                    loop={false}
                    as="span"
                    className="inline-block"
                  />
                </p>
              </>
            )}
          </div>

          {/* Description with fade-in */}
          {showDescription && (
            <div className="max-w-2xl mx-auto mt-8 animate-fade-in">
              <p className="text-lg md:text-xl text-white/70 leading-relaxed font-light">
                <TextType
                  text="Pioneering Innovation in Embedded Computing"
                  typingSpeed={60}
                  showCursor={false}
                  loop={false}
                  as="span"
                  className="inline-block"
                />
              </p>
              <div className="mt-4 opacity-0 animate-fade-in-delayed">
                <span className="text-base text-white/50">
                  Advancing Research • Building Community • Shaping the Future
                </span>
              </div>
            </div>
          )}
        </div>
        
        {/* Call to Action */}
        {showDescription && (
          <div className="flex flex-col items-center gap-6 mt-8 animate-fade-in-delayed">
            <HeroButton text="Enter Portal" href="/home" />
            
            {/* Status Indicators */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse shadow-lg shadow-purple-500/50"></div>
                <span className="text-sm text-white/60 font-medium">System Ready</span>
              </div>
              <span className="text-white/30">•</span>
              <span className="text-sm text-white/50">Auto-redirect in 8s</span>
            </div>
          </div>
        )}

        {/* Footer Info */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <p className="text-xs text-white/40 font-light tracking-wider">
            MANIPAL UNIVERSITY JAIPUR • EST. 2025
          </p>
        </div>
      </div>

      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }
        
        .animate-fade-in-delayed {
          animation: fade-in 1s ease-out 0.5s forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  );
}
