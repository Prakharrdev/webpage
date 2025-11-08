"use client";

import { GridScan } from "../../components/GridScan";
import Footer from "../../components/Footer";

export default function AwardsPage() {
  const awards = [
    {
      id: 1,
      title: "WSRO",
      category: "Robotics Competition",
      achievement: "Winner"
    },
    {
      id: 2,
      title: "Navomesh Robo Fest",
      category: "Robotics Championship",
      achievement: "1st Prize"
    },
    {
      id: 3,
      title: "WRC",
      category: "World Robotics Championship",
      achievement: "International Finalist"
    },
    {
      id: 4,
      title: "IIT Delhi",
      category: "Robo Soccer & Hover Hurdle",
      achievement: "National Finalists"
    },
    {
      id: 5,
      title: "LNMIIT",
      category: "Robo Race",
      achievement: "Finalist"
    },
    {
      id: 6,
      title: "IIT Kanpur",
      category: "Maneuver",
      achievement: "National Finalist"
    },
    {
      id: 7,
      title: "Skyspark",
      category: "Tech Competition",
      achievement: "Zonal Finalist"
    },
    {
      id: 8,
      title: "NextRack",
      category: "Innovation Challenge",
      achievement: "First Runner Up"
    },
    {
      id: 9,
      title: "DTU",
      category: "Line Following Robot",
      achievement: "First Prize"
    },
    {
      id: 10,
      title: "THAPAR Robothon",
      category: "Robotics Competition",
      achievement: "First Prize"
    }
  ];

  return (
    <div className="fixed inset-0 w-full h-full bg-black overflow-hidden">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0 opacity-60">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#6750a2"
          scanColor="#8b5cf6"
          gridScale={0.2}
          lineJitter={0.015}
          lineThickness={0.8}
          scanOpacity={0.35}
          scanGlow={0.8}
          bloomIntensity={0.35}
          noiseIntensity={0.012}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
        <div className="min-h-screen px-4 md:px-8 pb-4">
          {/* Header */}
          <div className="mb-12 mt-12 text-center">
            <a href="/home" className="inline-block mb-6 text-purple-400 hover:text-purple-300 transition-colors">
              ← Back to Home
            </a>
            <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
              Awards & Achievements
            </h1>
            <p className="text-xl text-white/80">Our journey of excellence</p>
          </div>

          {/* Awards Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {awards.map((award, index) => (
              <div
                key={award.id}
                className="group relative bg-gradient-to-br from-purple-900/20 via-black/40 to-pink-900/20 backdrop-blur-md rounded-2xl p-6 border border-purple-500/20 hover:border-purple-500/60 transition-all duration-500 hover:shadow-2xl hover:shadow-purple-500/30 hover:scale-[1.03] hover:-translate-y-2"
                style={{
                  animationDelay: `${index * 0.1}s`
                }}
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/0 to-pink-500/0 group-hover:from-purple-500/10 group-hover:to-pink-500/10 rounded-2xl transition-all duration-500"></div>
                
                {/* Content */}
                <div className="relative z-10">
                  {/* Achievement Badge */}
                  <div className="inline-block px-3 py-1 mb-4 text-xs font-semibold bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full">
                    {award.achievement}
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors duration-300">
                    {award.title}
                  </h3>

                  {/* Category */}
                  <p className="text-purple-200/80 text-sm mb-4 group-hover:text-purple-100 transition-colors duration-300">
                    {award.category}
                  </p>

                  {/* Decorative line */}
                  <div className="w-full h-px bg-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0 group-hover:via-purple-500 transition-all duration-500"></div>
                  
                  {/* Icon/Trophy */}
                  <div className="mt-4 flex justify-end">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/30 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                      <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
