"use client";

import { GridScan } from "../../components/GridScan";
import ChromaGrid from "../../components/ChromaGrid";
import Footer from "../../components/Footer";

export default function EventsPage() {
  const events = [
    {
      image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=400&fit=crop",
      title: "Elicit",
      subtitle: "Annual Tech Fest",
      handle: "@elicit2025",
      borderColor: "#8b5cf6",
      gradient: "linear-gradient(145deg, #8b5cf6, #000)",
      url: null
    },
    {
      image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=400&fit=crop",
      title: "Autobots",
      subtitle: "Robotics Competition",
      handle: "@autobots2025",
      borderColor: "#10B981",
      gradient: "linear-gradient(210deg, #10B981, #000)",
      url: null
    },
    {
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop",
      title: "Throttle",
      subtitle: "Racing Challenge",
      handle: "@throttle2025",
      borderColor: "#F59E0B",
      gradient: "linear-gradient(165deg, #F59E0B, #000)",
      url: null
    },
    {
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&h=400&fit=crop",
      title: "Evoque",
      subtitle: "Cultural Extravaganza",
      handle: "@evoque2025",
      borderColor: "#ff66cc",
      gradient: "linear-gradient(200deg, #ff66cc, #000)",
      url: null
    }
  ];

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#a78bfa"
          scanColor="#f0abfc"
          gridScale={0.2}
          lineJitter={0.015}
          lineThickness={1}
          scanOpacity={0.35}
          scanGlow={0.8}
          bloomIntensity={0.4}
          noiseIntensity={0.01}
        />
      </div>

      {/* Content - Made Scrollable */}
      <div className="absolute inset-0 z-10 overflow-y-auto overflow-x-hidden scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
        <div className="min-h-screen flex flex-col px-4 md:px-8">
          {/* Header */}
          <div className="flex-shrink-0 pt-8 pb-6 text-center">
            <a href="/home" className="inline-block mb-4 text-purple-400 hover:text-purple-300 transition-colors text-sm">
              ← Back to Home
            </a>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-2 drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
              Major Events
            </h1>
            <p className="text-lg md:text-xl text-white/80">Discover our flagship events</p>
          </div>

          {/* ChromaGrid Container */}
          <div className="flex-1 flex items-center justify-center pb-8 min-h-[600px]">
            <div className="w-full max-w-[95vw] h-full flex items-center justify-center">
              <ChromaGrid
                items={events}
                columns={4}
                rows={1}
                radius={250}
                damping={0.45}
                fadeOut={0.6}
                ease="power3.out"
              />
            </div>
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
