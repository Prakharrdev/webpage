"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DecryptedText from "../components/DecryptedText";
import { GridScan } from "../components/GridScan";

export default function WelcomePage() {
  const router = useRouter();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Start fade-out slightly before route change so transition is smooth
    const startFade = setTimeout(() => setFadeOut(true), 3500);
    const nav = setTimeout(() => {
      router.push('/home');
    }, 4000);
    return () => {
      clearTimeout(startFade);
      clearTimeout(nav);
    };
  }, [router]);

  return (
    <div className="min-h-screen flex items-center justify-center w-full p-8 relative">
      {/* background grid - slightly zoomed out for welcome */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#7c3aed"
          scanColor="#ff66cc"
          gridScale={0.6} /* zoomed out compared to /home */
          lineJitter={0.02}
          lineThickness={1}
          scanOpacity={0.6}
          scanGlow={0.9}
          bloomIntensity={0.5}
        />
      </div>

      <main
        className={`w-full max-w-3xl text-center relative z-10 transition-opacity duration-500 ease-in-out ${
          fadeOut ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <h1 className="text-5xl font-extrabold mb-6 text-white">
          <span className="inline-block rounded-full bg-black/40 px-6 py-3 backdrop-blur-sm">
            <DecryptedText
              text="Welcome"
              speed={40}
              maxIterations={12}
              sequential={false}
              revealDirection="center"
              characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"
              className="text-white"
              encryptedClassName="opacity-60 text-white"
              parentClassName="inline-block"
              animateOn="view"
            />
          </span>
        </h1>
        <p className="text-sm text-white/80">Loading the experience — you will be taken to the site shortly.</p>
      </main>
    </div>
  );
}
