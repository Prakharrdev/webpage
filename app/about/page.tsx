"use client";

import dynamic from "next/dynamic";
import Footer from "../../components/Footer";

// Dynamically import Hyperspeed to avoid SSR issues
const Hyperspeed = dynamic(() => import("../../components/Hyperspeed"), {
  ssr: false,
});

export default function AboutPage() {
  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden">
      {/* Hyperspeed Background */}
      <div className="absolute inset-0 z-0">
        <Hyperspeed
          effectOptions={{
            onSpeedUp: () => {},
            onSlowDown: () => {},
            distortion: "turbulentDistortion",
            length: 400,
            roadWidth: 10,
            islandWidth: 2,
            lanesPerRoad: 4,
            fov: 90,
            fovSpeedUp: 150,
            speedUp: 2,
            carLightsFade: 0.4,
            totalSideLightSticks: 20,
            lightPairsPerRoadWay: 40,
            shoulderLinesWidthPercentage: 0.05,
            brokenLinesWidthPercentage: 0.1,
            brokenLinesLengthPercentage: 0.5,
            lightStickWidth: [0.12, 0.5],
            lightStickHeight: [1.3, 1.7],
            movingAwaySpeed: [60, 80],
            movingCloserSpeed: [-120, -160],
            carLightsLength: [400 * 0.03, 400 * 0.2],
            carLightsRadius: [0.05, 0.14],
            carWidthPercentage: [0.3, 0.5],
            carShiftX: [-0.8, 0.8],
            carFloorSeparation: [0, 5],
            colors: {
              roadColor: 0x080808,
              islandColor: 0x0a0a0a,
              background: 0x000000,
              shoulderLines: 0x6750a2,
              brokenLines: 0xd856bf,
              leftCars: [0xd856bf, 0x6750a2, 0xc247ac],
              rightCars: [0x03b3c3, 0x0e5ea5, 0x324555],
              sticks: 0x03b3c3,
            },
          }}
        />
      </div>

      {/* Scrollable Content */}
            {/* Content */}
      <div className="absolute inset-0 z-10 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
        <div className="min-h-screen flex flex-col items-center justify-start px-4 md:px-8 pt-20 pb-4">
          {/* Back Link */}
          <a
            href="/home"
            className="mb-8 text-cyan-400 hover:text-cyan-300 transition-colors duration-300 text-lg font-medium"
          >
            ← Back to Home
          </a>

          {/* Welcome Message */}
          <div className="max-w-4xl w-full">
            {/* Main Heading */}
            <h1 className="text-7xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 mb-8 text-center drop-shadow-[0_0_50px_rgba(168,85,247,0.6)]">
              Welcome
            </h1>

            {/* Subheading */}
            <h2 className="text-3xl md:text-4xl font-semibold text-white/90 mb-12 text-center">
              To Our Innovation Hub
            </h2>

            {/* Content Cards */}
            <div className="space-y-6">
              {/* Card 1 */}
              <div className="bg-gradient-to-br from-purple-900/30 via-black/50 to-cyan-900/30 backdrop-blur-xl rounded-3xl p-8 border border-purple-500/30 hover:border-purple-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/20 hover:scale-[1.02]">
                <h3 className="text-2xl font-bold text-cyan-300 mb-4">
                  Who We Are
                </h3>
                <p className="text-white/80 text-lg leading-relaxed">
                  We are a passionate team of innovators, creators, and tech enthusiasts dedicated to pushing the boundaries of robotics and technology. Our journey is marked by excellence, innovation, and a relentless pursuit of knowledge.
                </p>
              </div>

              {/* Card 2 */}
              <div className="bg-gradient-to-br from-pink-900/30 via-black/50 to-purple-900/30 backdrop-blur-xl rounded-3xl p-8 border border-pink-500/30 hover:border-pink-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-pink-500/20 hover:scale-[1.02]">
                <h3 className="text-2xl font-bold text-purple-300 mb-4">
                  Our Mission
                </h3>
                <p className="text-white/80 text-lg leading-relaxed">
                  To inspire and empower the next generation of technologists through cutting-edge projects, competitive robotics, and collaborative innovation. We believe in learning by doing and growing together as a community.
                </p>
              </div>

              {/* Card 3 */}
              <div className="bg-gradient-to-br from-cyan-900/30 via-black/50 to-purple-900/30 backdrop-blur-xl rounded-3xl p-8 border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 hover:scale-[1.02]">
                <h3 className="text-2xl font-bold text-pink-300 mb-4">
                  What We Do
                </h3>
                <p className="text-white/80 text-lg leading-relaxed">
                  From international robotics competitions to innovative web development, from creative design to cutting-edge research - we do it all. Our diverse team of talented individuals across multiple domains works together to achieve excellence in every endeavor.
                </p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg rounded-2xl p-6 border border-purple-400/30 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">
                    10+
                  </div>
                  <div className="text-white/70 text-sm uppercase tracking-wider">
                    Major Awards
                  </div>
                </div>

                <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 backdrop-blur-lg rounded-2xl p-6 border border-cyan-400/30 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
                    44+
                  </div>
                  <div className="text-white/70 text-sm uppercase tracking-wider">
                    Team Members
                  </div>
                </div>

                <div className="bg-gradient-to-br from-pink-500/20 to-cyan-500/20 backdrop-blur-lg rounded-2xl p-6 border border-pink-400/30 text-center hover:scale-105 transition-transform duration-300">
                  <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400 mb-2">
                    8
                  </div>
                  <div className="text-white/70 text-sm uppercase tracking-wider">
                    Domains
                  </div>
                </div>
              </div>

              {/* CTA Section */}
              <div className="mt-12 text-center">
                <p className="text-white/60 text-lg mb-8">
                  Join us on this incredible journey of innovation and excellence
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a
                    href="/team"
                    className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-full hover:from-purple-500 hover:to-pink-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50"
                  >
                    Meet Our Team
                  </a>
                  <a
                    href="/awards"
                    className="px-8 py-4 bg-gradient-to-r from-cyan-600 to-purple-600 text-white font-semibold rounded-full hover:from-cyan-500 hover:to-purple-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-cyan-500/50"
                  >
                    View Awards
                  </a>
                  <a
                    href="/events"
                    className="px-8 py-4 bg-gradient-to-r from-pink-600 to-cyan-600 text-white font-semibold rounded-full hover:from-pink-500 hover:to-cyan-500 transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-pink-500/50"
                  >
                    Our Events
                  </a>
                </div>
              </div>
            </div>

            {/* Footer */}
            <Footer />
          </div>
        </div>
      </div>
    </div>
  );
}
