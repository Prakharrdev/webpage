"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import DecryptedText from "../components/DecryptedText";
import { GridScan } from "../components/GridScan";

export default function WelcomePage() {
  const router = useRouter();
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    // Navigate after 3s. PageTransition in layout will handle the cross-fade.
    const nav = setTimeout(() => {
      router.push('/home');
    }, 3000); // 3s total display time
    return () => clearTimeout(nav);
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
          gridScale={0.18} /* zoomed OUT: smaller value = denser, further grid */
          lineJitter={0.02}
          lineThickness={0.9}
          scanOpacity={0.6}
          scanGlow={0.9}
          bloomIntensity={0.5}
        />
      </div>

      <main className="w-full max-w-3xl text-center relative z-10">
        <h1 className="text-5xl font-extrabold mb-6 text-white">
          <span className="inline-block rounded-full bg-black/40 px-6 py-3 backdrop-blur-sm">
            <DecryptedText
              text="Welcome"
              speed={30}
              maxIterations={34}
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
