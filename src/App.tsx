import React, { useState, useEffect, useRef } from "react";

// Mock normalized database structure from automated scrapers
interface Scholarship {
  id: number;
  title: string;
  org: string;
  country: string;
  flag: string;
  region: string;
  degree: string[];
  funding: string;
  field: string;
  deadline: string;
  amountValue: number;
  coverage: string;
  desc: string;
  bullets: string[];
  matchScore: number;
}

const SCHOLARSHIP_DATA: Scholarship[] = [
  {
    id: 1,
    title: "Fulbright Foreign Student Program",
    org: "U.S. Department of State",
    country: "United States",
    flag: "🇺🇸",
    region: "USA",
    degree: ["Master's", "PhD"],
    funding: "Fully Funded",
    field: "STEM Fields",
    deadline: "2026-10-15",
    amountValue: 50000,
    coverage: "Tuition, monthly stipend, airfare, health insurance",
    desc: "Flagship U.S. government exchange program funding graduate study and research at American universities.",
    bullets: [
      "Bachelor's degree completed before enrollment",
      "Minimum 2 years relevant work or academic experience",
      "Strong English proficiency (TOEFL/IELTS required)"
    ],
    matchScore: 98
  },
  {
    id: 2,
    title: "Chevening Scholarships",
    org: "UK Foreign, Commonwealth & Development Office",
    country: "United Kingdom",
    flag: "🇬🇧",
    region: "United Kingdom",
    degree: ["Master's"],
    funding: "Fully Funded",
    field: "All Fields",
    deadline: "2026-11-05",
    amountValue: 45000,
    coverage: "Full tuition, living stipend, travel costs, arrival allowance",
    desc: "UK government's global scholarship program for future leaders to pursue a one-year master's degree.",
    bullets: [
      "Minimum 2 years of work experience required",
      "Must apply to 3 eligible master's courses",
      "Return to home country for minimum 2 years after"
    ],
    matchScore: 92
  },
  {
    id: 3,
    title: "DAAD EPOS Scholarship",
    org: "German Academic Exchange Service",
    country: "Germany",
    flag: "🇩🇪",
    region: "Europe",
    degree: ["Master's", "PhD"],
    funding: "Fully Funded",
    field: "Engineering",
    deadline: "2026-10-31",
    amountValue: 40000,
    coverage: "Monthly stipend, travel allowance, health & study grants",
    desc: "Supports graduate students from developing countries pursuing postgraduate studies in engineering fields.",
    bullets: [
      "Bachelor's degree with above-average grades",
      "At least 2 years professional experience post-degree",
      "Relevance to home country's development goals"
    ],
    matchScore: 85
  }
];

