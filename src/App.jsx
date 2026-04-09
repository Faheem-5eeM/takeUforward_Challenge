import React, { useState, useEffect, useMemo } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  StickyNote,
  Trash2,
  Save,
  Sparkles,
  MessageSquare,
} from "lucide-react";

/**
 * FINAL ASSESSMENT CALENDAR - HIGH FIDELITY WALL AESTHETIC
 * Features: Wall shadow, hanging mechanism, 3D Page Flip, Adaptive Themes.
 * Optimized for: Desktop (Fixed Viewport) & Mobile (Touch Stack).
 * Fixed: Layout collisions and enhanced shadow depth.
 */

const DAYS_OF_WEEK = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
const MONTHS = [
  "JANUARY",
  "FEBRUARY",
  "MARCH",
  "APRIL",
  "MAY",
  "JUNE",
  "JULY",
  "AUGUST",
  "SEPTEMBER",
  "OCTOBER",
  "NOVEMBER",
  "DECEMBER",
];

const THEMES = {
  0: { color: "sky", hex: "#0ea5e9" },
  1: { color: "rose", hex: "#f43f5e" },
  2: { color: "emerald", hex: "#10b981" },
  3: { color: "indigo", hex: "#6366f1" },
  4: { color: "amber", hex: "#f59e0b" },
  5: { color: "cyan", hex: "#06b6d4" },
  6: { color: "yellow", hex: "#eab308" },
  7: { color: "orange", hex: "#f97316" },
  8: { color: "lime", hex: "#84cc16" },
  9: { color: "orange", hex: "#ea580c" },
  10: { color: "slate", hex: "#475569" },
  11: { color: "red", hex: "#ef4444" },
};

const MONTH_DESCRIPTIONS = {
  0: "A fresh start",
  1: "Moments of love",
  2: "Nature awakens",
  3: "Season of bloom",
  4: "Alive with color",
  5: "Under the sun",
  6: "Summer glow",
  7: "Bright horizons",
  8: "Autumn begins",
  9: "Golden transitions",
  10: "Quiet reflections",
  11: "Season of joy",
};

const HOLIDAYS = {
  "0-1": "New Year's Day",
  "1-14": "Valentine's Day",
  "2-17": "St. Patrick's Day",
  "3-31": "Easter Sunday",
  "4-1": "Labor Day",
  "6-4": "Independence Day",
  "9-31": "Halloween",
  "11-25": "Christmas Day",
};

const HERO_IMAGES = {
  0: "https://images.unsplash.com/photo-1513151233558-d860c5398176?q=80&w=1200&auto=format&fit=crop", // Jan - New Year fireworks 🎆
  1: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop", // Feb - Cozy winter
  2: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?q=80&w=1200&auto=format&fit=crop", // Mar - Spring flowers
  3: "https://images.unsplash.com/photo-1522383225653-ed111181a951?q=80&w=1200&auto=format&fit=crop", // Apr - Cherry blossoms 🌸
  4: "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?q=80&w=1200&auto=format&fit=crop", // May - Flower field 🌼
  5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1200&auto=format&fit=crop", // Jun - Beach
  6: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1200&auto=format&fit=crop", // Jul - Summer sky
  7: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1200&auto=format&fit=crop", // Aug - Mountains
  8: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1200&auto=format&fit=crop", // Sep - Early autumn
  9: "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?q=80&w=1200&auto=format&fit=crop", // Oct - Fall leaves
  10: "https://images.unsplash.com/photo-1503435824048-a799a3a84bf7?q=80&w=1200&auto=format&fit=crop", // Nov - Foggy road
  11: "https://images.unsplash.com/photo-1482517967863-00e15c9b44be?q=80&w=1200&auto=format&fit=crop", // Dec - Christmas 🎄
  DEFAULT:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
};

