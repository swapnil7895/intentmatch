import React, { useState } from 'react';
import { 
  Search, Map as MapIcon, MessageSquare, User, Plus, Clock, 
  MapPin, X, Send, Compass, Coffee, Gamepad2, Activity,
  LayoutList
} from 'lucide-react';

// --- MOCK DATA ---
const CATEGORIES = [
  { id: 'all', label: 'All', icon: null },
  { id: 'coffee', label: '☕ Coffee/Food', icon: <Coffee size={16} /> },
  { id: 'gaming', label: '🎮 Gaming', icon: <Gamepad2 size={16} /> },
  { id: 'exploring', label: '🧭 Exploring', icon: <Compass size={16} /> },
  { id: 'sports', label: '⚽ Sports', icon: <Activity size={16} /> },
];

const INITIAL_INTENTS = [
  {
    id: 1,
    activity: 'Heading to the beach in 30 mins \u2013 looking to split a ride.',
    category: 'exploring',
    user: { name: 'Swapnil', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Swapnil' },
    distance: '1.2 km away',
    activeFor: 'Active for 2h',
    expiresIn: '1h 24m'
  },
  {
    id: 2,
    activity: 'Need a 4th player for Valorant right now!',
    category: 'gaming',
    user: { name: 'Alex', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
    distance: 'Online',
    activeFor: 'Active for 15m',
    expiresIn: '45m'
  },
  {
    id: 3,
    activity: 'Grabbing coffee at Blue Bottle downtown, anyone want to join?',
    category: 'coffee',
    user: { name: 'Sam', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sam' },
    distance: '0.5 km away',
    activeFor: 'Active for 5m',
    expiresIn: '2h'
  },
  {
    id: 4,
    activity: 'Pickup basketball at the local park. Need 2 more.',
    category: 'sports',
    user: { name: 'Jordan', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan' },
    distance: '3.0 km away',
    activeFor: 'Active for 1h',
    expiresIn: '3h'
  }
];

const QUICK_TEMPLATES = [
  "☕ Grab a coffee",
  "🎮 Need a 4th player",
  "🧭 Explore local spots",
  "⚽ Play a quick game",
  "🍻 Grab a drink tonight"
];

function App() {
  const [activeTab, setActiveTab] = useState('feed');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [intents, setIntents] = useState(INITIAL_INTENTS);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeChat, setActiveChat] = useState<any>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // New broadcast form state
  const [newActivity, setNewActivity] = useState('');
  const [ttl, setTtl] = useState('1 Hour');

  const filteredIntents = intents.filter(intent => 
    selectedCategory === 'all' || intent.category === selectedCategory
  );

  const handleBroadcast = () => {
    if (!newActivity.trim()) return;
    
    const newIntent = {
      id: Date.now(),
      activity: newActivity,
      category: 'all', // simplify for prototype
      user: { name: 'You', avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=You' },
      distance: 'Here',
      activeFor: 'Just now',
      expiresIn: ttl
    };
    
    setIntents([newIntent, ...intents]);
    setIsCreateModalOpen(false);
    setNewActivity('');
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      
      {/* SIDEBAR (Desktop) / BOTTOM NAV (Mobile) */}
      <nav className="flex flex-col justify-between w-20 md:w-64 bg-slate-900 border-r border-slate-800 shrink-0 z-10 hidden sm:flex">
        <div className="p-4 md:p-6">
          <div className="text-electric-violet font-bold text-2xl mb-10 hidden md:block tracking-tight">Sync<span className="text-neon-emerald">Now</span></div>
          <div className="text-electric-violet font-bold text-2xl mb-10 md:hidden flex justify-center">S<span className="text-neon-emerald">N</span></div>
          
          <div className="space-y-4">
            <NavItem icon={<Search />} label="Discover" active={activeTab === 'feed'} onClick={() => {setActiveTab('feed'); setActiveChat(null);}} />
            <NavItem icon={<Activity />} label="My Broadcasts" active={activeTab === 'my-broadcasts'} onClick={() => {setActiveTab('my-broadcasts'); setActiveChat(null);}} />
            <NavItem icon={<MessageSquare />} label="Messages" active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} />
            <NavItem icon={<User />} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
          </div>
        </div>
        <div className="p-6 hidden md:block">
          <button 
            onClick={() => setIsCreateModalOpen(true)}
            className="w-full bg-electric-violet hover:bg-violet-600 text-white font-semibold py-3 px-4 rounded-xl shadow-[0_0_15px_rgba(124,58,237,0.4)] transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            <span>New Intent</span>
          </button>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        
        {/* DISCOVERY FEED */}
        {activeTab === 'feed' && !activeChat && (
          <div className="flex-1 flex flex-col h-full overflow-hidden">
            {/* Header Area */}
            <header className="p-4 md:p-6 pb-2 border-b border-slate-800 bg-slate-900/80 backdrop-blur-md z-10">
              <div className="flex items-center gap-4 mb-6">
                <button 
                  onClick={() => setIsCreateModalOpen(true)}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-400 text-left py-3.5 px-5 rounded-2xl border border-slate-700 transition-colors shadow-inner flex items-center gap-3"
                >
                  <Search size={18} className="text-electric-violet" />
                  What do you want to do right now?
                </button>
                <div className="flex bg-slate-800 rounded-xl p-1 shrink-0 shadow-inner border border-slate-700">
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-slate-700 text-electric-violet shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <LayoutList size={20} />
                  </button>
                  <button 
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-lg transition-all ${viewMode === 'map' ? 'bg-slate-700 text-electric-violet shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
                  >
                    <MapIcon size={20} />
                  </button>
                </div>
              </div>

              {/* Filter Pills */}
              <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
                {CATEGORIES.map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                      selectedCategory === cat.id 
                        ? 'bg-electric-violet/20 border-electric-violet text-electric-violet shadow-[0_0_10px_rgba(124,58,237,0.2)]' 
                        : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:border-slate-600'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </header>

            {/* Feed Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-slate-950">
              {viewMode === 'map' ? (
                <div className="w-full h-full rounded-2xl bg-slate-800 border border-slate-700 flex flex-col items-center justify-center text-slate-500 shadow-inner">
                  <MapIcon size={48} className="mb-4 opacity-50" />
                  <p className="text-lg font-medium">Map View Placeholder</p>
                  <p className="text-sm">Imagine a beautiful interactive map here.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                  {filteredIntents.map(intent => (
                    <div key={intent.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-lg hover:shadow-electric-violet/10 hover:border-slate-700 transition-all duration-300 flex flex-col relative overflow-hidden group">
                      
                      {/* Active glowing indicator */}
                      <div className="absolute top-0 right-0 w-32 h-32 bg-neon-emerald/5 rounded-full blur-3xl group-hover:bg-neon-emerald/10 transition-all"></div>

                      <div className="flex-1 z-10">
                        <div className="flex items-center gap-2 text-neon-emerald text-xs font-semibold mb-3">
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-emerald opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-emerald"></span>
                          </span>
                          Live now
                        </div>
                        <h3 className="text-xl md:text-2xl font-semibold leading-tight mb-6 text-slate-50">
                          {intent.activity}
                        </h3>
                      </div>
                      
                      <div className="mt-auto pt-4 border-t border-slate-800 z-10">
                        <div className="flex items-center gap-3 mb-4">
                          <img src={intent.user.avatar} alt="avatar" className="w-10 h-10 rounded-full bg-slate-800 ring-2 ring-slate-800" />
                          <div className="flex-1">
                            <div className="font-medium text-slate-200">{intent.user.name}</div>
                            <div className="text-xs text-slate-500 flex items-center gap-1">
                              <MapPin size={10} /> {intent.distance} • {intent.activeFor}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => setActiveChat(intent)}
                          className="w-full bg-slate-800 hover:bg-electric-violet hover:text-white text-electric-violet font-semibold py-3 rounded-xl transition-all duration-300 border border-slate-700 hover:border-transparent flex items-center justify-center gap-2"
                        >
                          Connect
                        </button>
                      </div>
                    </div>
                  ))}
                  
                  {filteredIntents.length === 0 && (
                    <div className="col-span-full py-20 text-center text-slate-500">
                      <p>No active intents in this category.</p>
                      <button 
                        onClick={() => setIsCreateModalOpen(true)}
                        className="mt-4 text-electric-violet hover:underline"
                      >
                        Be the first to broadcast one!
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* CHAT OVERLAY / SPLIT VIEW */}
        {activeChat && (
          <div className="absolute inset-0 z-20 flex bg-slate-950 animate-in fade-in slide-in-from-bottom-4 duration-300">
            {/* Back button area on mobile, could be a split pane on very large screens, but full overlay works best for focus */}
            <div className="flex-1 flex flex-col h-full bg-slate-900">
              
              {/* Chat Header */}
              <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/90 backdrop-blur-md z-10">
                <div className="flex items-center gap-3">
                  <img src={activeChat.user.avatar} alt="avatar" className="w-12 h-12 rounded-full bg-slate-800 border-2 border-slate-700" />
                  <div>
                    <h2 className="font-semibold text-lg">{activeChat.user.name}</h2>
                    <p className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin size={12} /> {activeChat.distance}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setActiveChat(null)}
                  className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Countdown Banner */}
              <div className="bg-electric-violet/10 border-b border-electric-violet/20 py-2 px-6 flex items-center justify-center gap-2 text-electric-violet text-sm font-medium">
                <Clock size={16} className="animate-pulse" />
                This plan expires in {activeChat.expiresIn}
              </div>

              {/* Original Intent Reference */}
              <div className="p-4 md:p-6 pb-2">
                <div className="bg-slate-800/50 border border-slate-700/50 rounded-2xl p-4">
                  <p className="text-slate-300 text-sm">You connected about:</p>
                  <p className="font-medium text-slate-100 mt-1">{activeChat.activity}</p>
                </div>
              </div>

              {/* Chat Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 md:p-6 flex flex-col gap-4">
                {/* Safety Notice */}
                <div className="self-center bg-amber-500/10 border border-amber-500/20 text-amber-500/90 text-xs py-2 px-4 rounded-full flex items-center gap-2 max-w-md text-center">
                  <span>⚠️ For safety, always coordinate to meet in a well-lit, public space.</span>
                </div>

                <div className="flex justify-start">
                  <div className="bg-slate-800 text-slate-200 rounded-2xl rounded-tl-none py-3 px-4 max-w-[80%] shadow-sm">
                    Hey! I'm down for this. Are you still looking?
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-electric-violet text-white rounded-2xl rounded-tr-none py-3 px-4 max-w-[80%] shadow-md">
                    Yes, definitely! Where are you at right now?
                  </div>
                </div>
              </div>

              {/* Chat Input */}
              <div className="p-4 border-t border-slate-800 bg-slate-900">
                <div className="flex items-center gap-2 bg-slate-800 rounded-full p-1 pl-4 border border-slate-700 focus-within:border-electric-violet/50 transition-colors shadow-inner">
                  <input 
                    type="text" 
                    placeholder="Type a message..." 
                    className="flex-1 bg-transparent border-none outline-none text-slate-200 text-sm py-2"
                  />
                  <button className="bg-electric-violet hover:bg-violet-600 text-white p-2.5 rounded-full transition-colors flex items-center justify-center shadow-md">
                    <Send size={16} className="ml-0.5" />
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* CREATE BROADCAST MODAL */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-3xl w-full max-w-lg shadow-2xl flex flex-col max-h-[90vh] animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-4 duration-300">
            
            <div className="flex justify-between items-center p-6 border-b border-slate-800">
              <h2 className="text-xl font-semibold text-slate-100">Create Broadcast</h2>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="p-2 text-slate-400 hover:text-slate-200 hover:bg-slate-800 rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1">
              <textarea 
                value={newActivity}
                onChange={e => setNewActivity(e.target.value)}
                placeholder="Describe your immediate plan..."
                className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-electric-violet/50 focus:ring-1 focus:ring-electric-violet/50 resize-none min-h-[120px] text-lg transition-all"
              />
              
              <div className="mt-6">
                <p className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider">Quick Templates</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_TEMPLATES.map((template, idx) => (
                    <button
                      key={idx}
                      onClick={() => setNewActivity(template)}
                      className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 text-sm py-2 px-4 rounded-full transition-colors whitespace-nowrap"
                    >
                      {template}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm font-medium text-slate-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                  <Clock size={14} /> Time-to-Live (Expiration)
                </p>
                <div className="flex bg-slate-950 border border-slate-800 rounded-xl p-1">
                  {['1 Hour', '3 Hours', 'Tonight'].map(time => (
                    <button
                      key={time}
                      onClick={() => setTtl(time)}
                      className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all ${
                        ttl === time 
                          ? 'bg-slate-800 text-electric-violet shadow-sm' 
                          : 'text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 border-t border-slate-800 bg-slate-900/90 rounded-b-3xl">
              <button 
                onClick={handleBroadcast}
                disabled={!newActivity.trim()}
                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all shadow-lg flex items-center justify-center gap-2 ${
                  newActivity.trim() 
                    ? 'bg-electric-violet hover:bg-violet-600 text-white hover:shadow-[0_0_20px_rgba(124,58,237,0.5)] cursor-pointer' 
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                }`}
              >
                Broadcast Now
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAV */}
      <nav className="sm:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 z-40 flex justify-around p-3 pb-safe">
        <MobileNavItem icon={<Search />} label="Feed" active={activeTab === 'feed'} onClick={() => {setActiveTab('feed'); setActiveChat(null);}} />
        <MobileNavItem icon={<Activity />} label="Broadcasts" active={activeTab === 'my-broadcasts'} onClick={() => {setActiveTab('my-broadcasts'); setActiveChat(null);}} />
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-electric-violet text-white p-3 rounded-full shadow-[0_0_15px_rgba(124,58,237,0.4)] -mt-6 border-4 border-slate-950 flex items-center justify-center"
        >
          <Plus size={24} />
        </button>
        <MobileNavItem icon={<MessageSquare />} label="Messages" active={activeTab === 'messages'} onClick={() => setActiveTab('messages')} />
        <MobileNavItem icon={<User />} label="Profile" active={activeTab === 'profile'} onClick={() => setActiveTab('profile')} />
      </nav>
      
    </div>
  );
}

// Helper Components
function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group ${
        active 
          ? 'bg-electric-violet/10 text-electric-violet font-medium' 
          : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
      }`}
    >
      <div className={`${active ? 'text-electric-violet' : 'text-slate-400 group-hover:text-slate-300'}`}>
        {icon}
      </div>
      <span className="hidden md:block">{label}</span>
    </button>
  );
}

function MobileNavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 p-2 ${
        active ? 'text-electric-violet' : 'text-slate-500 hover:text-slate-300'
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

export default App;
