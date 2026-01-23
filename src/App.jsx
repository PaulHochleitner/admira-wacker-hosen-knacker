import React, { useState, useEffect } from "react";

const formations = {
  "3-1-4-2": [{ pos: "ST", x: "40%", y: "15%" }, { pos: "ST", x: "60%", y: "15%" }, { pos: "LM", x: "15%", y: "38%" }, { pos: "ZM", x: "40%", y: "40%" }, { pos: "ZM", x: "60%", y: "40%" }, { pos: "RM", x: "85%", y: "38%" }, { pos: "ZDM", x: "50%", y: "55%" }, { pos: "IV", x: "30%", y: "75%" }, { pos: "IV", x: "50%", y: "78%" }, { pos: "IV", x: "70%", y: "75%" }, { pos: "TW", x: "50%", y: "88%" }],
  "3-4-1-2": [{ pos: "ST", x: "40%", y: "15%" }, { pos: "ST", x: "60%", y: "15%" }, { pos: "ZOM", x: "50%", y: "32%" }, { pos: "LM", x: "15%", y: "45%" }, { pos: "ZM", x: "40%", y: "48%" }, { pos: "ZM", x: "60%", y: "48%" }, { pos: "RM", x: "85%", y: "45%" }, { pos: "IV", x: "30%", y: "75%" }, { pos: "IV", x: "50%", y: "78%" }, { pos: "IV", x: "70%", y: "75%" }, { pos: "TW", x: "50%", y: "88%" }],
  "3-4-3": [{ pos: "LF", x: "20%", y: "18%" }, { pos: "ST", x: "50%", y: "15%" }, { pos: "RF", x: "80%", y: "18%" }, { pos: "LM", x: "15%", y: "45%" }, { pos: "ZM", x: "40%", y: "48%" }, { pos: "ZM", x: "60%", y: "48%" }, { pos: "RM", x: "85%", y: "45%" }, { pos: "IV", x: "30%", y: "75%" }, { pos: "IV", x: "50%", y: "78%" }, { pos: "IV", x: "70%", y: "75%" }, { pos: "TW", x: "50%", y: "88%" }],
  "3-5-2": [{ pos: "ST", x: "40%", y: "15%" }, { pos: "ST", x: "60%", y: "15%" }, { pos: "LM", x: "15%", y: "40%" }, { pos: "ZM", x: "35%", y: "45%" }, { pos: "ZOM", x: "50%", y: "35%" }, { pos: "ZM", x: "65%", y: "45%" }, { pos: "RM", x: "85%", y: "40%" }, { pos: "IV", x: "30%", y: "75%" }, { pos: "IV", x: "50%", y: "78%" }, { pos: "IV", x: "70%", y: "75%" }, { pos: "TW", x: "50%", y: "88%" }],
  "4-1-4-1": [{ pos: "ST", x: "50%", y: "15%" }, { pos: "LM", x: "15%", y: "38%" }, { pos: "ZM", x: "40%", y: "40%" }, { pos: "ZM", x: "60%", y: "40%" }, { pos: "RM", x: "85%", y: "38%" }, { pos: "ZDM", x: "50%", y: "55%" }, { pos: "LV", x: "18%", y: "68%" }, { pos: "IV", x: "40%", y: "75%" }, { pos: "IV", x: "60%", y: "75%" }, { pos: "RV", x: "82%", y: "68%" }, { pos: "TW", x: "50%", y: "88%" }],
  "4-2-3-1": [{ pos: "ST", x: "50%", y: "15%" }, { pos: "LM", x: "20%", y: "32%" }, { pos: "ZOM", x: "50%", y: "32%" }, { pos: "RM", x: "80%", y: "32%" }, { pos: "ZDM", x: "38%", y: "52%" }, { pos: "ZDM", x: "62%", y: "52%" }, { pos: "LV", x: "18%", y: "68%" }, { pos: "IV", x: "40%", y: "75%" }, { pos: "IV", x: "60%", y: "75%" }, { pos: "RV", x: "82%", y: "68%" }, { pos: "TW", x: "50%", y: "88%" }],
  "4-4-2": [{ pos: "ST", x: "40%", y: "15%" }, { pos: "ST", x: "60%", y: "15%" }, { pos: "LM", x: "15%", y: "42%" }, { pos: "ZM", x: "40%", y: "45%" }, { pos: "ZM", x: "60%", y: "45%" }, { pos: "RM", x: "85%", y: "42%" }, { pos: "LV", x: "18%", y: "68%" }, { pos: "IV", x: "40%", y: "75%" }, { pos: "IV", x: "60%", y: "75%" }, { pos: "RV", x: "82%", y: "68%" }, { pos: "TW", x: "50%", y: "88%" }],
  "4-2-4": [{ pos: "LF", x: "20%", y: "18%" }, { pos: "ST", x: "42%", y: "15%" }, { pos: "ST", x: "58%", y: "15%" }, { pos: "RF", x: "80%", y: "18%" }, { pos: "ZM", x: "40%", y: "45%" }, { pos: "ZM", x: "60%", y: "45%" }, { pos: "LV", x: "18%", y: "68%" }, { pos: "IV", x: "40%", y: "75%" }, { pos: "IV", x: "60%", y: "75%" }, { pos: "RV", x: "82%", y: "68%" }, { pos: "TW", x: "50%", y: "88%" }],
  "4-3-3": [{ pos: "LF", x: "20%", y: "22%" }, { pos: "ST", x: "50%", y: "15%" }, { pos: "RF", x: "80%", y: "22%" }, { pos: "ZM", x: "28%", y: "42%" }, { pos: "ZDM", x: "50%", y: "45%" }, { pos: "ZM", x: "72%", y: "42%" }, { pos: "LV", x: "18%", y: "68%" }, { pos: "IV", x: "40%", y: "75%" }, { pos: "IV", x: "60%", y: "75%" }, { pos: "RV", x: "82%", y: "68%" }, { pos: "TW", x: "50%", y: "88%" }],
  "4-5-1": [{ pos: "ST", x: "50%", y: "15%" }, { pos: "LM", x: "15%", y: "35%" }, { pos: "ZM", x: "35%", y: "42%" }, { pos: "ZDM", x: "50%", y: "45%" }, { pos: "ZM", x: "65%", y: "42%" }, { pos: "RM", x: "85%", y: "35%" }, { pos: "LV", x: "18%", y: "68%" }, { pos: "IV", x: "40%", y: "75%" }, { pos: "IV", x: "60%", y: "75%" }, { pos: "RV", x: "82%", y: "68%" }, { pos: "TW", x: "50%", y: "88%" }],
  "5-2-3": [{ pos: "LF", x: "20%", y: "20%" }, { pos: "ST", x: "50%", y: "15%" }, { pos: "RF", x: "80%", y: "20%" }, { pos: "ZM", x: "40%", y: "48%" }, { pos: "ZM", x: "60%", y: "48%" }, { pos: "LV", x: "15%", y: "62%" }, { pos: "IV", x: "32%", y: "75%" }, { pos: "IV", x: "50%", y: "78%" }, { pos: "IV", x: "68%", y: "75%" }, { pos: "RV", x: "85%", y: "62%" }, { pos: "TW", x: "50%", y: "88%" }],
  "5-4-1": [{ pos: "ST", x: "50%", y: "15%" }, { pos: "LM", x: "15%", y: "42%" }, { pos: "ZM", x: "40%", y: "45%" }, { pos: "ZM", x: "60%", y: "45%" }, { pos: "RM", x: "85%", y: "42%" }, { pos: "LV", x: "15%", y: "62%" }, { pos: "IV", x: "32%", y: "75%" }, { pos: "IV", x: "50%", y: "78%" }, { pos: "IV", x: "68%", y: "75%" }, { pos: "RV", x: "85%", y: "62%" }, { pos: "TW", x: "50%", y: "88%" }]
};

