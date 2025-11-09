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
    name: "",
    description: "",
    image_url: "",
    color: "#8b5cf6",
    instagram_handle: ""
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  // Awards state
  const [awards, setAwards] = useState<any[]>([]);
  const [showAwardForm, setShowAwardForm] = useState(false);
  const [editingAward, setEditingAward] = useState<any>(null);
  const [awardForm, setAwardForm] = useState({
    title: "",
    category: "",
    achievement: "",
    year: new Date().getFullYear()
  });
  const [expandedYears, setExpandedYears] = useState<number[]>([]);

  // Team state
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [showTeamForm, setShowTeamForm] = useState(false);
  const [editingMember, setEditingMember] = useState<any>(null);
  const [teamForm, setTeamForm] = useState({
    name: "",
    domain: "marketing",
    role: "",
    avatar_url: ""
  });
  const [expandedDomains, setExpandedDomains] = useState<string[]>([]);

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

  // Fetch awards
  useEffect(() => {
    if (user && activeTab === "awards") {
      fetchAwards();
    }
  }, [user, activeTab]);

  // Fetch team members
  useEffect(() => {
    if (user && activeTab === "team") {
      fetchTeamMembers();
    }
  }, [user, activeTab]);

  const fetchEvents = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('events')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error('Error fetching events:', error);
        return;
      }
      
      if (data) {
        console.log('Events fetched:', data);
        setEvents(data);
      }
    } catch (err) {
      console.error('Unexpected error fetching events:', err);
    }
  }, [supabase]);

  const uploadImage = useCallback(async (file: File): Promise<string | null> => {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
      const filePath = `events/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('images')
        .upload(filePath, file);

      if (uploadError) {
        console.error('Error uploading image:', uploadError);
        alert(`Error uploading image: ${uploadError.message}`);
        return null;
      }

      const { data } = supabase.storage
        .from('images')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (err) {
      console.error('Unexpected error uploading image:', err);
      return null;
    }
  }, [supabase]);

  const handleEventSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      setUploading(true);
      let imageUrl = eventForm.image_url;

      // Upload image if a new file is selected
      if (imageFile) {
        const uploadedUrl = await uploadImage(imageFile);
        if (uploadedUrl) {
          imageUrl = uploadedUrl;
        } else {
          setUploading(false);
          return; // Stop if image upload failed
        }
      }

      const formData = {
        ...eventForm,
        image_url: imageUrl
      };

      if (editingEvent) {
        // Update existing event
        const { error } = await supabase
          .from('events')
          .update(formData)
          .eq('id', editingEvent.id);
        
        if (error) {
          console.error('Error updating event:', error);
          alert(`Error updating event: ${error.message}`);
          setUploading(false);
          return;
        }
        
        await fetchEvents();
        resetEventForm();
      } else {
        // Create new event
        const { data, error } = await supabase
          .from('events')
          .insert([formData])
          .select();
        
        if (error) {
          console.error('Error creating event:', error);
          alert(`Error creating event: ${error.message}`);
          setUploading(false);
          return;
        }
        
        console.log('Event created successfully:', data);
        await fetchEvents();
        resetEventForm();
      }
      setUploading(false);
    } catch (err) {
      console.error('Unexpected error:', err);
      alert(`Unexpected error: ${err}`);
      setUploading(false);
    }
  }, [editingEvent, eventForm, imageFile, supabase, fetchEvents, uploadImage]);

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
      name: event.name,
      description: event.description,
      image_url: event.image_url || "",
      color: event.color || "#8b5cf6",
      instagram_handle: event.instagram_handle || ""
    });
    setShowEventForm(true);
  }, []);

  const resetEventForm = useCallback(() => {
    setEventForm({
      name: "",
      description: "",
      image_url: "",
      color: "#8b5cf6",
      instagram_handle: ""
    });
    setImageFile(null);
    setEditingEvent(null);
    setShowEventForm(false);
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/login");
  };

  // Awards functions
  const fetchAwards = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('awards')
        .select('*')
        .order('year', { ascending: false });
      
      if (error) {
        console.error('Error fetching awards:', error);
        return;
      }
      
      if (data) {
        setAwards(data);
      }
    } catch (err) {
      console.error('Unexpected error fetching awards:', err);
    }
  }, [supabase]);

  const handleAwardSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingAward) {
        // Update existing award
        const { error } = await supabase
          .from('awards')
          .update(awardForm)
          .eq('id', editingAward.id);
        
        if (error) {
          console.error('Error updating award:', error);
          alert(`Error updating award: ${error.message}`);
          return;
        }
        
        await fetchAwards();
        resetAwardForm();
      } else {
        // Create new award
        const { error } = await supabase
          .from('awards')
          .insert([awardForm]);
        
        if (error) {
          console.error('Error creating award:', error);
          alert(`Error creating award: ${error.message}`);
          return;
        }
        
        await fetchAwards();
        resetAwardForm();
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      alert(`Unexpected error: ${err}`);
    }
  }, [editingAward, awardForm, supabase, fetchAwards]);

  const handleDeleteAward = useCallback(async (id: number) => {
    if (confirm('Are you sure you want to delete this award?')) {
      const { error } = await supabase
        .from('awards')
        .delete()
        .eq('id', id);
      
      if (!error) {
        await fetchAwards();
      }
    }
  }, [supabase, fetchAwards]);

  const handleEditAward = useCallback((award: any) => {
    setEditingAward(award);
    setAwardForm({
      title: award.title,
      category: award.category,
      achievement: award.achievement,
      year: award.year
    });
    setShowAwardForm(true);
  }, []);

  const resetAwardForm = useCallback(() => {
    setAwardForm({
      title: "",
      category: "",
      achievement: "",
      year: new Date().getFullYear()
    });
    setEditingAward(null);
    setShowAwardForm(false);
  }, []);

  // Team members functions
  const fetchTeamMembers = useCallback(async () => {
    try {
      const { data, error } = await supabase
        .from('team_members')
        .select('*')
        .order('domain', { ascending: true })
        .order('name', { ascending: true });
      
      if (error) {
        console.error('Error fetching team members:', error);
        return;
      }
      
      if (data) {
        setTeamMembers(data);
      }
    } catch (err) {
      console.error('Unexpected error fetching team members:', err);
    }
  }, [supabase]);

  const handleTeamSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingMember) {
        // Update existing member
        const { error } = await supabase
          .from('team_members')
          .update(teamForm)
          .eq('id', editingMember.id);
        
        if (error) {
          console.error('Error updating team member:', error);
          alert(`Error updating team member: ${error.message}`);
          return;
        }
        
        await fetchTeamMembers();
        resetTeamForm();
      } else {
        // Create new member
        const { error } = await supabase
          .from('team_members')
          .insert([teamForm]);
        
        if (error) {
          console.error('Error creating team member:', error);
          alert(`Error creating team member: ${error.message}`);
          return;
        }
        
        await fetchTeamMembers();
        resetTeamForm();
      }
    } catch (err) {
      console.error('Unexpected error:', err);
      alert(`Unexpected error: ${err}`);
    }
  }, [editingMember, teamForm, supabase, fetchTeamMembers]);

  const handleDeleteMember = useCallback(async (id: number) => {
    if (confirm('Are you sure you want to delete this team member?')) {
      const { error } = await supabase
        .from('team_members')
        .delete()
        .eq('id', id);
      
      if (!error) {
        await fetchTeamMembers();
      }
    }
  }, [supabase, fetchTeamMembers]);

  const handleEditMember = useCallback((member: any) => {
    setEditingMember(member);
    setTeamForm({
      name: member.name,
      domain: member.domain,
      role: member.role,
      avatar_url: member.avatar_url || ""
    });
    setShowTeamForm(true);
  }, []);

  const resetTeamForm = useCallback(() => {
    setTeamForm({
      name: "",
      domain: "marketing",
      role: "",
      avatar_url: ""
    });
    setEditingMember(null);
    setShowTeamForm(false);
  }, []);

  // Memoize background to prevent re-renders
  const backgroundComponent = useMemo(() => {
    if (!mounted) return null;
    
    return (
      <div className="absolute inset-0 z-0 opacity-35">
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
                        <label className="block text-white/70 text-sm mb-2">Event Name</label>
                        <input
                          type="text"
                          value={eventForm.name}
                          onChange={(e) => setEventForm({ ...eventForm, name: e.target.value })}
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
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Instagram Handle (without @)</label>
                        <input
                          type="text"
                          value={eventForm.instagram_handle}
                          onChange={(e) => setEventForm({ ...eventForm, instagram_handle: e.target.value.replace('@', '') })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150"
                          placeholder="eventname2025"
                        />
                        {eventForm.instagram_handle && (
                          <p className="text-xs text-purple-300 mt-2">
                            Link: instagram.com/{eventForm.instagram_handle}
                          </p>
                        )}
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Event Image</label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              setImageFile(file);
                            }
                          }}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-purple-600 file:text-white hover:file:bg-purple-500 file:cursor-pointer"
                        />
                        {imageFile && (
                          <p className="text-xs text-purple-300 mt-2">
                            Selected: {imageFile.name}
                          </p>
                        )}
                        {eventForm.image_url && !imageFile && (
                          <p className="text-xs text-white/50 mt-2">
                            Current image: {eventForm.image_url.substring(0, 50)}...
                          </p>
                        )}
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Color (hex)</label>
                          <input
                            type="text"
                            value={eventForm.color}
                            onChange={(e) => setEventForm({ ...eventForm, color: e.target.value })}
                            className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors duration-150"
                            placeholder="#8b5cf6"
                          />
                        </div>
                        <div>
                          <label className="block text-white/70 text-sm mb-2">Color Preview</label>
                          <div 
                            className="w-full h-[42px] rounded-lg border border-purple-500/30"
                            style={{ backgroundColor: eventForm.color }}
                          ></div>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="submit"
                          disabled={uploading}
                          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-150 ease-out will-change-transform disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {uploading ? 'Uploading...' : editingEvent ? 'Update Event' : 'Create Event'}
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
                            <div className="flex items-center gap-2 mb-2">
                              <div 
                                className="w-4 h-4 rounded-full" 
                                style={{ backgroundColor: event.color || '#8b5cf6' }}
                              ></div>
                              <h3 className="text-lg font-semibold text-white">{event.name}</h3>
                            </div>
                            {event.description && (
                              <p className="text-white/60 text-sm mb-2">{event.description}</p>
                            )}
                            {event.image_url && (
                              <div className="text-xs text-white/50 mb-2">
                                �️ Has image
                              </div>
                            )}
                            <div className="text-xs text-white/40">
                              Created: {new Date(event.created_at).toLocaleDateString()}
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
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                      Manage Team Members
                    </h2>
                    <p className="text-white/60 text-sm mt-1">Add, edit, or remove team members across different domains.</p>
                  </div>
                  <button
                    onClick={() => setShowTeamForm(!showTeamForm)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-150"
                  >
                    {showTeamForm ? '✕ Cancel' : '+ Add Member'}
                  </button>
                </div>

                {/* Team Form */}
                {showTeamForm && (
                  <div className="bg-purple-600/10 border border-purple-500/30 rounded-lg p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      {editingMember ? 'Edit Team Member' : 'Add New Team Member'}
                    </h3>
                    <form onSubmit={handleTeamSubmit} className="space-y-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Name</label>
                        <input
                          type="text"
                          value={teamForm.name}
                          onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Domain</label>
                        <select
                          value={teamForm.domain}
                          onChange={(e) => setTeamForm({ ...teamForm, domain: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          required
                        >
                          <option value="marketing">Marketing</option>
                          <option value="events">Events</option>
                          <option value="creatives">Creatives</option>
                          <option value="web-dev">Web-Dev</option>
                          <option value="logistics">Logistics</option>
                          <option value="finance-registrations">Finance & Registrations</option>
                          <option value="projects-research">Projects & Research</option>
                          <option value="sponsorship-curations">Sponsorship & Curations</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Role</label>
                        <input
                          type="text"
                          value={teamForm.role}
                          onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          placeholder="e.g., Marketing Specialist, Web Developer"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Avatar URL</label>
                        <input
                          type="url"
                          value={teamForm.avatar_url}
                          onChange={(e) => setTeamForm({ ...teamForm, avatar_url: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          placeholder="https://api.dicebear.com/7.x/avataaars/svg?seed=YourName"
                        />
                        <p className="text-xs text-white/50 mt-1">
                          Try: https://api.dicebear.com/7.x/avataaars/svg?seed={teamForm.name.replace(/\s+/g, '')}
                        </p>
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                        >
                          {editingMember ? 'Update Member' : 'Add Member'}
                        </button>
                        {editingMember && (
                          <button
                            type="button"
                            onClick={resetTeamForm}
                            className="px-6 py-2 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all"
                          >
                            Cancel Edit
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}

                {/* Team Members List - Grouped by Domain with Dropdowns */}
                <div className="space-y-3">
                  {teamMembers.length === 0 ? (
                    <div className="bg-pink-600/10 border border-pink-500/20 rounded-lg p-10 text-center">
                      <div className="text-6xl mb-4 opacity-60">👥</div>
                      <p className="text-lg font-semibold text-white/80 mb-2">No Team Members Yet</p>
                      <p className="text-sm text-white/50">Click "Add Member" to add your first team member</p>
                    </div>
                  ) : (
                    (() => {
                      // Group members by domain
                      const domains = [
                        { id: 'marketing', name: 'Marketing' },
                        { id: 'events', name: 'Events' },
                        { id: 'creatives', name: 'Creatives' },
                        { id: 'web-dev', name: 'Web-Dev' },
                        { id: 'logistics', name: 'Logistics' },
                        { id: 'finance-registrations', name: 'Finance & Registrations' },
                        { id: 'projects-research', name: 'Projects & Research' },
                        { id: 'sponsorship-curations', name: 'Sponsorship & Curations' }
                      ];

                      const membersByDomain = domains.map(domain => ({
                        ...domain,
                        members: teamMembers.filter(m => m.domain === domain.id)
                      })).filter(domain => domain.members.length > 0);

                      const toggleDomain = (domainId: string) => {
                        setExpandedDomains(prev => 
                          prev.includes(domainId) 
                            ? prev.filter(id => id !== domainId)
                            : [...prev, domainId]
                        );
                      };

                      return membersByDomain.map((domain) => {
                        const isExpanded = expandedDomains.includes(domain.id);
                        
                        return (
                          <div key={domain.id} className="bg-white/5 border border-purple-500/20 rounded-lg overflow-hidden">
                            {/* Domain Header - Clickable */}
                            <button
                              onClick={() => toggleDomain(domain.id)}
                              className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-purple-300 text-xl transition-transform duration-200" style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                                  ▶
                                </span>
                                <h3 className="text-lg font-bold text-white">
                                  {domain.name}
                                </h3>
                                <span className="text-sm font-normal text-purple-300 bg-purple-600/30 px-2 py-1 rounded-full">
                                  {domain.members.length}
                                </span>
                              </div>
                            </button>
                            
                            {/* Collapsible Content */}
                            {isExpanded && (
                              <div className="px-4 pb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                {domain.members.map((member, index) => (
                                  <div key={member.id} className="bg-black/20 border border-purple-500/10 rounded-lg p-3 hover:bg-black/30 transition-all">
                                    <div className="flex justify-between items-center">
                                      <div className="flex items-center gap-3 flex-1">
                                        <span className="text-white/50 text-sm font-mono w-6">{index + 1}.</span>
                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 p-0.5 flex-shrink-0">
                                          <img
                                            src={member.avatar_url || `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`}
                                            alt={member.name}
                                            className="w-full h-full rounded-full bg-black/20"
                                          />
                                        </div>
                                        <div>
                                          <h4 className="text-base font-semibold text-white">{member.name}</h4>
                                          <p className="text-white/60 text-sm">{member.role}</p>
                                        </div>
                                      </div>
                                      <div className="flex gap-2 ml-4">
                                        <button
                                          onClick={() => handleEditMember(member)}
                                          className="p-2 text-purple-300 hover:text-purple-200 hover:bg-purple-500/20 rounded-lg transition-all"
                                          title="Edit"
                                        >
                                          ✏️
                                        </button>
                                        <button
                                          onClick={() => handleDeleteMember(member.id)}
                                          className="p-2 text-pink-300 hover:text-pink-200 hover:bg-pink-500/20 rounded-lg transition-all"
                                          title="Delete"
                                        >
                                          🗑️
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      });
                    })()
                  )}
                </div>
              </div>
            )}

            {activeTab === "awards" && (
              <div>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                      Manage Awards
                    </h2>
                    <p className="text-white/60 text-sm mt-1">Add, edit, or remove awards and achievements.</p>
                  </div>
                  <button
                    onClick={() => setShowAwardForm(!showAwardForm)}
                    className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-150"
                  >
                    {showAwardForm ? '✕ Cancel' : '+ Add Award'}
                  </button>
                </div>

                {/* Award Form */}
                {showAwardForm && (
                  <div className="bg-purple-600/10 border border-purple-500/30 rounded-lg p-6 mb-6">
                    <h3 className="text-lg font-semibold text-white mb-4">
                      {editingAward ? 'Edit Award' : 'Create New Award'}
                    </h3>
                    <form onSubmit={handleAwardSubmit} className="space-y-4">
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Award Title</label>
                        <input
                          type="text"
                          value={awardForm.title}
                          onChange={(e) => setAwardForm({ ...awardForm, title: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Category</label>
                        <input
                          type="text"
                          value={awardForm.category}
                          onChange={(e) => setAwardForm({ ...awardForm, category: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          placeholder="e.g., Robotics Competition, Research"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Achievement</label>
                        <input
                          type="text"
                          value={awardForm.achievement}
                          onChange={(e) => setAwardForm({ ...awardForm, achievement: e.target.value })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          placeholder="e.g., 1st Place, Winner, Finalist"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-white/70 text-sm mb-2">Year</label>
                        <input
                          type="number"
                          value={awardForm.year}
                          onChange={(e) => setAwardForm({ ...awardForm, year: parseInt(e.target.value) })}
                          className="w-full px-4 py-2 bg-black/40 border border-purple-500/30 rounded-lg text-white focus:outline-none focus:border-purple-500"
                          min="2000"
                          max="2100"
                          required
                        />
                      </div>
                      <div className="flex gap-3">
                        <button
                          type="submit"
                          className="px-6 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-purple-500/30 transition-all"
                        >
                          {editingAward ? 'Update Award' : 'Create Award'}
                        </button>
                        {editingAward && (
                          <button
                            type="button"
                            onClick={resetAwardForm}
                            className="px-6 py-2 bg-white/10 text-white rounded-lg font-semibold hover:bg-white/20 transition-all"
                          >
                            Cancel Edit
                          </button>
                        )}
                      </div>
                    </form>
                  </div>
                )}

                {/* Awards List - Grouped by Year with Dropdowns */}
                <div className="space-y-3">
                  {awards.length === 0 ? (
                    <div className="bg-purple-600/10 border border-purple-500/20 rounded-lg p-10 text-center">
                      <div className="text-6xl mb-4 opacity-60">🏆</div>
                      <p className="text-lg font-semibold text-white/80 mb-2">No Awards Yet</p>
                      <p className="text-sm text-white/50">Click "Add Award" to create your first award</p>
                    </div>
                  ) : (
                    (() => {
                      // Group awards by year
                      const awardsByYear = awards.reduce((acc, award) => {
                        const year = award.year;
                        if (!acc[year]) {
                          acc[year] = [];
                        }
                        acc[year].push(award);
                        return acc;
                      }, {} as Record<number, any[]>);

                      const years = Object.keys(awardsByYear)
                        .map(Number)
                        .sort((a, b) => b - a); // Sort years descending

                      const toggleYear = (year: number) => {
                        setExpandedYears(prev => 
                          prev.includes(year) 
                            ? prev.filter(y => y !== year)
                            : [...prev, year]
                        );
                      };

                      return years.map((year) => {
                        const isExpanded = expandedYears.includes(year);
                        const yearAwards = awardsByYear[year];
                        
                        return (
                          <div key={year} className="bg-white/5 border border-purple-500/20 rounded-lg overflow-hidden">
                            {/* Year Header - Clickable */}
                            <button
                              onClick={() => toggleYear(year)}
                              className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-all"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-purple-300 text-xl transition-transform duration-200" style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0deg)' }}>
                                  ▶
                                </span>
                                <h3 className="text-lg font-bold text-white">
                                  {year}
                                </h3>
                                <span className="text-sm font-normal text-purple-300 bg-purple-600/30 px-2 py-1 rounded-full">
                                  {yearAwards.length}
                                </span>
                              </div>
                            </button>
                            
                            {/* Collapsible Content */}
                            {isExpanded && (
                              <div className="px-4 pb-4 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                {yearAwards.map((award: any, index: number) => (
                                  <div key={award.id} className="bg-black/20 border border-purple-500/10 rounded-lg p-3 hover:bg-black/30 transition-all">
                                    <div className="flex justify-between items-start">
                                      <div className="flex items-start gap-3 flex-1">
                                        <span className="text-white/50 text-sm font-mono w-6 mt-1">{index + 1}.</span>
                                        <div className="flex-1">
                                          <div className="flex items-center gap-2 mb-2">
                                            <span className="px-2 py-1 text-xs font-semibold bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full">
                                              {award.achievement}
                                            </span>
                                          </div>
                                          <h4 className="text-base font-semibold text-white mb-1">{award.title}</h4>
                                          <p className="text-white/60 text-sm">{award.category}</p>
                                        </div>
                                      </div>
                                      <div className="flex gap-2 ml-4">
                                        <button
                                          onClick={() => handleEditAward(award)}
                                          className="p-2 text-purple-300 hover:text-purple-200 hover:bg-purple-500/20 rounded-lg transition-all"
                                          title="Edit"
                                        >
                                          ✏️
                                        </button>
                                        <button
                                          onClick={() => handleDeleteAward(award.id)}
                                          className="p-2 text-pink-300 hover:text-pink-200 hover:bg-pink-500/20 rounded-lg transition-all"
                                          title="Delete"
                                        >
                                          🗑️
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      });
                    })()
                  )}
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
