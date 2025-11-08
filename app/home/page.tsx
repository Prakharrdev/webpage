"use client";

import { GridScan } from "../../components/GridScan";
import PillNav from "../../components/PillNav";

export default function Home() {
  const navItems = [
    { label: 'Home', href: '/home' },
    { label: 'About', href: '/about' },
    { label: 'Event', href: '/event' },
    { label: 'Awards', href: '/awards' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'Contact', href: '/contact' },
    { label: 'Login', href: '/login' }
  ];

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
          scanGlow={1.2}
          bloomIntensity={0.6}
          noiseIntensity={0.02}
        />
      </div>

      {/* Navigation Bar - Top */}
      <div className="relative z-50 w-full">
        <PillNav
          logo="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='40' fill='%238b5cf6'/%3E%3C/svg%3E"
          logoAlt="Home"
          items={navItems}
          baseColor="rgba(11, 18, 32, 0.9)"
          pillColor="#8b5cf6"
          pillTextColor="#ffffff"
          hoveredPillTextColor="#000000"
          className="pr-8"
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 overflow-y-auto pt-24">
        <div className="min-h-screen p-8">
          <header className="mb-12 mt-12">
            <h1 className="text-6xl font-bold text-white mb-2 drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
              Home Page
            </h1>
            <p className="text-xl text-white/80">Welcome to the main page</p>
          </header>

          <main className="max-w-4xl">
            <section className="mb-16">
              <h2 className="text-3xl font-semibold text-white mb-6">Content Section</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-2">Block 1</h3>
                  <p className="text-white/70">Some content here</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-2">Block 2</h3>
                  <p className="text-white/70">Some content here</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-2">Block 3</h3>
                  <p className="text-white/70">Some content here</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20">
                  <h3 className="text-xl font-semibold text-white mb-2">Block 4</h3>
                  <p className="text-white/70">Some content here</p>
                </div>
              </div>
            </section>

            <section className="mb-16">
              <h2 className="text-3xl font-semibold text-white mb-4">More Content</h2>
              <p className="text-white/80 text-lg">Scroll to see more...</p>
              <div className="h-96"></div>
              <p className="text-white/60">You scrolled down!</p>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}

