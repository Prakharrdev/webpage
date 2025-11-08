"use client";

import PillNav from "../../components/PillNav";
import Footer from "../../components/Footer";
import { GridScan } from "../../components/GridScan";

export default function Home() {
  const items = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Conferences', href: '/conferences' },
    { label: 'Publications', href: '/publications' },
    { label: 'Members', href: '/members' },
    { label: 'Information', href: '/information' },
    { label: 'Contact', href: '/contact' },
    { label: 'Login', href: '/login' }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-transparent relative">
      {/* background grid scan - covers full viewport, behind content */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#8b5cf6"
          scanColor="#ff66cc"
          gridScale={0.9}
          lineJitter={0.02}
          lineThickness={1.25}
          scanOpacity={0.6}
          scanGlow={1.2}
          bloomIntensity={0.6}
          noiseIntensity={0.02}
        />
      </div>

      <header className="sticky top-0 z-50">
        <PillNav
          logo="/next.svg"
          items={items}
          className="p-4"
          baseColor="#071124"
          pillColor="#0b1220"
          pillTextColor="#ffffff"
          hoveredPillTextColor="#111827"
        />
      </header>

      <main className="flex-1 overflow-y-auto p-8 max-w-6xl mx-auto relative z-10 text-white">
        <section className="py-16">
          <h2 className="text-5xl font-extrabold text-white drop-shadow-[0_6px_18px_rgba(0,0,0,0.6)]">Home</h2>
          <p className="mt-4 text-lg text-white/85">This is the home page content. Scroll to see more.</p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-lg p-6 bg-white/6 text-white/90 shadow-md">Content block A</div>
            <div className="rounded-lg p-6 bg-white/6 text-white/90 shadow-md">Content block B</div>
            <div className="rounded-lg p-6 bg-white/6 text-white/90 shadow-md">Content block C</div>
            <div className="rounded-lg p-6 bg-white/6 text-white/90 shadow-md">Content block D</div>
          </div>
        </section>

        <section className="py-16">
          <h3 className="text-2xl font-semibold">More</h3>
          <p className="mt-4">Additional content to demonstrate scrolling.</p>
          <div style={{ height: 800 }} />
        </section>
      </main>

      <Footer />
    </div>
  );
}