export default function ScholarSphereDashboard() {
  // App States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDegree, setSelectedDegree] = useState("Any");
  const [selectedFunding, setSelectedFunding] = useState("Any");
  const [selectedRegion, setSelectedRegion] = useState("Any");
  const [selectedField, setSelectedField] = useState("Any");
  const [sortBy, setSortBy] = useState("deadline");
  const [savedIds, setSavedIds] = useState<number[]>([]);
  const [activeTab, setActiveTab] = useState("discover");
  
  // Modal / Detail States
  const [selectedScholarship, setSelectedScholarship] = useState<Scholarship | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");

  const searchRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea logic
  useEffect(() => {
    if (searchRef.current) {
      searchRef.current.style.height = "auto";
      searchRef.current.style.height = `${searchRef.current.scrollHeight}px`;
    }
  }, [searchQuery]);

  // Toggle Save List
  const toggleSave = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  // Filter & Sort Pipeline Matching
  const filteredScholarships = SCHOLARSHIP_DATA.filter(item => {
    const matchesSearch = searchQuery === "" || 
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.field.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesDegree = selectedDegree === "Any" || item.degree.includes(selectedDegree);
    const matchesFunding = selectedFunding === "Any" || item.funding === selectedFunding;
    const matchesRegion = selectedRegion === "Any" || item.region === selectedRegion;
    const matchesField = selectedField === "Any" || item.field === selectedField;

    return matchesSearch && matchesDegree && matchesFunding && matchesRegion && matchesField;
  }).sort((a, b) => {
    if (sortBy === "amount") return b.amountValue - a.amountValue;
    return a.deadline.localeCompare(b.deadline);
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 antialiased selection:bg-indigo-500/30 selection:text-white relative pb-20 sm:pb-0">
      
      {/* 1. BACKGROUND GLOW EFFECTS */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:44px_44px] opacity-60"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-[30%] right-[-10%] w-[500px] h-[500px] bg-violet-700/15 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-[20%] w-[450px] h-[450px] bg-amber-500/10 rounded-full blur-[110px]"></div>
      </div>

      {/* 2. TOP STICKY NAVIGATION BAR */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/50 bg-zinc-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                <path d="M12 3L2 8l10 5 8-4.2V15h2V8L12 3z"/>
                <path d="M6 12.5V17c0 1.5 2.7 3 6 3s6-1.5 6-3v-4.5l-6 3-6-3z" opacity="0.7"/>
              </svg>
            </div>
            <span className="font-sans font-extrabold text-white text-lg tracking-tight">
              Scholar<span className="text-indigo-400">Sphere</span>
            </span>
          </a>

          {/* Desktop Nav links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <a href="#browse" className="hover:text-white transition-colors">Browse</a>
            <a href="#pipeline" className="hover:text-white transition-colors">Scraper Pipeline</a>
            <a href="#how" className="hover:text-white transition-colors">How it works</a>
          </nav>

          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/40">
              <span className="w-2 h-2 rounded-full bg-rose-500"></span>
              Saved <span className="text-zinc-500">({savedIds.length})</span>
            </button>
            <a href="#browse" className="text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-200 px-4 py-2 rounded-full transition shadow-md">
              Get Started
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        {/* 3. HERO HERO HERO / INTELLIGENT AI INPUT */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-12 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-4 py-1.5 text-xs text-zinc-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            12,480+ scholarships aggregated · updated hourly by automated bots
          </div>
          
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-[1.1]">
            Every global scholarship,<br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-amber-300 bg-clip-text text-transparent">
              found &amp; verified for you.
            </span>
          </h1>
          
          <p className="mt-5 text-zinc-400 text-base sm:text-lg max-w-2xl mx-auto">
            Our scrapers monitor government portals, universities, and aid organizations in 142 countries around the clock — filtering fully-funded opportunities instantly.
          </p>

          {/* AI Search Box */}
          <div className="mt-10 max-w-2xl mx-auto">
            <div className="flex items-end gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-xl p-3 pl-4 focus-within:border-indigo-500/60 focus-within:ring-1 focus-within:ring-indigo-500/60 transition-all">
              <svg className="w-5 h-5 text-zinc-500 mb-2.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>
              </svg>
              <textarea
                ref={searchRef}
                rows={1}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Try “fully funded PhD in Europe for engineering”..."
                className="flex-1 bg-transparent border-0 outline-none shadow-none ring-0 resize-none text-sm sm:text-base text-white placeholder:text-zinc-600 py-1.5 max-h-32 min-h-[24px]"
              />
              <button className="shrink-0 inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors">
                Search
              </button>
            </div>

            {/* Quick Chips Selection */}
            <div className="mt-4 flex items-center justify-center gap-2 flex-wrap text-xs">
              <span className="text-zinc-600 mr-1">Quick Tags:</span>
              {[
                { label: "🎓 Fully Funded", action: () => setSelectedFunding("Fully Funded") },
                { label: "🔬 PhD", action: () => setSelectedDegree("PhD") },
                { label: "🌍 Europe", action: () => setSelectedRegion("Europe") },
                { label: "⚙️ Engineering", action: () => setSelectedField("Engineering") }
              ].map((chip, idx) => (
                <button
                  key={idx}
                  onClick={chip.action}
                  className="px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-300 hover:text-white hover:border-zinc-700 transition"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 4. MARQUEE DATA FEED PORTALS */}
        <section className="border-y border-zinc-900 bg-zinc-900/10 py-5 overflow-hidden">
          <p className="text-center text-[10px] uppercase tracking-widest text-zinc-600 font-bold mb-3">
            Continuously Monitored Infrastructure Portals
          </p>
          <div className="w-full flex overflow-hidden select-none">
            <div className="flex gap-16 text-zinc-600 font-bold text-sm tracking-wider uppercase whitespace-nowrap animate-[marquee_30s_linear_infinite]">
              <span>Fulbright (US)</span><span>Chevening (UK)</span><span>DAAD (DE)</span><span>Erasmus+ (EU)</span><span>MEXT (JP)</span><span>Rhodes Trust</span><span>Knight-Hennessy</span>
              {/* Duplicate array row loop for clean visual continuous sliding */}
              <span>Fulbright (US)</span><span>Chevening (UK)</span><span>DAAD (DE)</span><span>Erasmus+ (EU)</span><span>MEXT (JP)</span><span>Rhodes Trust</span><span>Knight-Hennessy</span>
            </div>
          </div>
        </section>

        {/* 5. LIVE STATS / METRICS HUB */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { value: "12,480+", label: "Active Listings" },
            { value: "142", label: "Countries Covered" },
            { value: "156", label: "Verified Data Sources" },
            { value: "$4.2B", label: "Total Funding Pool" }
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-zinc-800/80 bg-zinc-900/20 p-5 text-center">
              <p className="text-2xl sm:text-3xl font-black text-white tracking-tight">{stat.value}</p>
              <p className="text-xs text-zinc-500 mt-1">{stat.label}</p>
            </div>
          ))}
        </section>

        {/* 6. REAL-TIME PIPELINE ENGINE OVERVIEW */}
        <section id="pipeline" className="max-w-6xl mx-auto px-4 sm:px-8 pb-12">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
              <h3 className="text-white font-bold text-base flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Live Background Ingestion Pipelines
              </h3>
              <span className="text-xs text-zinc-500">Auto-refreshing · Deadline Accuracy 96%</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { name: "scholarships.gov.us", status: "Synced", width: "w-full", color: "bg-emerald-400", text: "text-emerald-400" },
                { name: "erasmus.ec.europa", status: "412 found", width: "w-[82%]", color: "bg-indigo-400", text: "text-indigo-400" },
                { name: "daad.de", status: "64% ingestion", width: "w-[64%]", color: "bg-amber-400", text: "text-amber-400" },
                { name: "mext.go.jp", status: "Queued", width: "w-[8%]", color: "bg-zinc-600", text: "text-zinc-500" }
              ].map((pipe, idx) => (
                <div key={idx} className="bg-zinc-900/50 p-3.5 rounded-xl border border-zinc-800/40">
                  <div className="flex items-center justify-between text-xs mb-2">
                    <span className="text-zinc-300 font-mono text-[11px]">{pipe.name}</span>
                    <span className={`${pipe.text} text-[11px] font-medium`}>{pipe.status}</span>
                  </div>
                  <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full ${pipe.width} ${pipe.color} rounded-full transition-all duration-500`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. LIVE BROWSE FILTER CONTROLS GRID */}
        <section id="browse" className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
          <div className="flex items-end justify-between flex-wrap gap-4 mb-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">Explore Live Opportunities</h2>
              <p className="text-zinc-500 text-sm mt-1">Cross-referenced records ready for active validation cycles.</p>
            </div>
            
            {/* Sort Selection */}
            <div className="flex items-center gap-2 text-sm bg-zinc-900/60 border border-zinc-800 rounded-xl px-3 py-1.5">
              <span className="text-zinc-500 text-xs">Sort By:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent border-0 text-zinc-200 outline-none text-xs font-medium cursor-pointer"
              >
                <option value="deadline">Deadline: Soonest</option>
                <option value="amount">Funding: Highest</option>
              </select>
            </div>
          </div>

          {/* Filtering Engine Block Layout */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5 bg-zinc-900/20 border border-zinc-800 p-3 rounded-2xl mb-8">
            <select
              value={selectedDegree}
              onChange={(e) => setSelectedDegree(e.target.value)}
              className="bg-zinc-900/80 border border-zinc-800 text-zinc-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500"
            >
              <option value="Any">Degree: Any Level</option>
              <option value="Master's">Master's</option>
              <option value="PhD">PhD</option>
            </select>

            <select
              value={selectedFunding}
              onChange={(e) => setSelectedFunding(e.target.value)}
              className="bg-zinc-900/80 border border-zinc-800 text-zinc-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500"
            >
              <option value="Any">Funding: All Types</option>
              <option value="Fully Funded">Fully Funded</option>
              <option value="Full Tuition">Full Tuition</option>
            </select>

            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="bg-zinc-900/80 border border-zinc-800 text-zinc-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500"
            >
              <option value="Any">Region: Global</option>
              <option value="USA">USA</option>
              <option value="United Kingdom">United Kingdom</option>
              <option value="Europe">Europe</option>
            </select>

            <select
              value={selectedField}
              onChange={(e) => setSelectedField(e.target.value)}
              className="bg-zinc-900/80 border border-zinc-800 text-zinc-300 rounded-xl px-3 py-2 text-xs outline-none focus:border-indigo-500"
            >
              <option value="Any">Field: Any Discipline</option>
              <option value="STEM Fields">STEM Fields</option>
              <option value="Engineering">Engineering</option>
              <option value="All Fields">All Fields</option>
            </select>

            <button
              onClick={() => {
                setSelectedDegree("Any");
                setSelectedFunding("Any");
                setSelectedRegion("Any");
                setSelectedField("Any");
                setSearchQuery("");
              }}
              className="col-span-2 md:col-span-1 text-center justify-center text-xs font-medium text-zinc-400 hover:text-white transition flex items-center gap-1.5 px-3 py-2"
            >
              Clear Filters
            </button>
          </div>

          {/* Cards Dynamic Output Grid */}
          {filteredScholarships.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredScholarships.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setSelectedScholarship(item)}
                  className="group bg-zinc-900/30 border border-zinc-800/80 rounded-2xl p-5 hover:border-zinc-700/80 cursor-pointer transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="text-2xl">{item.flag}</span>
                      <div className="flex gap-1.5">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/10">
                          {item.matchScore}% Match
                        </span>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-zinc-800 text-zinc-400">
                          {item.funding}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-white font-bold text-base group-hover:text-indigo-400 transition-colors line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-zinc-500 text-xs mt-0.5 font-medium">{item.org}</p>
                    
                    <p className="text-zinc-400 text-xs mt-3 line-clamp-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-zinc-800/60 flex items-center justify-between text-xs">
                    <div className="text-zinc-500">
                      Value: <span className="text-white font-semibold">${item.amountValue.toLocaleString()}</span>
                    </div>
                    <div className="text-zinc-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                      End: <span className="text-zinc-300 font-medium">{item.deadline}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-zinc-800 rounded-3xl">
              <span className="text-3xl">🔍</span>
              <p className="text-white font-semibold mt-3">No scholarships matches found</p>
              <p className="text-zinc-500 text-sm mt-1">Try expanding your filter definitions or clearing query filters.</p>
            </div>
          )}
        </section>

        {/* 8. HOW IT WORKS SYSTEM STEPS */}
        <section id="how" className="max-w-6xl mx-auto px-4 sm:px-8 py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">System Operational Design</h2>
            <p className="text-zinc-400 text-sm mt-2 max-w-xl mx-auto">
              Automated processes replace manual indexing routines securely.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: "1. Scraping Workers", desc: "Crawlers process target sites on recurring cron schedules to capture structured document hierarchies." },
              { title: "2. AI Processing Layers", desc: "Large Language Models normalize attributes, classify schema categories, and clear out duplicate indexes." },
              { title: "3. Direct Search Ingestion", desc: "Verified system structures write directly to indexing records with validation intervals checking endpoints daily." }
            ].map((step, i) => (
              <div key={i} className="bg-zinc-900/20 border border-zinc-800/80 p-6 rounded-2xl">
                <h4 className="text-white font-bold text-base mb-2">{step.title}</h4>
                <p className="text-zinc-500 text-xs leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 9. PREMIUM ALERT CALL TO ACTION FORM */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 pb-24">
          <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-indigo-950/20 via-zinc-900/40 to-transparent p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">Never miss a matching deadline</h3>
              <p className="text-zinc-400 text-xs sm:text-sm mt-1.5 max-w-md">
                Get a clean, automated summary digest matching your direct requirements pushed to your inbox.
              </p>
            </div>
            <form 
              onSubmit={(e) => { e.preventDefault(); setIsSubscribed(true); }}
              className="flex w-full md:w-auto gap-2"
            >
              <input
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Enter email address"
                className="flex-1 md:w-64 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-white placeholder:text-zinc-600 outline-none focus:border-indigo-500"
              />
              <button 
                type="submit"
                className="bg-white text-zinc-950 font-bold text-xs rounded-xl px-5 py-2.5 hover:bg-zinc-200 transition"
              >
                {isSubscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* 10. SYSTEM STRUCTURAL FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950/40 text-xs text-zinc-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-white font-bold text-sm tracking-tight">ScholarSphere</span>
            <p className="mt-3 text-zinc-600 leading-relaxed">
              Automated data tracking pipelines for tracking global university metrics safely.
            </p>
          </div>
          {["Product", "Resources", "Legal"].map((title, idx) => (
            <div key={idx}>
              <p className="text-zinc-300 font-semibold mb-3">{title}</p>
              <ul className="space-y-2 font-medium">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">API Endpoints</a></li>
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-6 border-t border-zinc-900/60 flex flex-wrap items-center justify-between gap-3 text-[11px]">
          <p>© 2026 ScholarSphere. Processed syncing completed 14 minutes ago.</p>
          <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span> All engines operational
          </span>
        </div>
      </footer>

      {/* 11. DETAILED EXPANSION INTERACTIVE MODAL COMPONENT */}
      {selectedScholarship && (
        <div 
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={() => setSelectedScholarship(null)}
        >
          <div 
            className="bg-zinc-900 border border-zinc-800 w-full max-w-xl rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedScholarship(null)}
              className="absolute top-4 right-4 text-zinc-500 hover:text-white font-bold p-1"
            >
              ✕
            </button>
            <div className="flex items-center gap-2 text-2xl mb-2">
              {selectedScholarship.flag}
              <span className="text-xs font-bold uppercase bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded border border-indigo-500/20">
                {selectedScholarship.funding}
              </span>
            </div>
            <h3 className="text-white font-extrabold text-xl tracking-tight">{selectedScholarship.title}</h3>
            <p className="text-zinc-400 text-xs font-medium">{selectedScholarship.org}</p>
            
            <div className="mt-4 bg-zinc-950 p-4 rounded-xl border border-zinc-800/60 space-y-2 text-xs">
              <p className="text-zinc-300 leading-relaxed">{selectedScholarship.desc}</p>
              <div className="pt-2 border-t border-zinc-800/80">
                <p className="text-zinc-400 font-bold mb-1">Normalized Eligibility Fields:</p>
                <ul className="list-disc pl-4 space-y-1 text-zinc-500">
                  {selectedScholarship.bullets.map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 pt-3 border-t border-zinc-800/80">
              <span className="text-xs text-zinc-500">
                Deadline: <strong className="text-zinc-200">{selectedScholarship.deadline}</strong>
              </span>
              <div className="flex gap-2">
                <button 
                  onClick={(e) => toggleSave(selectedScholarship.id, e)}
                  className="px-4 py-2 border border-zinc-800 rounded-xl text-xs font-medium hover:bg-zinc-800 transition text-white"
                >
                  {savedIds.includes(selectedScholarship.id) ? "Saved ✓" : "Save Option"}
                </button>
                <a 
                  href="#apply" 
                  onClick={() => alert("Redirecting application route layer...")}
                  className="px-4 py-2 bg-indigo-500 text-white rounded-xl text-xs font-bold hover:bg-indigo-600 transition"
                >
                  Apply Directly
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 12. RESPONSIVE MOBILE HANDHELD NAVIGATION DOCK */}
      <nav className="sm:hidden fixed bottom-0 inset-x-0 z-40 bg-zinc-950/95 border-t border-zinc-800/80 flex items-center justify-around py-2.5">
        {[
          { id: "discover", label: "Discover", icon: "🔍" },
          { id: "saved", label: `Saved (${savedIds.length})`, icon: "🖤" },
          { id: "alerts", label: "Alerts", icon: "🔔" }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => {
              setActiveTab(tab.id);
              if (tab.id === "discover") window.location.href = "#browse";
            }}
            className={`flex flex-col items-center gap-0.5 text-[10px] font-bold tracking-wide transition-all ${activeTab === tab.id ? "text-indigo-400 scale-105" : "text-zinc-500"}`}
          >
            <span className="text-base">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </nav>

    </div>
  );
}