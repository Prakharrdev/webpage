"use client";

import { GridScan } from "../../../components/GridScan";
import { useState } from "react";

export default function MarketingPage() {
  const members = [
    { id: 1, name: "Tanisha Jain", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=TanishaJain" },
    { id: 2, name: "Ananya Kanwar", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=AnanyaKanwar" },
    { id: 3, name: "Minissha Thakur", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=MinisshaThakur" },
    { id: 4, name: "Aakriti Parab", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=AakritiParab" },
    { id: 5, name: "Ishani Singh", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=IshaniSingh" },
    { id: 6, name: "Deeksha Biyani", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=DeekshaBiyani" },
    { id: 7, name: "Deetya Tripathi", role: "Marketing Specialist", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=DeetyaTripathi" }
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
              Marketing
            </h1>
            <p className="text-xl text-white/80">7 Members</p>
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
