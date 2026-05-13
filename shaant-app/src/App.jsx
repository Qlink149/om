import { useState, useEffect, useRef, useCallback } from "react";

const VIDEOS_BY_MOOD = {
  anxious: {
    title: "When Anxiety Takes Over",
    subtitle: "Let the Gita guide you back to stillness",
    videos: [
      { id: 1, title: "AUM Mantra Ka Power: Simple Meditation For Beginners", duration: "12:34", thumb: "🕉️", url: "https://www.youtube.com/watch?v=AWzOOI_0A7k", tags: ["Meditation", "Beginners"] },
      { id: 2, title: "Finding Peace in Chaos — Bhagavad Gita Ch.2", duration: "18:22", thumb: "📖", url: "https://www.youtube.com/@omdhumatkar", tags: ["Bhagavad Gita", "Peace"] },
      { id: 3, title: "Why Your Mind Won't Stop — And What Krishna Says", duration: "14:55", thumb: "🧘", url: "https://www.youtube.com/@omdhumatkar", tags: ["Mind", "Krishna"] },
    ],
  },
  lost: {
    title: "When You Feel Lost",
    subtitle: "Rediscover your Dharma through ancient wisdom",
    videos: [
      { id: 4, title: "Sanatana Dharma Explained For Beginners", duration: "22:10", thumb: "🔥", url: "https://www.youtube.com/watch?v=DyK7a3Z3bhI", tags: ["Dharma", "Beginners"] },
      { id: 5, title: "What Is Your Purpose? — Gita on Swadharma", duration: "16:45", thumb: "🌟", url: "https://www.youtube.com/@omdhumatkar", tags: ["Purpose", "Dharma"] },
      { id: 6, title: "Satsang: The Path to Growth", duration: "8:30", thumb: "🙏", url: "https://www.youtube.com/shorts/JYp6Am3Zzgk", tags: ["Satsang", "Growth"] },
    ],
  },
  overthinking: {
    title: "When Thoughts Won't Stop",
    subtitle: "Quiet the noise with timeless teachings",
    videos: [
      { id: 7, title: "Detachment — The Most Misunderstood Gita Teaching", duration: "20:15", thumb: "🍃", url: "https://www.youtube.com/@omdhumatkar", tags: ["Detachment", "Gita"] },
      { id: 8, title: "AUM Chanting — 21 Times Guided Meditation", duration: "12:34", thumb: "🕉️", url: "https://www.youtube.com/watch?v=AWzOOI_0A7k", tags: ["Chanting", "Meditation"] },
      { id: 9, title: "The Art of Letting Go — Krishna's Message", duration: "15:40", thumb: "☁️", url: "https://www.youtube.com/@omdhumatkar", tags: ["Letting Go", "Krishna"] },
    ],
  },
  angry: {
    title: "When Anger Burns Within",
    subtitle: "Transform your fire into strength",
    videos: [
      { id: 10, title: "The Secret of Hanuman's Roar", duration: "9:12", thumb: "🦁", url: "https://www.youtube.com/shorts/0NyWv00O2No", tags: ["Hanuman", "Strength"] },
      { id: 11, title: "Hanuman Chalisa Ep-1: Secrets Revealed", duration: "24:30", thumb: "⚡", url: "https://www.youtube.com/watch?v=p22d5cGyOZw", tags: ["Hanuman Chalisa", "Power"] },
      { id: 12, title: "Why Anger Destroys — Bhagavad Gita 2.63", duration: "13:50", thumb: "🔥", url: "https://www.youtube.com/@omdhumatkar", tags: ["Anger", "Wisdom"] },
    ],
  },
  peace: {
    title: "You Seek Peace",
    subtitle: "Let stillness wash over you",
    videos: [
      { id: 13, title: "AUM Mantra — Guided Cosmic Journey", duration: "12:34", thumb: "✨", url: "https://www.youtube.com/watch?v=AWzOOI_0A7k", tags: ["AUM", "Journey"] },
      { id: 14, title: "Morning Meditation with Om Dhumatkar", duration: "10:00", thumb: "🌅", url: "https://www.youtube.com/@omdhumatkar", tags: ["Morning", "Meditation"] },
      { id: 15, title: "The Stillness Within — Gita Chapter 6", duration: "19:22", thumb: "🕊️", url: "https://www.youtube.com/@omdhumatkar", tags: ["Stillness", "Gita"] },
    ],
  },
  unknown: {
    title: "Let Us Guide You",
    subtitle: "Sometimes, surrendering is the first step",
    videos: [
      { id: 16, title: "A Fresh Start: Reimagining Our Spiritual Content", duration: "15:30", thumb: "🌱", url: "https://www.youtube.com/watch?v=OORfPgB4V5U", tags: ["Fresh Start", "Spiritual"] },
      { id: 17, title: "AUM Mantra Ka Power: Meditation For Beginners", duration: "12:34", thumb: "🕉️", url: "https://www.youtube.com/watch?v=AWzOOI_0A7k", tags: ["AUM", "Beginners"] },
      { id: 18, title: "From Tantra To Manifestation — Modern Hinduism", duration: "45:00", thumb: "🌀", url: "https://www.youtube.com/watch?v=6msM3rC4-mY", tags: ["Tantra", "Hinduism"] },
    ],
  },
};

