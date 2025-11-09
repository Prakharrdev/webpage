"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";
import { GridScan } from "../../components/GridScan";

// Force dynamic rendering
export const dynamic = 'force-dynamic';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("events");
  const [mounted, setMounted] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  // Events state
  const [events, setEvents] = useState<any[]>([]);
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    description: "",
    date: "",
    location: "",
    image_url: ""
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push("/login");
        return;
      }
      
      setUser(user);
      setLoading(false);
    };

    checkUser();
  }, [router, supabase]);

  // Fetch events
  useEffect(() => {
    if (user && activeTab === "events") {
      fetchEvents();
    }
  }, [user, activeTab]);

  const fetchEvents = useCallback(async () => {
    const { data, error } = await supabase
      .from('events')
      .select('*')
      .order('date', { ascending: false });
    
    if (!error && data) {
      setEvents(data);
    }
  }, [supabase]);

  const handleEventSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingEvent) {
      // Update existing event
      const { error } = await supabase
        .from('events')
        .update(eventForm)
        .eq('id', editingEvent.id);
      
      if (!error) {
        await fetchEvents();
        resetEventForm();
      }
    } else {
      // Create new event
      const { error } = await supabase
        .from('events')
        .insert([eventForm]);
      
      if (!error) {
        await fetchEvents();
        resetEventForm();
      }
    }
  }, [editingEvent, eventForm, supabase, fetchEvents]);

  const handleDeleteEvent = useCallback(async (id: number) => {
    if (confirm('Are you sure you want to delete this event?')) {
      const { error } = await supabase
        .from('events')
        .delete()
        .eq('id', id);
      
      if (!error) {
        await fetchEvents();
      }
    }
  }, [supabase, fetchEvents]);

  const handleEditEvent = useCallback((event: any) => {
    setEditingEvent(event);
    setEventForm({
      title: event.title,
      description: event.description,
      date: event.date,
      location: event.location,
      image_url: event.image_url || ""
    });
    setShowEventForm(true);
  }, []);

  const resetEventForm = useCallback(() => {
    setEventForm({
      title: "",
      description: "",
      date: "",
      location: "",
      image_url: ""
    });
    setEditingEvent(null);
    setShowEventForm(false);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // Memoize background to prevent re-renders
  const backgroundComponent = useMemo(() => {
    if (!mounted) return null;
    
    return (
      <div className="absolute inset-0 z-0 opacity-30">
        <GridScan
          enableWebcam={false}
          showPreview={false}
          enablePost={true}
          linesColor="#a78bfa"
          scanColor="#f0abfc"
          gridScale={0.2}
          lineJitter={0.012}
          lineThickness={1}
          scanOpacity={0.35}
          scanGlow={0.7}
          bloomIntensity={0.3}
          noiseIntensity={0.008}
        />
      </div>
    );
  }, [mounted]);

  if (loading) {
    return (
      <div className="fixed inset-0 w-full h-full bg-black flex items-center justify-center">
        <div className="text-purple-400 text-2xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full bg-gradient-to-br from-purple-950 via-black to-pink-950">
      {/* GridScan Background */}
      {backgroundComponent}

      {/* Gradient Overlay for better readability */}
      <div className="absolute inset-0 z-[5] bg-gradient-to-b from-black/40 via-transparent to-black/60 pointer-events-none"></div>

      {/* Dashboard Content */}
      <div className="absolute inset-0 z-10 overflow-y-auto scrollbar-thin scrollbar-thumb-purple-500/50 scrollbar-track-transparent">
        {/* Header */}
        <div className="bg-black/40 backdrop-blur-md border-b border-purple-500/20 sticky top-0 z-20">
          <div className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <img 
                src="/logo.svg" 
                alt="SIGBED ACM Logo" 
                className="h-12 w-12 object-contain"
              />
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-300 via-pink-300 to-purple-300 bg-clip-text text-transparent mb-2">
                  Admin Dashboard
                </h1>
                <p className="text-purple-200/70 text-sm font-medium">Welcome back, <span className="text-pink-300">{user?.email}</span></p>
              </div>
            </div>
            <div className="flex gap-3">
              <a
                href="/home"
                className="px-5 py-2.5 bg-purple-600/30 hover:bg-purple-600/50 border border-purple-400/30 text-white rounded-lg transition-all duration-150 ease-out hover:shadow-lg hover:shadow-purple-500/20 font-medium text-sm backdrop-blur-sm will-change-transform"
              >
                🌐 View Site
              </a>
              <button
                onClick={handleLogout}
                className="px-5 py-2.5 bg-red-600/30 hover:bg-red-600/50 border border-red-400/30 text-white rounded-lg transition-all duration-150 ease-out hover:shadow-lg hover:shadow-red-500/20 font-medium text-sm backdrop-blur-sm will-change-transform"
              >
                🚪 Logout
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-8 py-8">
          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-8">
            {[
              { id: "events", icon: "📅", label: "Events" },
              { id: "team", icon: "👥", label: "Team" },
              { id: "awards", icon: "🏆", label: "Awards" },
              { id: "images", icon: "🖼️", label: "Images" }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-150 ease-out will-change-transform ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30 border border-purple-400/50"
                    : "bg-white/5 backdrop-blur-sm text-white/70 hover:bg-white/10 border border-white/10 hover:border-purple-400/30"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-black/30 backdrop-blur-md rounded-xl p-8 border border-purple-500/20 transition-all duration-200 ease-out">
            {activeTab === "events" && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                      Manage Events
                    </h2>
                    <p className="text-white/60 text-sm mt-1">Add, edit, or remove events that appear on the events page.</p>
                  </div>
                  <button
                    onClick={() => setShowEventForm(!showEventForm)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-150 ease-out will-change-transform"
                  >
                    {showEventForm ? '✕ Cancel' : '+ Add Event'}
                  </button>
                </div>

                {/* Event Form */}
                {showEventForm && (
                  <div className="bg-purple-600/10 border border-purple-500/30 rounded-lg p-6 mb-6 animate-in fade-in slide-in-from-top-2 duration-200">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      {editingEvent ? 'Edit Event' : 'Create New Event'}
                    </h3>
                    <form onSubmit={handleEventSubmit} className="space-y-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Event Title</label>
                        <input
                          type="text"
                          value={eventForm.title}
                          onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Description</label>
                        <textarea
                          value={eventForm.description}
                          onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 h-24 resize-none transition-colors duration-150"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Date</label>
                          <input
                            type="date"
                            value={eventForm.date}
                            onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                            className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Location</label>
                          <input
                            type="text"
                            value={eventForm.location}
                            onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                            className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Image URL (optional)</label>
                        <input
                          type="url"
                          value={eventForm.image_url}
                          onChange={(e) => setEventForm({ ...eventForm, image_url: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150"
                          placeholder="https://..."
                        />
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-150 ease-out will-change-transform"
                        >
                          {editingEvent ? 'Update Event' : 'Create Event'}
                        </button>
                        {editingEvent && (
                          <button
                            type="button"
                            onClick={resetEventForm}
                            className="px-6 py-2 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-150 ease-out"
                          >
                            Cancel Edit
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}

                {/* Events List */}
                <div className="space-y-4">
                  {events.length === 0 ? (
                    <div className="bg-purple-600/10 border border-purple-500/20 rounded-lg p-10 text-center">
                      <div className="text-6xl mb-4 opacity-60">📅</div>
                      <p className="text-lg font-semibold text-white/80 mb-2">No Events Yet</p>
                      <p className="text-sm text-white/50">Click "Add Event" to create your first event</p>
                    </div>
                  ) : (
                    events.map((event) => (
                      <div key={event.id} className="bg-white/5 border border-purple-500/20 rounded-lg p-4 hover:bg-white/10 transition-all duration-150 ease-out will-change-transform">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-white mb-1">{event.title}</h3>
                            <p className="text-white/60 text-sm mb-2">{event.description}</p>
                            <div className="flex gap-4 text-xs text-white/50">
                              <span>📅 {new Date(event.date).toLocaleDateString()}</span>
                              <span>📍 {event.location}</span>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleEditEvent(event)}
                              className="px-3 py-1 bg-purple-600/40 hover:bg-purple-600/60 text-white rounded text-sm transition-all duration-150 ease-out will-change-transform"
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(event.id)}
                              className="px-3 py-1 bg-red-600/40 hover:bg-red-600/60 text-white rounded text-sm transition-all duration-150 ease-out will-change-transform"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {activeTab === "team" && (
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-3">
                  Manage Team Members
                </h2>
                <p className="text-white/60 mb-6 text-sm">Add or remove team members across different domains.</p>
                <div className="bg-pink-600/10 border border-pink-500/20 rounded-lg p-10 text-center">
                  <div className="text-6xl mb-4 opacity-60">👥</div>
                  <p className="text-lg font-semibold text-white/80 mb-2">Team Management</p>
                  <p className="text-sm text-white/50">Coming soon - Manage your team members here</p>
                </div>
              </div>
            )}

            {activeTab === "awards" && (
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-3">
                  Manage Awards
                </h2>
                <p className="text-white/60 mb-6 text-sm">Add or remove awards and achievements.</p>
                <div className="bg-purple-600/10 border border-purple-500/20 rounded-lg p-10 text-center">
                  <div className="text-6xl mb-4 opacity-60">🏆</div>
                  <p className="text-lg font-semibold text-white/80 mb-2">Awards Management</p>
                  <p className="text-sm text-white/50">Coming soon - Showcase your achievements here</p>
                </div>
              </div>
            )}

            {activeTab === "images" && (
              <div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent mb-3">
                  Manage Images
                </h2>
                <p className="text-white/60 mb-6 text-sm">Upload and manage images stored in Supabase.</p>
                <div className="bg-pink-600/10 border border-pink-500/20 rounded-lg p-10 text-center">
                  <div className="text-6xl mb-4 opacity-60">🖼️</div>
                  <p className="text-lg font-semibold text-white/80 mb-2">Image Management</p>
                  <p className="text-sm text-white/50">Coming soon - Upload and organize your images here</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
