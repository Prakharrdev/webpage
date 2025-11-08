"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { GridScan } from "../../components/GridScan";
import PillNav from "../../components/PillNav";
import Footer from "../../components/Footer";
import { homeGalleryImages, fallbackImages } from "../../components/galleryConfig";

// Dynamically import CircularGallery to avoid SSR issues
const CircularGallery = dynamic(() => import("../../components/CircularGallery"), {
  ssr: false,
});

export default function Home() {
  // Use fallback images if homeGalleryImages is empty or default
  const galleryImages = homeGalleryImages && homeGalleryImages.length > 0 ? homeGalleryImages : fallbackImages;
  
  const navItems = useMemo(() => [
    { label: 'Home', href: '/home' },
    { label: 'About', href: '/about' },
    { label: 'Events', href: '/events' },
    { label: 'Awards', href: '/awards' },
    { label: 'Team', href: '/team' },
    { label: 'Login', href: '/login' }
  ], []);

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0 opacity-40">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#a78bfa"
          scanColor="#f0abfc"
          gridScale={0.2}
          lineJitter={0.015}
          lineThickness={1}
          scanOpacity={0.4}
          scanGlow={0.8}
          bloomIntensity={0.4}
          noiseIntensity={0.012}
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
          initialLoadAnimation={true}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 overflow-y-auto pt-24 scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
        <div className="min-h-screen px-4 md:px-8 pb-4">
          {/* Hero Section */}
          <header className="mb-16 mt-12 max-w-6xl mx-auto">
            <h1 className="text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 mb-6 drop-shadow-[0_0_50px_rgba(139,92,246,0.6)]">
              SIGBED
            </h1>
            <p className="text-3xl md:text-4xl font-semibold text-white/90 mb-4">
              Embedded Systems
            </p>
            <button className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 mt-4">
              Join SIGBED
            </button>
          </header>

          <main className="max-w-6xl mx-auto">
            {/* About Section */}
            <section className="mb-16">
              <div className="bg-gradient-to-br from-purple-900/40 via-black/60 to-pink-900/40 backdrop-blur-xl rounded-3xl p-10 border border-purple-500/30 hover:border-purple-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20">
                <h2 className="text-3xl font-bold text-purple-300 mb-6">About SIGBED</h2>
                <p className="text-white/85 text-lg leading-relaxed">
                  SIGBED is intended to be a focal point within ACM for all aspects of embedded computing systems, including both software and hardware. Embedded systems has come to be recognized as a key discipline, which includes new computer and systems science foundations, new design technology, and new hardware and software frameworks. Members of the SIGBED community serve on the editorial board of ACM's publication, "ACM Transactions on Embedded Computing Systems" and the upcoming "ACM Transactions on Sensor Networks".
                </p>
              </div>
            </section>

            {/* ACM Images Gallery */}
            <section className="mb-16">
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 mb-10 text-center drop-shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                ACM Gallery
              </h2>
              <div className="w-full h-[550px] relative bg-gradient-to-br from-purple-900/20 via-black/40 to-pink-900/20 backdrop-blur-md rounded-3xl border border-purple-500/30 overflow-hidden shadow-2xl shadow-purple-500/10">
                <CircularGallery
                  items={galleryImages}
                  bend={3}
                  textColor="#e9d5ff"
                  borderRadius={0.05}
                  font="bold 36px system-ui, -apple-system, sans-serif"
                  scrollSpeed={2.5}
                  scrollEase={0.08}
                />
              </div>
            </section>

            {/* Benefits Section */}
            <section className="mb-16">
              <h2 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-10 text-center">
                SIGBED Benefits for FY 2026
              </h2>

              {/* Member Benefits */}
              <div className="mb-12">
                <div className="bg-gradient-to-br from-purple-900/40 via-black/60 to-pink-900/40 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/30 hover:border-purple-400/60 transition-all duration-500">
                  <h3 className="text-2xl font-bold text-purple-300 mb-6 flex items-center gap-3">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                    </svg>
                    Member Benefits
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      "Reduced registration rates at SIGBED-sponsored and co-sponsored conferences",
                      "Free access to SIGBED content in the ACM Digital Library",
                      "Emails of important events relevant to the SIGBED community",
                      "Student travel grants for student members to attend ESWEEK and CPS-IoT Week",
                      "ACM SIGBED/SIGSOFT Frank Anger Memorial Student Award",
                      "Voting rights in SIGBED elections",
                      "Opportunity to serve as a SIGBED Officer",
                      "Counseling and help with preparing nominations for higher membership grades"
                    ].map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-purple-500/10 hover:border-purple-500/30 hover:bg-white/10 transition-all duration-300"
                      >
                        <svg className="w-5 h-5 text-pink-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <p className="text-white/80 text-sm leading-relaxed">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Community Benefits */}
              <div>
                <div className="bg-gradient-to-br from-pink-900/40 via-black/60 to-purple-900/40 backdrop-blur-xl rounded-3xl p-8 border border-pink-500/30 hover:border-pink-400/60 transition-all duration-500">
                  <h3 className="text-2xl font-bold text-pink-300 mb-6 flex items-center gap-3">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z" />
                    </svg>
                    Community Benefits
                  </h3>
                  <div className="space-y-4">
                    {[
                      "SIGBED website with moderated blogging features",
                      "Awards: SIGBED Early Career Award, ACM SIGBED Paul Caspi Memorial Dissertation Award, and various conference Best Paper Awards",
                      "Conference sponsorship: ESWeek (CASES, CODES+ISSS, EMSOFT, NOCS, MEMOCODE) and CPS-IoT Week (HSCC, ICCPS, IPSN, RTAS, IoTDI), as well as CHASE, LCTES, and SenSys conferences",
                      "Opportunities to serve on the editorial board of ACM's publications",
                      "Travel grants for students to attend the ACM Student Research Competition at SIGBED-sponsored conferences",
                      "Scholarships for undergraduates to attend SIGBED-sponsored conferences",
                      "SIGBED papers identified as Research Highlights and nominated for CACM Research Highlights",
                      "Opportunities to participate in reports on future societal and research challenges in embedded systems",
                      "Opportunities to serve as a volunteer in support of SIGBED activities"
                    ].map((benefit, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-pink-500/10 hover:border-pink-500/30 hover:bg-white/10 transition-all duration-300"
                      >
                        <svg className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <p className="text-white/80 text-sm leading-relaxed">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Call to Action */}
            <section className="mb-16">
              <div className="bg-gradient-to-r from-purple-600/20 via-pink-600/20 to-purple-600/20 backdrop-blur-xl rounded-3xl p-12 border border-purple-500/40 text-center">
                <h3 className="text-3xl font-bold text-white mb-4">Ready to Join?</h3>
                <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
                  Become part of the SIGBED community and gain access to exclusive benefits, networking opportunities, and cutting-edge research in embedded systems.
                </p>
                <button className="px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-semibold rounded-full hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50">
                  Join SIGBED Today
                </button>
              </div>
            </section>
          </main>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  );
}