const MOODS = [
  { key: "anxious", label: "I feel anxious", icon: "😰", color: "#D4A574" },
  { key: "lost", label: "I feel lost", icon: "🌫️", color: "#A8B5A2" },
  { key: "overthinking", label: "I can't stop thinking", icon: "🌀", color: "#B8A9C9" },
  { key: "angry", label: "I feel angry", icon: "🔥", color: "#C9756B" },
  { key: "peace", label: "I just need peace", icon: "🕊️", color: "#8FB8CA" },
  { key: "unknown", label: "I don't know, help me", icon: "🙏", color: "#C9B87A" },
];

const SHLOKAS = [
  { sanskrit: "योगस्थः कुरु कर्माणि", translation: "Be steadfast in yoga and perform your actions", source: "Bhagavad Gita 2.48" },
  { sanskrit: "मा फलेषु कदाचन", translation: "Do not be attached to the fruits of action", source: "Bhagavad Gita 2.47" },
  { sanskrit: "शान्तिः शान्तिः शान्तिः", translation: "Peace, Peace, Peace", source: "Shanti Mantra" },
  { sanskrit: "सर्वं खल्विदं ब्रह्म", translation: "All this is indeed Brahman", source: "Chandogya Upanishad 3.14.1" },
];

// ─── Breathing Circle ───
function BreathingCircle({ phase }) {
  const scale = phase === "in" ? 1.5 : phase === "hold" ? 1.5 : 1;
  const opacity = phase === "in" ? 1 : phase === "hold" ? 0.85 : 0.6;
  return (
    <div style={{ position: "relative", width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: 200 - i * 30,
            height: 200 - i * 30,
            borderRadius: "50%",
            border: `1px solid rgba(212, 175, 120, ${0.15 + i * 0.1})`,
            transform: `scale(${scale - i * 0.05})`,
            opacity: opacity - i * 0.15,
            transition: phase === "in" ? "all 4s ease-out" : phase === "hold" ? "all 4s ease" : "all 6s ease-in",
          }}
        />
      ))}
      <div
        style={{
          width: 100,
          height: 100,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(212,175,120,0.3) 0%, rgba(212,175,120,0.05) 70%, transparent 100%)",
          transform: `scale(${scale})`,
          transition: phase === "in" ? "all 4s ease-out" : phase === "hold" ? "all 4s ease" : "all 6s ease-in",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ fontSize: 32, color: "#D4AF78", fontFamily: "'Cormorant Garamond', serif", fontWeight: 300, opacity: 0.9 }}>ॐ</span>
      </div>
    </div>
  );
}

