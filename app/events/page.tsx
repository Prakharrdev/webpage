"use client";

import { useEffect, useState } from "react";
import { createClient } from "../../lib/supabase/client";
import { GridScan } from "../../components/GridScan";
import ChromaGrid from "../../components/ChromaGrid";
import Footer from "../../components/Footer";

export default function EventsPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching events:', error);
        setLoading(false);
        return;
      }
      
      if (data) {
        // Transform database events to match ChromaGrid format
        const transformedEvents = data.map((event: any) => ({
          image: event.image_url || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=400&fit=crop",
          title: event.name,
          subtitle: event.description || "",
          handle: event.instagram_handle ? `@${event.instagram_handle}` : `@${event.name.toLowerCase().replace(/\s+/g, '')}`,
          instagramUrl: event.instagram_handle ? `https://instagram.com/${event.instagram_handle}` : null,
          borderColor: event.color || "#8b5cf6",
          gradient: `linear-gradient(145deg, ${event.color || '#8b5cf6'}, #000)`,
          url: null
        }));
        setEvents(transformedEvents);
      }
      setLoading(false);
    } catch (err) {
      console.error('Unexpected error fetching events:', err);
      setLoading(false);
    }
  };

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
            {loading ? (
              <div className="text-purple-400 text-2xl">Loading events...</div>
            ) : events.length === 0 ? (
              <div className="text-center">
                <div className="text-6xl mb-4 opacity-60">📅</div>
                <p className="text-xl text-white/80 mb-2">No Events Yet</p>
                <p className="text-white/60">Check back soon for upcoming events!</p>
              </div>
            ) : (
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
            )}
          </div>

          {/* Footer */}
          <Footer />
        </div>
      </div>
    </div>
  );
}