const App = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selection, setSelection] = useState({ start: null, end: null });
  const [notes, setNotes] = useState({});
  const [activeNote, setActiveNote] = useState("");
  const [isFlipping, setIsFlipping] = useState(false);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const theme = THEMES[month] || THEMES[0];
  const todayStr = new Date().toDateString();

  const isCurrentMonth =
    month === new Date().getMonth() && year === new Date().getFullYear();

  useEffect(() => {
    const savedNotes = localStorage.getItem("calendar_notes_2026_final_v2");
    if (savedNotes) setNotes(JSON.parse(savedNotes));
  }, []);

  useEffect(() => {
    localStorage.setItem("calendar_notes_2026_final_v2", JSON.stringify(notes));
  }, [notes]);

  const daysInMonth = useMemo(() => {
    const lastDay = new Date(year, month + 1, 0).getDate();
    const firstDayIndex = new Date(year, month, 1).getDay();
    const adjustedStart = firstDayIndex === 0 ? 6 : firstDayIndex - 1;
    const days = [];
    for (let i = 0; i < adjustedStart; i++) days.push(null);
    for (let i = 1; i <= lastDay; i++) days.push(new Date(year, month, i));
    return days;
  }, [year, month]);

  const getNoteForDate = (date) => {
    if (!date) return null;
    const time = date.getTime();
    for (const [key, note] of Object.entries(notes)) {
      if (key.startsWith("range-")) {
        const parts = key.split("-");
        const start = parseInt(parts[1]);
        const end = parts[2] === "single" ? start : parseInt(parts[2]);
        if (time >= start && time <= end) return note;
      }
    }
    return null;
  };

  const handleDateClick = (date) => {
    if (!date) return;
    if (!selection.start || (selection.start && selection.end)) {
      setSelection({ start: date, end: null });
    } else {
      if (date < selection.start) {
        setSelection({ start: date, end: selection.start });
      } else {
        setSelection({ ...selection, end: date });
      }
    }
  };

  const navigateMonth = (direction) => {
    setIsFlipping(true);
    setTimeout(() => {
      setCurrentDate(new Date(year, month + direction, 1));
      setSelection({ start: null, end: null });
      setIsFlipping(false);
    }, 400);
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelection({ start: null, end: null });
  };

  const currentNoteKey = selection.start
    ? `range-${selection.start.getTime()}-${selection.end?.getTime() || "single"}`
    : `month-${year}-${month}`;

  useEffect(() => {
    setActiveNote(notes[currentNoteKey] || "");
  }, [currentNoteKey, notes]);

  const saveNote = () => {
    if (!activeNote.trim()) return;
    setNotes((prev) => ({ ...prev, [currentNoteKey]: activeNote }));
  };

  return (
    <div className="min-h-screen md:h-screen bg-[#e5e5e5] p-4 md:p-10 flex flex-col items-center justify-center font-sans text-slate-800 transition-colors duration-1000 md:overflow-hidden overflow-y-auto">
      {/* Dynamic Ambient Glow */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.08] transition-colors duration-1000"
        style={{ backgroundColor: theme.hex }}
      />

      {/* Hanging Wire Effect */}
      <div className="relative w-full max-w-5xl flex justify-center mb-[-18px] md:mb-[-24px] z-30 pointer-events-none shrink-0">
        <div className="absolute top-[-25px] w-4 h-4 bg-slate-800 rounded-full shadow-md" />{" "}
        {/* Nail */}
        <svg className="w-20 h-10 text-slate-700/60" viewBox="0 0 100 40">
          <path
            d="M50 0 L15 40 M50 0 L85 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Main Calendar Container with Strong High-Fidelity Shadow */}
      <div className="w-full max-w-5xl md:h-full max-h-[800px] bg-white shadow-[0_60px_140px_-10px_rgba(0,0,0,0.5)] rounded-3xl overflow-hidden flex flex-col md:flex-row relative border-t-[20px] md:border-t-[28px] border-slate-900 ring-1 ring-black/5">
        {/* Spiral Binder */}
        <div className="absolute top-[-10px] md:top-[-14px] left-0 w-full flex justify-around px-4 sm:px-8 md:px-12 z-20 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="w-2.5 sm:w-3 md:w-4 h-8 md:h-11 bg-gradient-to-b from-slate-400 via-slate-100 to-slate-400 rounded-full border border-slate-500/20 shadow-md"
            />
          ))}
        </div>

        {/* LEFT PANEL: HERO IMAGERY */}
        <div className="w-full md:w-5/12 lg:w-1/2 flex flex-col relative overflow-hidden bg-slate-200 shrink-0">
          <div
            className={`h-64 sm:h-80 md:h-full relative transition-all duration-700 ${isFlipping ? "scale-105 blur-sm brightness-110" : "scale-100 blur-0 brightness-100"}`}
          >
            <img
              src={HERO_IMAGES[month] || HERO_IMAGES.DEFAULT}
              alt={`${MONTHS[month]} background`}
              className="absolute inset-0 w-full h-full object-cover object-center transition-all duration-1000"
            />

            <div
              className="absolute inset-0 transition-all duration-1000 opacity-20"
              style={{
                background: `linear-gradient(45deg, ${theme.hex}, transparent)`,
              }}
            />

            <div className="absolute bottom-0 left-0 w-full h-48 md:h-64 flex flex-col justify-end p-6 md:p-10 text-white transition-all duration-1000 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
              <div className="flex items-center gap-3 mb-2 opacity-90">
                <div className="w-6 md:w-8 h-[2px] bg-white/50" />
                <span className="text-xs md:text-sm font-bold uppercase tracking-[0.4em] drop-shadow-sm">
                  {year}
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black tracking-tighter drop-shadow-2xl mb-1 uppercase">
                {MONTHS[month]}
              </h1>
              <div className="flex items-center gap-2 text-white/70 text-[9px] sm:text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase transition-all duration-500">
                <Sparkles size={14} className="text-white/80 shrink-0" />
                <span className="italic line-clamp-1">
                  {MONTH_DESCRIPTIONS[month]}
                </span>
              </div>
            </div>

            <div className="absolute top-4 right-4 md:top-8 md:right-8 flex gap-2 md:gap-3 z-30">
              {/* ✅ NEW TODAY BUTTON */}
              <button
                onClick={goToToday}
                disabled={isCurrentMonth}
                className={`px-3 py-1 text-xs font-bold rounded-full backdrop-blur-md transition-all
                          ${
                            isCurrentMonth
                              ? "bg-white/10 text-white/40 cursor-not-allowed"
                              : "bg-white/20 text-white hover:bg-white/30"
                          }
                        `}
              >
                Today
              </button>

              {/* LEFT */}
              <button
                onClick={() => navigateMonth(-1)}
                className="group p-2.5 md:p-3 bg-black/30 backdrop-blur-md rounded-full text-white transition-all hover:bg-black/50 hover:scale-110 active:scale-90"
              >
                <ChevronLeft size={18} />
              </button>

              {/* RIGHT */}
              <button
                onClick={() => navigateMonth(1)}
                className="group p-2.5 md:p-3 bg-black/30 backdrop-blur-md rounded-full text-white transition-all hover:bg-black/50 hover:scale-110 active:scale-90"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANEL: INTERACTIVE CONTENT */}
        <div
          className={`w-full md:w-7/12 lg:w-1/2 p-5 sm:p-6 md:p-8 lg:p-10 flex flex-col bg-white transition-all duration-500 ${isFlipping ? "page-flip-exit" : "page-flip-enter"} md:overflow-hidden`}
        >
          {/* Notes Section */}
          <div className="mb-4 sm:mb-6 order-2 md:order-1 flex-shrink-0">
            <div className="flex items-center justify-between mb-2 sm:mb-3 px-1">
              <div className="flex items-center gap-3">
                <div
                  className="p-1.5 sm:p-2 rounded-xl bg-slate-50 shadow-sm border border-slate-100"
                  style={{ color: theme.hex }}
                >
                  <StickyNote size={16} />
                </div>
                <div className="min-w-0">
                  <h2 className="text-[9px] sm:text-[10px] font-black tracking-[0.15em] text-slate-400 uppercase leading-none">
                    {selection.start ? "Range Context" : "Monthly Memo"}
                  </h2>
                  <p className="text-[10px] sm:text-xs font-bold text-slate-700 mt-1 truncate">
                    {selection.start
                      ? `${selection.start.toLocaleDateString(undefined, { month: "short", day: "numeric" })} — ${selection.end?.toLocaleDateString(undefined, { month: "short", day: "numeric" }) || "..."}`
                      : "Your thoughts for this month"}
                  </p>
                </div>
              </div>
              {notes[currentNoteKey] && (
                <button
                  onClick={() =>
                    setNotes((prev) => {
                      const n = { ...prev };
                      delete n[currentNoteKey];
                      return n;
                    })
                  }
                  className="p-2 text-slate-300 hover:text-red-500 transition-all hover:bg-red-50 rounded-xl"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>

            <div className="relative group">
              <textarea
                value={activeNote}
                onChange={(e) => setActiveNote(e.target.value)}
                placeholder={
                  selection.start
                    ? "Note for range..."
                    : "Add a general note..."
                }
                className="w-full h-20 sm:h-20 md:h-24 p-3 sm:p-4 
bg-white 
border border-slate-200 
rounded-2xl 
shadow-sm 
focus:border-slate-400 
focus:ring-2 
focus:ring-offset-1 
focus:ring-slate-300 
transition-all 
placeholder:text-slate-400 
text-slate-800 
text-xs sm:text-sm 
leading-relaxed 
outline-none 
resize-none"
                style={{ "--tw-ring-color": `${theme.hex}10` }}
              />
              <button
                onClick={saveNote}
                disabled={!activeNote.trim()}
                className={`absolute bottom-2 right-2 p-2 rounded-xl text-white shadow-xl transition-all flex items-center gap-2 ${activeNote.trim() ? "scale-100 opacity-100" : "scale-90 opacity-0 pointer-events-none"}`}
                style={{ backgroundColor: theme.hex }}
              >
                <Save size={14} />
              </button>
            </div>
          </div>

          {/* Calendar Grid - Flex Centered with Safe Margin */}
          <div className="order-1 md:order-2 flex-grow flex flex-col min-h-0 overflow-hidden">
            <div className="grid grid-cols-7 gap-1 mb-1 sm:mb-2">
              {DAYS_OF_WEEK.map((day) => (
                <div
                  key={day}
                  className="text-center text-[9px] sm:text-[10px] font-black text-slate-300 py-1 tracking-widest uppercase select-none"
                >
                  {day[0]}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1 sm:gap-1.5 md:gap-2 overflow-y-auto flex-grow pr-1">
              {daysInMonth.map((date, idx) => {
                const isToday = date?.toDateString() === todayStr;
                const isStart =
                  selection.start?.toDateString() === date?.toDateString();
                const isEnd =
                  selection.end?.toDateString() === date?.toDateString();
                const ranged =
                  date &&
                  selection.start &&
                  selection.end &&
                  date > selection.start &&
                  date < selection.end;
                const holidayKey = date ? `${month}-${date.getDate()}` : null;
                const holidayName = holidayKey ? HOLIDAYS[holidayKey] : null;
                const savedRangeNote = getNoteForDate(date);

                return (
                  <div
                    key={idx}
                    onClick={() => handleDateClick(date)}
                    className={`
                      relative aspect-square flex items-center justify-center cursor-pointer rounded-lg sm:rounded-xl lg:rounded-2xl text-[11px] sm:text-xs md:text-sm transition-all duration-300 group/day
                      ${!date ? "pointer-events-none opacity-0" : "hover:bg-slate-50 hover:scale-105 active:scale-95 hover:z-50"}
                      ${isStart || isEnd ? "text-white shadow-xl z-20 font-black" : "text-slate-600 font-bold"}
                    `}
                    style={{
                      backgroundColor:
                        isStart || isEnd
                          ? theme.hex
                          : ranged
                            ? `${theme.hex}15`
                            : "transparent",
                    }}
                  >
                    <span className="relative z-10 select-none">
                      {date?.getDate()}
                    </span>

                    {isToday && (
                      <div className="absolute inset-0 border-[2px] border-emerald-500 rounded-full scale-[0.75] sm:scale-[0.8] opacity-80 z-0 pointer-events-none" />
                    )}

                    {savedRangeNote && !isStart && !isEnd && (
                      <div
                        className="absolute bottom-1 w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full opacity-60"
                        style={{ backgroundColor: theme.hex }}
                      />
                    )}

                    {holidayName && (
                      <div className="absolute top-1 right-1 w-0.5 h-0.5 sm:w-1 sm:h-1 rounded-full bg-red-400 animate-pulse z-20" />
                    )}

                    {(holidayName || savedRangeNote || isToday) && (
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1.5 sm:px-3 sm:py-2 bg-slate-900 text-white text-[8px] sm:text-[10px] font-bold rounded-xl opacity-0 translate-y-1 pointer-events-none group-hover/day:opacity-100 group-hover/day:translate-y-0 transition-all duration-300 z-[100] min-w-[80px] sm:min-w-[100px] max-w-[140px] sm:max-w-[160px] shadow-2xl flex flex-col gap-0.5 ring-1 ring-white/10">
                        {isToday && (
                          <div className="flex items-center gap-1.5 text-emerald-400 border-b border-white/5 pb-0.5 mb-0.5">
                            <CalendarIcon size={8} />
                            <span className="uppercase tracking-widest text-[8px] sm:text-[9px]">
                              Today
                            </span>
                          </div>
                        )}
                        {holidayName && (
                          <div className="flex items-center gap-1.5 text-red-400 border-b border-white/5 pb-0.5 mb-0.5">
                            <Sparkles size={8} />
                            <span className="uppercase tracking-widest text-[8px] sm:text-[9px] truncate">
                              {holidayName}
                            </span>
                          </div>
                        )}
                        {savedRangeNote && (
                          <div className="flex items-start gap-1 text-slate-100">
                            <MessageSquare
                              size={8}
                              className="mt-0.5 shrink-0 opacity-50"
                            />
                            <p className="italic font-medium leading-tight line-clamp-2 text-[8px] sm:text-[9px]">
                              {savedRangeNote}
                            </p>
                          </div>
                        )}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-[5px] border-transparent border-t-slate-900" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer - Positioned Safely to avoid Collisions */}
          <div className="mt-auto pt-3 border-t border-slate-100 flex justify-between items-center order-3 opacity-50 flex-shrink-0">
            <div className="flex items-center gap-2">
              <CalendarIcon size={12} />
              <span className="text-[9px] font-black uppercase tracking-[0.3em] hidden sm:inline truncate">
                2026 Interactive Wall Edition
              </span>
            </div>
            <button
              onClick={() => {
                setSelection({ start: null, end: null });
                setActiveNote("");
              }}
              className="text-[9px] font-black text-slate-400 hover:text-slate-900 uppercase tracking-widest transition-colors shrink-0"
            >
              Reset Range
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes flip-in {
          from { transform: translateY(12px) rotateX(12deg); opacity: 0; }
          to { transform: translateY(0) rotateX(0deg); opacity: 1; }
        }
        @keyframes flip-out {
          from { transform: translateY(0) rotateX(0deg); opacity: 1; }
          to { transform: translateY(-12px) rotateX(-12deg); opacity: 0; }
        }
        .page-flip-enter { animation: flip-in 0.6s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .page-flip-exit { animation: flip-out 0.4s cubic-bezier(0.23, 1, 0.32, 1) forwards; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;  
          overflow: hidden;
        }
      `}</style>
    </div>
  );
};

export default App;