// ─── Floating Particles ───
function Particles() {
  const particles = useRef(
    Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: 1 + Math.random() * 2,
      duration: 15 + Math.random() * 25,
      delay: Math.random() * 10,
      opacity: 0.1 + Math.random() * 0.2,
    }))
  ).current;
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      <style>{`
        @keyframes floatUp { 0% { transform: translateY(0) translateX(0); opacity: 0; } 10% { opacity: var(--op); } 90% { opacity: var(--op); } 100% { transform: translateY(-100vh) translateX(30px); opacity: 0; } }
      `}</style>
      {particles.map((p) => (
        <div
          key={p.id}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: "#D4AF78",
            "--op": p.opacity,
            animation: `floatUp ${p.duration}s ${p.delay}s infinite linear`,
          }}
        />
      ))}
    </div>
  );
}

// ─── Screen: Splash / Breathing ───
function SplashScreen({ onContinue }) {
  const [phase, setPhase] = useState("in");
  const [label, setLabel] = useState("Breathe in...");
  const [cycles, setCycles] = useState(0);
  const [showContinue, setShowContinue] = useState(false);
  const [shloka] = useState(() => SHLOKAS[Math.floor(Math.random() * SHLOKAS.length)]);
  const [shlokaVisible, setShlokaVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setShlokaVisible(true), 800);
    const sequence = [
      { phase: "in", label: "Breathe in...", delay: 0 },
      { phase: "hold", label: "Hold...", delay: 4000 },
      { phase: "out", label: "Breathe out...", delay: 8000 },
    ];
    const totalCycle = 14000;
    const interval = setInterval(() => {
      setCycles((c) => c + 1);
    }, totalCycle);
    function runCycle() {
      sequence.forEach(({ phase: p, label: l, delay }) => {
        setTimeout(() => { setPhase(p); setLabel(l); }, delay);
      });
    }
    runCycle();
    const cycleInterval = setInterval(runCycle, totalCycle);
    setTimeout(() => setShowContinue(true), 6000);
    return () => { clearInterval(interval); clearInterval(cycleInterval); };
  }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ textAlign: "center", marginBottom: 48, opacity: shlokaVisible ? 1 : 0, transform: shlokaVisible ? "translateY(0)" : "translateY(20px)", transition: "all 1.5s ease" }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, color: "#D4AF78", letterSpacing: 2, marginBottom: 8, fontWeight: 300 }}>{shloka.sanskrit}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "rgba(255,255,255,0.45)", letterSpacing: 1, marginBottom: 4 }}>{shloka.translation}</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(212,175,120,0.4)", letterSpacing: 2, textTransform: "uppercase" }}>{shloka.source}</p>
      </div>
      <BreathingCircle phase={phase} />
      <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "rgba(255,255,255,0.6)", marginTop: 32, letterSpacing: 3, fontWeight: 300, transition: "all 0.5s ease" }}>{label}</p>
      <button
        onClick={onContinue}
        style={{
          marginTop: 56,
          padding: "14px 40px",
          background: "transparent",
          border: "1px solid rgba(212,175,120,0.3)",
          color: "#D4AF78",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          letterSpacing: 3,
          textTransform: "uppercase",
          cursor: "pointer",
          borderRadius: 0,
          opacity: showContinue ? 1 : 0,
          transform: showContinue ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s ease",
        }}
        onMouseEnter={(e) => { e.target.style.background = "rgba(212,175,120,0.1)"; e.target.style.borderColor = "rgba(212,175,120,0.6)"; }}
        onMouseLeave={(e) => { e.target.style.background = "transparent"; e.target.style.borderColor = "rgba(212,175,120,0.3)"; }}
      >
        I'm ready
      </button>
    </div>
  );
}