const allowedPositions = ["TW", "IV", "RV", "LV", "ZM", "ZDM", "ZOM", "RM", "LM", "RF", "LF", "ST"];
const posOrder = allowedPositions.reduce((acc, pos, i) => ({ ...acc, [pos]: i }), {});

const statusOptions = [
  { value: "stamm", label: "Stamm", color: "bg-green-500/20 text-green-400 border-green-500/40" },
  { value: "supersub", label: "SuperSub", color: "bg-purple-500/20 text-purple-400 border-purple-500/40" },
  { value: "backup", label: "Backup", color: "bg-blue-500/20 text-blue-400 border-blue-500/40" },
  { value: "transferliste", label: "Transferliste", color: "bg-red-500/20 text-red-400 border-red-500/40" },
  { value: "leihliste", label: "Leihliste", color: "bg-orange-500/20 text-orange-400 border-orange-500/40" },
  { value: "Kaufziel", label: "Kaufziel", color: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40"}
];

export default function App() {
  const [players, setPlayers] = useState(() => {
    const saved = localStorage.getItem("lc_players");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map(p => ({
        ...p,
        statuses: p.statuses || (p.status === "current" ? ["stamm"] : [])
      }));
    }
    return [];
  });
  const [tactics, setTactics] = useState(() => JSON.parse(localStorage.getItem("lc_tactics")) || [
    { id: 1, name: "Saison 25/26", formation: "4-3-3", lineup: {}, bench: Array(9).fill(""), notes: "Standardtaktik" }
  ]);
  const [matches, setMatches] = useState(() => JSON.parse(localStorage.getItem("lc_matches")) || []);
  const [activeTacticId, setActiveTacticId] = useState(() => JSON.parse(localStorage.getItem("lc_activeTacticId")) || 1);
  const [tab, setTab] = useState("lineup");
  const [showModal, setShowModal] = useState(false);
  const [showMatchModal, setShowMatchModal] = useState(false);
  const [editingPlayerId, setEditingPlayerId] = useState(null);
  const [editingMatchId, setEditingMatchId] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");

  const [newPlayer, setNewPlayer] = useState({ name: "", age: "", salary: "", pos1: "IV", pos2: "", nation: "", number: "", rating: "", statuses: [], notes: "" });
  const [newMatch, setNewMatch] = useState({ date: "", homeTeam: "Leicester City", homeLogo: "https://upload.wikimedia.org/wikipedia/en/6/63/Leicester02.png", awayTeam: "", awayLogo: "", score: "- : -", competition: "Premier League", bgImage: "" });

  useEffect(() => { localStorage.setItem("lc_players", JSON.stringify(players)); }, [players]);
  useEffect(() => { localStorage.setItem("lc_tactics", JSON.stringify(tactics)); }, [tactics]);
  useEffect(() => { localStorage.setItem("lc_matches", JSON.stringify(matches)); }, [matches]);
  useEffect(() => { localStorage.setItem("lc_activeTacticId", JSON.stringify(activeTacticId)); }, [activeTacticId]);

  const activeTactic = tactics.find(t => t.id === activeTacticId) || tactics[0];

  const usedInCurrentTactic = new Set([
    ...Object.values(activeTactic.lineup),
    ...activeTactic.bench
  ].filter(name => name && name !== ""));

  const updateActiveTactic = (field, value) => {
    setTactics(tactics.map(t => t.id === activeTacticId ? { ...t, [field]: value } : t));
  };

  const addTactic = () => {
    const name = prompt("Name der Taktik:");
    if (name) {
      const newT = { id: Date.now(), name, formation: "4-3-3", lineup: {}, bench: Array(9).fill(""), notes: "" };
      setTactics([...tactics, newT]);
      setActiveTacticId(newT.id);
    }
  };

  const deleteActiveTactic = () => {
    if (tactics.length <= 1) return;
    if (window.confirm("Taktik löschen?")) {
      const newTactics = tactics.filter(t => t.id !== activeTacticId);
      setTactics(newTactics);
      setActiveTacticId(newTactics[0].id);
    }
  };

  const openEditModal = (player) => {
    setNewPlayer({ ...player, pos2: player.pos2 || "", statuses: player.statuses || [], notes: player.notes || "" });
    setEditingPlayerId(player.id);
    setShowModal(true);
  };

  const toggleStatus = (statusValue) => {
    const current = newPlayer.statuses || [];
    if (current.includes(statusValue)) {
      setNewPlayer({ ...newPlayer, statuses: current.filter(s => s !== statusValue) });
    } else {
      setNewPlayer({ ...newPlayer, statuses: [...current, statusValue] });
    }
  };

  const handleSavePlayer = (e) => {
    e.preventDefault();
    if (editingPlayerId) {
      setPlayers(players.map(p => p.id === editingPlayerId ? { ...newPlayer, id: editingPlayerId } : p));
    } else {
      setPlayers([...players, { ...newPlayer, id: Date.now() }]);
    }
    setShowModal(false);
    setEditingPlayerId(null);
    setNewPlayer({ name: "", age: "", salary: "", pos1: "IV", pos2: "", nation: "", number: "", rating: "", statuses: [], notes: "" });
  };

  const handleSaveMatch = (e) => {
    e.preventDefault();
    if (editingMatchId) {
      setMatches(matches.map(m => m.id === editingMatchId ? { ...newMatch, id: editingMatchId } : m));
    } else {
      setMatches([...matches, { ...newMatch, id: Date.now() }]);
    }
    setShowMatchModal(false);
    setEditingMatchId(null);
    setNewMatch({ date: "", homeTeam: "Leicester City", homeLogo: "https://upload.wikimedia.org/wikipedia/en/6/63/Leicester02.png", awayTeam: "", awayLogo: "", score: "- : -", competition: "Premier League", bgImage: "" });
  };

  const getFilteredPlayers = () => {
    if (filterStatus === "all") return players;
    if (filterStatus === "none") return players.filter(p => !p.statuses || p.statuses.length === 0);
    return players.filter(p => p.statuses && p.statuses.includes(filterStatus));
  };

  const isBackgroundCompetition = (competition = "") => {
    const comp = competition.toLowerCase();
    return (
      comp.includes("champions league") ||
      comp.includes("ucl") ||
      comp.includes("europa league") ||
      comp.includes("uel") ||
      comp.includes("conference league") ||
      comp.includes("uecl") ||
      comp.includes("fa cup") ||
      comp.includes("carabao cup") ||
      comp.includes("efl championship") ||
      comp.includes("championship") ||
      comp.includes("premier league") ||
      comp.includes("epl")
    );
  };

  const renderPlayerTable = (playerList) => (
    <div className="mb-10">
      <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-white/10 rounded-2xl mb-2 text-[10px] uppercase font-bold text-gray-400">
        <div className="col-span-2">Name</div>
        <div className="text-center">Pos</div>
        <div className="text-center">Rat.</div>
        <div className="text-center">Alt.</div>
        <div className="text-center">Nat.</div>
        <div className="text-center">Nr.</div>
        <div className="text-center">Gehalt</div>
        <div className="col-span-2">Notizen</div>
        <div className="col-span-2 text-right">Aktion</div>
      </div>
      <div className="flex flex-col gap-1">
        {playerList.sort((a, b) => posOrder[a.pos1] - posOrder[b.pos1]).map((p) => (
          <div key={p.id} className="grid grid-cols-12 gap-4 px-6 py-3 bg-white/5 border border-white/5 rounded-xl items-center text-sm hover:bg-white/10 transition-all">
            <div className="col-span-2 flex flex-col gap-1">
              <span className="font-bold">{p.name}</span>
              <div className="flex flex-wrap gap-1">
                {p.statuses && p.statuses.map(status => {
                  const statusConfig = statusOptions.find(s => s.value === status);
                  return statusConfig ? (
                    <span key={status} className={`text-[8px] px-1.5 py-0.5 rounded border ${statusConfig.color} uppercase font-bold`}>
                      {statusConfig.label}
                    </span>
                  ) : null;
                })}
              </div>
            </div>
            <div className="text-center flex flex-col leading-tight">
                <span className="text-blue-400 font-bold">{p.pos1}</span>
                {p.pos2 && <span className="text-[10px] opacity-40">{p.pos2}</span>}
            </div>
            <div className="text-center text-cyan-400 font-bold">{p.rating}</div>
            <div className="text-center">{p.age}</div>
            <div className="text-center uppercase">{p.nation.slice(0,3)}</div>
            <div className="text-center font-mono">#{p.number}</div>
            <div className="text-center text-emerald-400 text-mg">{p.salary}</div>
            <div className="col-span-2 text-[16px] text-gray-400 italic truncate" title={p.notes}>{p.notes}</div>
            <div className="col-span-2 flex justify-end gap-2">
              <button onClick={() => openEditModal(p)} className="bg-white/10 hover:bg-yellow-500/40 p-2 rounded-lg text-xs">✎</button>
              <button onClick={() => { if(window.confirm("Löschen?")) setPlayers(players.filter(pl => pl.id !== p.id)) }} className="bg-red-500/20 hover:bg-red-500 p-2 rounded-lg text-xs">✖</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const availablePlayers = players.filter(p => p.statuses && p.statuses.length > 0);

  return (
    <div className="min-h-screen bg-[#020617] text-white font-sans p-6 overflow-hidden relative">
      <style>{`
        @keyframes scan { 0% { top: -10%; } 100% { top: 110%; } }
        .pitch-scan { position: absolute; left: 0; width: 100%; height: 80px; background: linear-gradient(to bottom, transparent, rgba(34, 211, 238, 0.1), transparent); animation: scan 8s linear infinite; pointer-events: none; z-index: 5;}
        @keyframes uel-dash { to { stroke-dashoffset: 0; } }
        @keyframes uel-glow { 0%, 100% { filter: drop-shadow(0 0 5px #ff8000) brightness(1); } 50% { filter: drop-shadow(0 0 15px #ff8000) brightness(1.5); } }
        @keyframes uecl-energy { 0% { transform: translateY(-100%); opacity: 0; } 50% { opacity: 0.8; } 100% { transform: translateY(100%); opacity: 0; } }
        @keyframes ucl-pulse { 0%, 100% { opacity: 0.4; transform: scale(1); filter: blur(1px); } 50% { opacity: 1; transform: scale(1.6); filter: blur(0px); } }
        @keyframes ucl-rotate { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes ucl-twinkle { 0%, 100% { opacity: 0.35; } 50% { opacity: 1; } }
        @keyframes facup-ribbon { 0% { transform: translateX(-10%) skewX(-8deg); opacity: 0.2; } 50% { opacity: 0.6; } 100% { transform: translateX(10%) skewX(-8deg); opacity: 0.2; } }
        @keyframes facup-glint { 0%, 100% { opacity: 0; } 50% { opacity: 0.7; } }
        @keyframes shine-sweep { 0% { transform: translateX(-120%) skewX(-12deg); opacity: 0; } 30% { opacity: 0.8; } 100% { transform: translateX(120%) skewX(-12deg); opacity: 0; } }
        @keyframes aura-pulse { 0%, 100% { opacity: 0.25; transform: scale(0.98); } 50% { opacity: 0.8; transform: scale(1.02); } }
        @keyframes star-glint { 0%, 100% { opacity: 0.2; transform: scale(0.7); } 50% { opacity: 1; transform: scale(1.2); } }
        @keyframes ucl-neon { 0%, 100% { opacity: 0.45; filter: drop-shadow(0 0 10px rgba(120,150,255,0.6)); } 50% { opacity: 0.9; filter: drop-shadow(0 0 20px rgba(170,95,255,0.8)); } }
        @keyframes ucl-lines { 0% { transform: translateX(-25%); opacity: 0; } 30% { opacity: 0.6; } 100% { transform: translateX(25%); opacity: 0; } }
        @keyframes spark-fly { 0% { transform: translateY(0) translateX(0) scale(2); opacity: 1; } 100% { transform: translateY(-160px) translateX(60px) scale(0); opacity: 0; } }
        .spark { position: absolute; width: 4px; height: 4px; background: white; border-radius: 50%; pointer-events: none; }
      `}</style>

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,#1e3a8a_0%,#020617_100%)] opacity-30 pointer-events-none" />

      <nav className="relative z-10 flex items-center justify-between px-10 py-5 mb-8 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
        <h1 className="text-xl font-black italic tracking-tighter text-cyan-400 uppercase">Leicester City Tool</h1>
        <div className="flex gap-10 text-xs font-bold uppercase tracking-widest">
          <span onClick={() => setTab("lineup")} className={`cursor-pointer ${tab === "lineup" ? "text-cyan-400" : "opacity-50"}`}>Team</span>
          <span onClick={() => setTab("players")} className={`cursor-pointer ${tab === "players" ? "text-cyan-400" : "opacity-50"}`}>Kader & Planung</span>
          <span onClick={() => setTab("matches")} className={`cursor-pointer ${tab === "matches" ? "text-cyan-400" : "opacity-50"}`}>Matchdays</span>
        </div>
      </nav>

      {tab === "lineup" && (
        <div className="relative z-10 grid grid-cols-12 gap-6 h-[calc(100vh-160px)]">
          <div className="col-span-6 bg-emerald-900/30 rounded-[40px] border-2 border-white/20 backdrop-blur-md relative overflow-hidden shadow-[inset_0_0_50px_rgba(0,0,0,0.5)]">
            <div className="pitch-scan" />
            
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute inset-4 border border-cyan-400/40 rounded-xl shadow-[0_0_15px_rgba(34,211,238,0.2)]" />
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-cyan-400/40 shadow-[0_0_10px_rgba(34,211,238,0.3)]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-cyan-400/40 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.2)]" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-cyan-400/60 rounded-full" />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-64 h-28 border border-cyan-400/30 shadow-[0_0_8px_rgba(34,211,238,0.1)]" />
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-10 border border-cyan-400/30" />
                <div className="absolute top-24 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400/60 rounded-full" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-64 h-28 border border-cyan-400/30 shadow-[0_0_8px_rgba(34,211,238,0.1)]" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-32 h-10 border border-cyan-400/30" />
                <div className="absolute bottom-24 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-cyan-400/60 rounded-full" />
            </div>

            <div className="absolute top-6 right-8 z-20">
              <select className="bg-black/80 border border-cyan-400/50 rounded-xl text-xs px-3 py-2 text-cyan-400 font-black uppercase outline-none"
                value={activeTactic.formation} onChange={(e) => updateActiveTactic("formation", e.target.value)}>
                {Object.keys(formations).map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>

            {formations[activeTactic.formation]?.map((slot, i) => {
              const selectedPlayerName = activeTactic.lineup[i];
              const playerObj = players.find(p => p.name === selectedPlayerName);
              return (
                <div key={i} className="absolute transition-all duration-700 z-10" style={{ left: slot.x, top: slot.y, transform: "translate(-50%, -50%)" }}>
                  <div className="flex flex-col items-center">
                    <div className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center text-xl font-black shadow-lg transition-all ${playerObj ? "bg-cyan-500 border-white text-black shadow-cyan-500/50" : "bg-blue-900/40 border-cyan-400/50 text-cyan-400"}`}>
                      {playerObj ? playerObj.number : slot.pos}
                    </div>
                    <select className="mt-2 bg-white text-black text-[10px] font-black rounded-lg px-2 py-1.5 w-32 outline-none text-center shadow-2xl appearance-none"
                      value={selectedPlayerName || ""} onChange={(e) => updateActiveTactic("lineup", { ...activeTactic.lineup, [i]: e.target.value })}>
                      <option value="">- WÄHLEN -</option>
                      {availablePlayers.map(p => {
                        if (usedInCurrentTactic.has(p.name) && p.name !== selectedPlayerName) return null;
                        return <option key={p.id} value={p.name}>{p.name.toUpperCase()}</option>;
                      })}
                    </select>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="col-span-2 flex flex-col gap-3 p-4 bg-white/5 rounded-[40px] border border-white/10 overflow-y-auto scrollbar-hide">
            <p className="text-[10px] uppercase text-center font-bold text-cyan-400 mb-2">Bench</p>
            {activeTactic.bench.map((player, idx) => (
              <select key={idx} className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-xs outline-none font-bold" value={player}
                onChange={(e) => {
                  const newB = [...activeTactic.bench]; newB[idx] = e.target.value;
                  updateActiveTactic("bench", newB);
                }}>
                <option value="">Leer</option>
                {availablePlayers.map(p => {
                  if (usedInCurrentTactic.has(p.name) && p.name !== player) return null;
                  return <option key={p.id} value={p.name}>{p.name}</option>;
                })}
              </select>
            ))}
          </div>

          <div className="col-span-4 flex flex-col gap-6">
            <div className="flex-[1.2] bg-gradient-to-br from-blue-900/40 to-black rounded-[40px] border border-blue-400/20 flex flex-col items-center justify-center p-6 shadow-2xl">
              <img src="/leicester.png" alt="Logo" className="w-24 drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]" />
              <h2 className="mt-4 text-xl font-black italic text-yellow-400 uppercase tracking-tighter text-center">The Foxes</h2>
            </div>

            <div className="h-32 bg-white/5 rounded-[40px] border border-white/10 p-5">
              <div className="flex justify-between items-center mb-3 text-[10px] font-bold uppercase text-gray-400">
                <span>Tactics Manager</span>
                <div className="flex gap-2">
                  <button onClick={deleteActiveTactic} className="bg-red-500 hover:bg-red-600 text-white w-8 h-8 rounded-full font-bold shadow-lg">-</button>
                  <button onClick={addTactic} className="bg-cyan-500 hover:bg-cyan-600 text-black w-8 h-8 rounded-full font-bold shadow-lg">+</button>
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {tactics.map(t => (
                  <button key={t.id} onClick={() => setActiveTacticId(t.id)} className={`px-6 py-3 rounded-2xl text-[10px] font-black whitespace-nowrap transition-all ${activeTacticId === t.id ? 'bg-cyan-500 text-black shadow-xl scale-105' : 'bg-white/10 opacity-50'}`}>
                    {t.name.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-40 bg-black/40 rounded-[40px] border border-white/10 p-5">
              <span className="text-[10px] font-bold uppercase text-gray-400 block mb-2 tracking-widest">Tactical Notes</span>
              <textarea className="w-full h-[80%] bg-transparent resize-none outline-none text-sm text-cyan-100 font-medium" placeholder="Notizen..." value={activeTactic.notes}
                onChange={(e) => updateActiveTactic("notes", e.target.value)} />
            </div>
          </div>
        </div>
      )}

      {tab === "players" && (
        <div className="relative z-10 bg-white/5 backdrop-blur-md rounded-[40px] border border-white/10 p-10 h-[calc(100vh-160px)] flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-black italic uppercase text-cyan-400">Kader & Planung</h2>
            <button onClick={() => { setEditingPlayerId(null); setShowModal(true); }} className="bg-cyan-500 text-black font-black px-8 py-3 rounded-2xl uppercase text-xs tracking-widest shadow-lg">+ Neuen Spieler</button>
          </div>
          
          <div className="flex gap-2 mb-6 flex-wrap">
            <button onClick={() => setFilterStatus("all")} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${filterStatus === "all" ? "bg-cyan-500 text-black" : "bg-white/10"}`}>
              Alle
            </button>
            {statusOptions.map(status => (
              <button key={status.value} onClick={() => setFilterStatus(status.value)} className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${filterStatus === status.value ? status.color : "bg-white/5 border-white/10"}`}>
                {status.label}
              </button>
            ))}
            <button onClick={() => setFilterStatus("none")} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${filterStatus === "none" ? "bg-gray-500 text-black" : "bg-white/10"}`}>
              Ohne Status
            </button>
          </div>

          <div className="flex-1 overflow-y-auto pr-4 scrollbar-hide">
            {renderPlayerTable(getFilteredPlayers())}
          </div>
        </div>
      )}

      {tab === "matches" && (
        <div className="relative z-10 bg-white/5 backdrop-blur-md rounded-[40px] border border-white/10 p-10 h-[calc(100vh-160px)] flex flex-col overflow-hidden">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-black italic uppercase text-cyan-400">Matchdays</h2>
            <button onClick={() => { setEditingMatchId(null); setShowMatchModal(true); }} className="bg-cyan-500 text-black font-black px-8 py-3 rounded-2xl uppercase text-xs shadow-lg">+ Spiel hinzufügen</button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-6 pr-2 scrollbar-hide pb-20">
            {[...matches].sort((a, b) => {
              const parseDate = (d) => {
                const parts = d.split('.');
                return parts.length === 3 ? new Date(parts[2], parts[1] - 1, parts[0]).getTime() : 0;
              };
              return parseDate(a.date) - parseDate(b.date);
            }).map(m => {
              let cardStyle = "bg-white/10 border-white/25 shadow-[0_0_25px_rgba(0,0,0,0.35)]";
              let badgeStyle = "text-cyan-400";
              let badgeBg = "";
              let scoreStyle = "bg-black/70 px-10 py-4 rounded-2xl text-4xl font-mono font-black border border-white/20 shadow-2xl backdrop-blur-md text-white";
              let dateStyle = "text-[14px] text-cyan-400";

              const comp = m.competition?.toLowerCase() || "";
              if (comp.includes("premier league")) {
                dateStyle = "text-[14px] text-white";
                badgeStyle = "text-white";
              } else if (comp.includes("fa cup")) {
                dateStyle = "text-[14px] text-black";
                badgeStyle = "text-black";
              } else if (comp.includes("europa league") || comp.includes("uel")) {
                dateStyle = "text-[14px] text-[#ffae3a]";
                badgeStyle = "text-[#ffae3a]";
              } else if (comp.includes("carabao cup")) {
                dateStyle = "text-[14px] text-sky-300";
                badgeStyle = "text-sky-300";
                badgeBg = "bg-black/70 px-3 py-1 rounded-full";
              } else if (comp.includes("efl championship") || comp.includes("championship")) {
                dateStyle = "text-[14px] text-white";
                badgeStyle = "text-white";
              }

              const showBackground = isBackgroundCompetition(m.competition) && m.bgImage;

              return (
                <div key={m.id} className={`${cardStyle} border rounded-[35px] p-8 min-h-[186px] grid grid-cols-3 items-center transition-all group relative overflow-hidden cursor-default`}>
                  {showBackground && (
                    <div
                      className="absolute inset-0 opacity-100 pointer-events-none"
                      style={{
                        backgroundImage: `url(${m.bgImage})`,
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                        backgroundSize: "100% 100%"
                      }}
                    />
                  )}
                  <div className="flex items-center gap-6 z-10">
                    <img src={m.homeLogo || "https://via.placeholder.com/50"} className="w-14 h-14 object-contain drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]" alt="home" />
                    <span className="font-black uppercase tracking-tight text-xl">{m.homeTeam}</span>
                  </div>
                  <div className="flex flex-col items-center z-10">
                    <span className={`text-[13px] font-bold uppercase mb-3 ${badgeStyle} ${badgeBg}`}>
                      {m.competition} &bull; <span className={dateStyle}>{m.date}</span>
                    </span>
                    <div className={scoreStyle}>
                      {m.score}
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-6 z-10">
                    <span className="font-black uppercase tracking-tight text-xl">{m.awayTeam}</span>
                    <img src={m.awayLogo || "https://via.placeholder.com/50"} className="w-14 h-14 object-contain drop-shadow-[0_5px_15px_rgba(0,0,0,0.5)]" alt="away" />
                    <div className="flex ml-4 gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                       <button onClick={() => { setEditingMatchId(m.id); setNewMatch(m); setShowMatchModal(true); }} className="bg-white/20 p-2 rounded-lg hover:bg-cyan-500 hover:text-black">✎</button>
                       <button onClick={() => setMatches(matches.filter(match => match.id !== m.id))} className="bg-red-500/30 p-2 rounded-lg hover:bg-red-600 hover:text-white">✖</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
          <div className="bg-[#0a192f] border border-cyan-500/40 p-10 rounded-[50px] w-full max-w-xl shadow-[0_0_50px_rgba(34,211,238,0.2)]">
            <h3 className="text-2xl font-black mb-8 uppercase text-center text-cyan-400 italic">Spieler Akte</h3>
            <form onSubmit={handleSavePlayer} className="grid grid-cols-2 gap-5">
              <input required placeholder="Name" value={newPlayer.name} className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-400 transition-colors" onChange={e => setNewPlayer({...newPlayer, name: e.target.value})} />
              <input required type="number" placeholder="Rating" value={newPlayer.rating} className="bg-white/5 border border-white/10 rounded-2xl p-4" onChange={e => setNewPlayer({...newPlayer, rating: e.target.value})} />
              <input required type="number" placeholder="Alter" value={newPlayer.age} className="bg-white/5 border border-white/10 rounded-2xl p-4" onChange={e => setNewPlayer({...newPlayer, age: e.target.value})} />
              <div className="col-span-2 grid grid-cols-2 gap-3">
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-bold text-cyan-400 ml-3">Primär</label>
                    <select className="bg-white/10 border border-white/10 rounded-2xl p-4 text-white outline-none" value={newPlayer.pos1} onChange={e => setNewPlayer({...newPlayer, pos1: e.target.value})}>
                        {allowedPositions.map(p => <option key={p} value={p} className="bg-slate-900">{p}</option>)}
                    </select>
                </div>
                <div className="flex flex-col gap-1">
                    <label className="text-[10px] uppercase font-bold text-gray-500 ml-3">Sekundär</label>
                    <select className="bg-white/10 border border-white/10 rounded-2xl p-4 text-white outline-none" value={newPlayer.pos2} onChange={e => setNewPlayer({...newPlayer, pos2: e.target.value})}>
                        <option value="" className="bg-slate-900">Keine</option>
                        {allowedPositions.map(p => <option key={p} value={p} className="bg-slate-900">{p}</option>)}
                    </select>
                </div>
              </div>
              <input type="number" placeholder="Nr" value={newPlayer.number} className="bg-white/5 border border-white/10 rounded-2xl p-4" onChange={e => setNewPlayer({...newPlayer, number: e.target.value})} />
              <input placeholder="Nation" value={newPlayer.nation} className="bg-white/5 border border-white/10 rounded-2xl p-4" onChange={e => setNewPlayer({...newPlayer, nation: e.target.value})} />
              <input placeholder="Gehalt" value={newPlayer.salary} className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4" onChange={e => setNewPlayer({...newPlayer, salary: e.target.value})} />
              
              <div className="col-span-2 flex flex-col gap-2">
                <label className="text-[10px] uppercase font-bold text-cyan-400 ml-3">Status (mehrfach wählbar)</label>
                <div className="flex flex-wrap gap-2">
                  {statusOptions.map(status => (
                    <button type="button" key={status.value} onClick={() => toggleStatus(status.value)} 
                      className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                        newPlayer.statuses && newPlayer.statuses.includes(status.value) ? status.color : "bg-white/5 border-white/10"
                      }`}>
                      {status.label}
                    </button>
                  ))}
                </div>
              </div>
              <textarea placeholder="Notizen" value={newPlayer.notes} className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 h-24 resize-none outline-none focus:border-cyan-400 transition-colors" onChange={e => setNewPlayer({...newPlayer, notes: e.target.value})} />

              <button type="submit" className="col-span-2 bg-cyan-500 text-black font-black py-5 rounded-2xl mt-4 uppercase hover:bg-white transition-all shadow-lg shadow-cyan-500/20">Speichern</button>
              <button type="button" onClick={() => setShowModal(false)} className="col-span-2 opacity-40 text-[10px] uppercase font-bold tracking-widest text-center hover:opacity-100">Abbrechen</button>
            </form>
          </div>
        </div>
      )}

      {showMatchModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4">
          <div className="bg-[#0a192f] border border-cyan-500/40 p-10 rounded-[50px] w-full max-w-xl shadow-[0_0_50px_rgba(34,211,238,0.2)]">
            <h3 className="text-2xl font-black mb-8 uppercase text-center text-cyan-400 italic">Match Report</h3>
            <form onSubmit={handleSaveMatch} className="grid grid-cols-2 gap-5">
              <input required placeholder="Datum (z.B. 12.08.2026)" value={newMatch.date} className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none" onChange={e => setNewMatch({...newMatch, date: e.target.value})} />
              <input required placeholder="Wettbewerb (UCL, UEL...)" value={newMatch.competition} className="bg-white/5 border border-white/10 rounded-2xl p-4 outline-none" onChange={e => setNewMatch({...newMatch, competition: e.target.value})} />
              {isBackgroundCompetition(newMatch.competition) && (
                <input placeholder="Card Background URL (UCL/UEL/UECL/FA/Carabao/EFL/Premier)" value={newMatch.bgImage} className="col-span-2 bg-white/5 border border-white/10 rounded-2xl p-4 outline-none" onChange={e => setNewMatch({...newMatch, bgImage: e.target.value})} />
              )}
              <div className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Heim</p>
                <input placeholder="Name" value={newMatch.homeTeam} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" onChange={e => setNewMatch({...newMatch, homeTeam: e.target.value})} />
                <input placeholder="Logo URL" value={newMatch.homeLogo} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-[10px]" onChange={e => setNewMatch({...newMatch, homeLogo: e.target.value})} />
              </div>
              <div className="p-5 bg-white/5 rounded-3xl border border-white/10 space-y-4">
                <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Gast</p>
                <input placeholder="Name" value={newMatch.awayTeam} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-sm" onChange={e => setNewMatch({...newMatch, awayTeam: e.target.value})} />
                <input placeholder="Logo URL" value={newMatch.awayLogo} className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-[10px]" onChange={e => setNewMatch({...newMatch, awayLogo: e.target.value})} />
              </div>
              <input placeholder="Resultat (0 : 0)" value={newMatch.score} className="col-span-2 bg-white/5 border-2 border-cyan-400/50 rounded-2xl p-5 text-center text-3xl font-mono font-black shadow-[inset_0_0_20px_rgba(34,211,238,0.1)]" onChange={e => setNewMatch({...newMatch, score: e.target.value})} />
              <button type="submit" className="col-span-2 bg-cyan-500 text-black font-black py-5 rounded-2xl mt-4 uppercase hover:bg-white transition-all shadow-lg shadow-cyan-500/20">Match speichern</button>
              <button type="button" onClick={() => setShowMatchModal(false)} className="col-span-2 opacity-40 text-[10px] uppercase font-bold tracking-widest text-center hover:opacity-100">Abbrechen</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

