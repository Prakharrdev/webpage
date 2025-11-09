"use client";

import { GridScan } from "../../../components/GridScan";

export default function SponsorshipCurationsPage() {
  const members = [
    { id: 1, name: "Suryansh Panda", role: "Sponsorship Manager", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=SuryanshPanda" },
    { id: 2, name: "Aditi Jaiswal", role: "Sponsorship Manager", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=AditiJaiswal" },
    { id: 3, name: "Mayank Nishad", role: "Sponsorship Manager", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=MayankNishad" },
    { id: 4, name: "Nishita Das", role: "Sponsorship Manager", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=NishitaDas" },
    { id: 5, name: "Kanishk Das", role: "Sponsorship Manager", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=KanishkDas" }
  ];

  return (
    <div className="fixed inset-0 w-full h-full bg-black">
      {/* GridScan Background */}
      <div className="absolute inset-0 z-0">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#9333ea"
          scanColor="#ec4899"
          gridScale={0.2}
          lineJitter={0.015}
          lineThickness={1}
          scanOpacity={0.35}
          scanGlow={0.8}
          bloomIntensity={0.4}
          noiseIntensity={0.01}
        />
      </div>

      {/* Content */}
      <div className="absolute inset-0 z-10 overflow-y-auto">
        <div className="min-h-screen p-8">
          {/* Header */}
          <div className="mb-12 mt-12 text-center">
            <a href="/team" className="inline-block mb-6 text-purple-400 hover:text-purple-300 transition-colors">
              ← Back to Domains
            </a>
            <h1 className="text-6xl font-bold text-white mb-4 drop-shadow-[0_0_30px_rgba(139,92,246,0.5)]">
              Sponsorship & Curations
            </h1>
            <p className="text-xl text-white/80">5 Members</p>
          </div>

          {/* Members Grid */}
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => (
              <div
                key={member.id}
                className="group relative bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10 hover:border-purple-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 hover:scale-[1.02]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-1 flex-shrink-0">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full rounded-full bg-black/20"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">{member.name}</h3>
                    <p className="text-purple-300/80 text-sm">{member.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