// ─── Screen: Mood Selection ───
function MoodScreen({ onSelect }) {
  const [visible, setVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState(null);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "40px 24px", position: "relative", zIndex: 1 }}>
      <div style={{ textAlign: "center", marginBottom: 48, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 1s ease" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(212,175,120,0.5)", letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>Tell us</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 32, color: "rgba(255,255,255,0.85)", fontWeight: 300, letterSpacing: 1, margin: 0 }}>What's weighing on you?</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.35)", marginTop: 8 }}>There are no wrong answers here</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, maxWidth: 400, width: "100%" }}>
        {MOODS.map((mood, i) => (
          <button
            key={mood.key}
            onClick={() => onSelect(mood.key)}
            onMouseEnter={() => setHoveredIdx(i)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{
              padding: "20px 16px",
              background: hoveredIdx === i ? `rgba(${hexToRgb(mood.color)}, 0.12)` : "rgba(255,255,255,0.03)",
              border: `1px solid ${hoveredIdx === i ? mood.color + "66" : "rgba(255,255,255,0.06)"}`,
              borderRadius: 12,
              cursor: "pointer",
              textAlign: "center",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.6s ease ${i * 0.08}s`,
            }}
          >
            <span style={{ fontSize: 28, display: "block", marginBottom: 8 }}>{mood.icon}</span>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: hoveredIdx === i ? mood.color : "rgba(255,255,255,0.55)", letterSpacing: 0.5, transition: "color 0.3s" }}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r},${g},${b}`;
}

// ─── Screen: Video Recommendations ───
function VideoScreen({ mood, onBack, onExplore }) {
  const [visible, setVisible] = useState(false);
  const [hoveredVideo, setHoveredVideo] = useState(null);
  const data = VIDEOS_BY_MOOD[mood];
  const moodInfo = MOODS.find((m) => m.key === mood);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 24px", position: "relative", zIndex: 1 }}>
      <button
        onClick={onBack}
        style={{
          alignSelf: "flex-start",
          background: "none",
          border: "none",
          color: "rgba(255,255,255,0.35)",
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 13,
          cursor: "pointer",
          padding: "8px 0",
          letterSpacing: 1,
          marginBottom: 24,
        }}
      >
        ← Back
      </button>
      <div style={{ textAlign: "center", marginBottom: 40, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 1s ease" }}>
        <span style={{ fontSize: 40, display: "block", marginBottom: 12 }}>{moodInfo?.icon}</span>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: "rgba(255,255,255,0.85)", fontWeight: 300, margin: "0 0 6px" }}>{data.title}</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.35)" }}>{data.subtitle}</p>
      </div>
      <div style={{ width: "100%", maxWidth: 440, display: "flex", flexDirection: "column", gap: 12 }}>
        {data.videos.map((video, i) => (
          <a
            key={video.id}
            href={video.url}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={() => setHoveredVideo(i)}
            onMouseLeave={() => setHoveredVideo(null)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: 16,
              background: hoveredVideo === i ? "rgba(212,175,120,0.08)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${hoveredVideo === i ? "rgba(212,175,120,0.2)" : "rgba(255,255,255,0.05)"}`,
              borderRadius: 12,
              textDecoration: "none",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.6s ease ${i * 0.12}s, background 0.3s, border 0.3s`,
              cursor: "pointer",
            }}
          >
            <div style={{
              width: 56, height: 56, borderRadius: 10,
              background: "rgba(212,175,120,0.1)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 26, flexShrink: 0,
            }}>
              {video.thumb}
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.8)", margin: "0 0 6px", lineHeight: 1.3 }}>{video.title}</p>
              <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{video.duration}</span>
                {video.tags.map((t) => (
                  <span key={t} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(212,175,120,0.6)", background: "rgba(212,175,120,0.08)", padding: "2px 8px", borderRadius: 20, letterSpacing: 0.5 }}>{t}</span>
                ))}
              </div>
            </div>
            <div style={{ color: "rgba(212,175,120,0.5)", fontSize: 18, flexShrink: 0 }}>▶</div>
          </a>
        ))}
      </div>
      <div style={{
        marginTop: 40, padding: 24, borderRadius: 14,
        background: "rgba(212,175,120,0.04)", border: "1px solid rgba(212,175,120,0.1)",
        textAlign: "center", maxWidth: 440, width: "100%",
        opacity: visible ? 1 : 0, transition: "all 1s ease 0.5s",
      }}>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18, color: "rgba(255,255,255,0.7)", margin: "0 0 6px" }}>Want deeper guidance?</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)", margin: "0 0 16px" }}>Book a personal session with Om Dhumatkar</p>
        <button
          onClick={onExplore}
          style={{
            padding: "12px 32px", background: "rgba(212,175,120,0.15)",
            border: "1px solid rgba(212,175,120,0.3)", color: "#D4AF78",
            fontFamily: "'DM Sans', sans-serif", fontSize: 12, letterSpacing: 2,
            textTransform: "uppercase", cursor: "pointer", borderRadius: 6,
          }}
          onMouseEnter={(e) => { e.target.style.background = "rgba(212,175,120,0.25)"; }}
          onMouseLeave={(e) => { e.target.style.background = "rgba(212,175,120,0.15)"; }}
        >
          Explore →
        </button>
      </div>
    </div>
  );
}

// ─── Screen: Explore / Deeper Engagement ───
function ExploreScreen({ onBack }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => { setTimeout(() => setVisible(true), 100); }, []);

  const offerings = [
    { icon: "🧘", title: "One-on-One Sessions", desc: "Personal spiritual coaching with Om", link: "https://om-copy.vercel.app/one-on-one" },
    { icon: "📖", title: "Learn with Om", desc: "Bhagavad Gita series & Hanuman Chalisa", link: "https://om-copy.vercel.app/learn-with-om" },
    { icon: "🎤", title: "Speaking & Events", desc: "Invite Om for talks & ceremonies", link: "https://om-copy.vercel.app/speaking" },
    { icon: "💼", title: "Business Consulting", desc: "Strategic guidance rooted in Vedic wisdom", link: "https://om-copy.vercel.app/business-consulting" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 24px", position: "relative", zIndex: 1 }}>
      <button onClick={onBack} style={{ alignSelf: "flex-start", background: "none", border: "none", color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer", padding: "8px 0", letterSpacing: 1, marginBottom: 24 }}>
        ← Back
      </button>
      <div style={{ textAlign: "center", marginBottom: 40, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(30px)", transition: "all 1s ease" }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(212,175,120,0.5)", letterSpacing: 4, textTransform: "uppercase", marginBottom: 12 }}>Go Deeper</p>
        <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, color: "rgba(255,255,255,0.85)", fontWeight: 300, margin: "0 0 6px" }}>Work with Om</h2>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.35)" }}>Transform stress into spiritual strength</p>
      </div>
      <div style={{ width: "100%", maxWidth: 440, display: "flex", flexDirection: "column", gap: 12 }}>
        {offerings.map((item, i) => (
          <a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "flex", alignItems: "center", gap: 16, padding: 20,
              background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 12, textDecoration: "none",
              opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
              transition: `all 0.6s ease ${i * 0.1}s`,
              cursor: "pointer",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(212,175,120,0.06)"; e.currentTarget.style.borderColor = "rgba(212,175,120,0.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.02)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)"; }}
          >
            <span style={{ fontSize: 32 }}>{item.icon}</span>
            <div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 15, color: "rgba(255,255,255,0.8)", margin: "0 0 4px", fontWeight: 500 }}>{item.title}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.35)", margin: 0 }}>{item.desc}</p>
            </div>
          </a>
        ))}
      </div>

      {/* Daily Wisdom Preview */}
      <div style={{
        marginTop: 40, padding: 28, borderRadius: 14,
        background: "linear-gradient(135deg, rgba(212,175,120,0.06) 0%, rgba(212,175,120,0.02) 100%)",
        border: "1px solid rgba(212,175,120,0.1)",
        textAlign: "center", maxWidth: 440, width: "100%",
        opacity: visible ? 1 : 0, transition: "all 1s ease 0.6s",
      }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(212,175,120,0.5)", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>🔔 Coming Soon</p>
        <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 20, color: "rgba(255,255,255,0.7)", margin: "0 0 8px" }}>Daily Wisdom Notifications</p>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "rgba(255,255,255,0.3)", margin: "0 0 16px", lineHeight: 1.6 }}>Start every morning with a shloka and a 2-minute reflection from Om. A gentle reminder to pause and reconnect.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <div style={{ padding: "8px 16px", background: "rgba(212,175,120,0.1)", borderRadius: 20 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#D4AF78" }}>🌅 Morning Shloka</span>
          </div>
          <div style={{ padding: "8px 16px", background: "rgba(212,175,120,0.1)", borderRadius: 20 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#D4AF78" }}>📝 Journal Prompt</span>
          </div>
          <div style={{ padding: "8px 16px", background: "rgba(212,175,120,0.1)", borderRadius: 20 }}>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#D4AF78" }}>🧘 Evening Calm</span>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 32, opacity: visible ? 1 : 0, transition: "all 1s ease 0.8s" }}>
        <a
          href="https://om-copy.vercel.app/connect"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block", padding: "14px 40px",
            background: "linear-gradient(135deg, #D4AF78, #B8935A)",
            color: "#1A1410", fontFamily: "'DM Sans', sans-serif",
            fontSize: 13, letterSpacing: 2, textTransform: "uppercase",
            textDecoration: "none", borderRadius: 6, fontWeight: 600,
          }}
        >
          Contact Om's Team
        </a>
      </div>
    </div>
  );
}

// ─── Navigation Dots ───
function NavDots({ screen }) {
  const screens = ["splash", "mood", "videos", "explore"];
  const idx = screens.indexOf(screen);
  return (
    <div style={{ position: "fixed", right: 20, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 8, zIndex: 10 }}>
      {screens.map((s, i) => (
        <div key={s} style={{ width: 6, height: i === idx ? 24 : 6, borderRadius: 3, background: i === idx ? "#D4AF78" : "rgba(255,255,255,0.15)", transition: "all 0.4s ease" }} />
      ))}
    </div>
  );
}

// ─── Main App ───
export default function ShaantApp() {
  const [screen, setScreen] = useState("splash");
  const [mood, setMood] = useState(null);
  const [fadeClass, setFadeClass] = useState("in");

  const navigate = useCallback((to, data) => {
    setFadeClass("out");
    setTimeout(() => {
      setScreen(to);
      if (data?.mood) setMood(data.mood);
      setFadeClass("in");
    }, 400);
  }, []);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(165deg, #1A1410 0%, #0D0B09 40%, #12100E 100%)",
      fontFamily: "'DM Sans', sans-serif",
      position: "relative",
      overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body { background: #0D0B09; }
        ::-webkit-scrollbar { width: 0; }
      `}</style>

      <Particles />

      {/* Top bar */}
      <div style={{ position: "fixed", top: 0, left: 0, right: 0, padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 10, background: "linear-gradient(to bottom, rgba(13,11,9,0.9) 0%, transparent 100%)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, color: "#D4AF78", fontWeight: 300, letterSpacing: 3 }}>शांत</span>
          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.25)", letterSpacing: 2, textTransform: "uppercase", marginTop: 2 }}>by Om</span>
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "rgba(255,255,255,0.2)", letterSpacing: 1 }}>PROTOTYPE</div>
      </div>

      <NavDots screen={screen} />

      {/* Screen container */}
      <div style={{
        opacity: fadeClass === "in" ? 1 : 0,
        transform: fadeClass === "in" ? "translateY(0)" : "translateY(10px)",
        transition: "all 0.4s ease",
        paddingTop: 48,
      }}>
        {screen === "splash" && <SplashScreen onContinue={() => navigate("mood")} />}
        {screen === "mood" && <MoodScreen onSelect={(m) => navigate("videos", { mood: m })} />}
        {screen === "videos" && <VideoScreen mood={mood} onBack={() => navigate("mood")} onExplore={() => navigate("explore")} />}
        {screen === "explore" && <ExploreScreen onBack={() => navigate("videos")} />}
      </div>

      {/* Ambient gradient at bottom */}
      <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(to top, rgba(13,11,9,0.95) 0%, transparent 100%)", pointerEvents: "none", zIndex: 5 }} />
    </div>
  );
}