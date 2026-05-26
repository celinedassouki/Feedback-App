import { useState, useEffect } from "react";
import logo from './logo.png';


const C = {
  navy: "#1a0a0a",       // very dark, almost black with a warm tone
  navyLight: "#2d1515",  // dark crimson-tinted background
  teal: "#9b1c1c",       // deep red — used for buttons, highlights, accents
  tealLight: "#b91c1c",  // slightly brighter red for hovers
  tealFaint: "#fef2f2",  // very light red tint for backgrounds
  tealBorder: "#fca5a5", // soft red border
  white: "#ffffff",
  offWhite: "#fafafa",
  g50: "#f5f5f5",
  g100: "#e5e5e5",
  g200: "#d4d4d4",
  g400: "#a3a3a3",
  g500: "#737373",
  g700: "#404040",
  g900: "#171717",
  amber: "#f59e0b",
  amberLight: "#fef3c7",
  amberDark: "#d97706",
  red: "#ef4444",
  redLight: "#fef2f2",
  redBorder: "#fecaca",
  redDark: "#dc2626",
  indigo: "#9b1c1c",     // changed to match red theme
  indigoLight: "#fef2f2",
  purple: "#166534",     // using the logo's green for professor badges
  purpleLight: "#dcfce7",
};

const USERS = [
  { id: 1, username: "student1", password: "pass123", role: "student", name: "Ali Hassan" },
  { id: 2, username: "student2", password: "pass123", role: "student", name: "Sara Khoury" },
  { id: 3, username: "admin",    password: "admin123", role: "admin",   name: "Administrator" },
];

const COURSES = [
  "I3332 - New Generation Programming Language",
  "I2201 - Data Structures & Algorithms",
  "I3101 - Operating Systems",
  "I3201 - Database Systems",
  "I4101 - Software Engineering",
  "I4201 - Computer Networks",
];

const PROFESSORS = [
  "Dr. Rony Ibrahim", "Dr. Ahmad Nassar",
  "Dr. Maya Sleiman", "Dr. Georges Habre", "Dr. Lara Farhat",
];

const SEED = [
  { id: 1, type: "course",     target: "I3332 - New Generation Programming Language", content: "Excellent structure. The ASP.NET content and live exercises are very well explained. Would appreciate more project-based assessments.", rating: 5, timestamp: "2026-05-10T10:30:00Z", userId: 2 },
  { id: 2, type: "professor",  target: "Dr. Rony Ibrahim",    content: "Very knowledgeable — explains every concept clearly. Always available for questions outside class. Highly recommended.",                         rating: 5, timestamp: "2026-05-12T14:15:00Z", userId: 1 },
  { id: 3, type: "course",     target: "I3201 - Database Systems", content: "Good course overall. Labs are practical. Could benefit from more real-world case studies during lectures.",                                    rating: 3, timestamp: "2026-05-13T09:00:00Z", userId: 2 },
  { id: 4, type: "professor",  target: "Dr. Maya Sleiman",    content: "Well-structured lectures with comprehensive slides. Occasionally moves through complex topics a bit quickly.",                                        rating: 4, timestamp: "2026-05-14T11:45:00Z", userId: 1 },
];

const AVATAR_PALETTES = [
  ["#dbeafe","#1e40af"],["#ede9fe","#5b21b6"],["#fce7f3","#9d174d"],
  ["#d1fae5","#065f46"],["#fef3c7","#92400e"],["#fee2e2","#991b1b"],
];

function Stars({ rating, onChange }) {
  const [hover, setHover] = useState(0);
  const fill = hover || rating;
  return (
    <div style={{ display:"flex", gap:2 }}>
      {[1,2,3,4,5].map(s => (
        <span key={s}
          onMouseEnter={() => onChange && setHover(s)}
          onMouseLeave={() => onChange && setHover(0)}
          onClick={() => onChange && onChange(s)}
          style={{
            cursor: onChange ? "pointer" : "default",
            color: s <= fill ? C.amber : C.g200,
            fontSize: onChange ? 26 : 15,
            transition: "color .12s, transform .1s",
            display: "inline-block",
            transform: onChange && s <= hover ? "scale(1.25)" : "scale(1)",
          }}>★</span>
      ))}
    </div>
  );
}

function Toast({ msg, onClose }) {
  useEffect(() => { const t = setTimeout(onClose, 3000); return () => clearTimeout(t); }, [onClose]);
  return (
    <div style={{
      position:"fixed", bottom:28, right:28, zIndex:300,
      background: C.navy, color: C.white,
      borderRadius:12, padding:"13px 20px",
      fontSize:14, fontWeight:500,
      display:"flex", alignItems:"center", gap:10,
      boxShadow:"0 8px 32px rgba(0,0,0,.2)",
    }}>
      <span style={{ color: C.tealLight, fontSize:18 }}>✓</span>
      {msg}
    </div>
  );
}

/* ── LOGIN ────────────────────────────────────────────────── */
function Login({ onLogin }) {
  const [form, setForm] = useState({ u:"", p:"" });
  const [err,  setErr]  = useState("");
  const [busy, setBusy] = useState(false);

  const submit = e => {
    e.preventDefault(); setBusy(true);
    setTimeout(() => {
      const user = USERS.find(x => x.username === form.u && x.password === form.p);
      user ? onLogin(user) : (setErr("Invalid username or password."), setBusy(false));
    }, 450);
  };

  const inp = extra => ({
    width:"100%", boxSizing:"border-box", padding:"11px 14px",
    border:`1.5px solid ${C.g200}`, borderRadius:10,
    fontSize:14, color:C.g900, background:C.white,
    outline:"none", fontFamily:"inherit",
    transition:"border-color .2s",
    ...extra,
  });

  return (
    <div style={{ minHeight:"100vh", display:"flex", background:C.offWhite, fontFamily:"'Segoe UI',system-ui,sans-serif" }}>

      {/* LEFT decorative panel */}
      <div style={{
        flex:1, minWidth:0, display:"flex", flexDirection:"column",
        justifyContent:"space-between", padding:"56px",
        background:`linear-gradient(150deg,${C.navy} 0%,${C.navyLight} 55%,#0a4060 100%)`,
        position:"relative", overflow:"hidden",
      }}>
        <div style={{ position:"absolute", top:-90, right:-90, width:340, height:340, borderRadius:"50%", background:"rgba(255,255,255,.04)" }}/>
        <div style={{ position:"absolute", bottom:40, left:-60, width:240, height:240, borderRadius:"50%", background:"rgba(255,255,255,.04)" }}/>

        <div style={{ display:"flex", alignItems:"center", gap:12, position:"relative" }}>
        <img src={logo} alt="logo" style={{ width:44, height:44,objectFit:"cover" }}/>
          <span style={{ color:C.white, fontSize:18, fontWeight:700 }}>UniVoice</span>
        </div>

        <div style={{ position:"relative" }}>
          <h2 style={{ color:C.white, fontSize:38, fontWeight:700, lineHeight:1.22, margin:"0 0 18px" }}>
            Your voice,<br/>your university.
          </h2>
          <p style={{ color:"rgba(255,255,255,.6)", fontSize:15, lineHeight:1.7, margin:"0 0 40px", maxWidth:340 }}>
            Share honest, anonymous feedback about courses and professors to help improve the learning experience.
          </p>
          {["100% anonymous posting","Course & professor reviews","Visible to all students"].map((t,i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
              <div style={{ width:22, height:22, borderRadius:"50%", background:C.teal, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, color:C.white, flexShrink:0 }}>✓</div>
              <span style={{ color:"rgba(255,255,255,.78)", fontSize:14 }}>{t}</span>
            </div>
          ))}
        </div>

        <p style={{ color:"rgba(255,255,255,.3)", fontSize:12, position:"relative" }}>Lebanese University</p>
      </div>

      {/* RIGHT form panel */}
      <div style={{ width:"100%", maxWidth:460, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 32px" }}>
        <div style={{ width:"100%", maxWidth:380 }}>
          <div style={{ textAlign:"center", marginBottom:36 }}>
            <img src={logo} alt="logo" style={{ width:62, height:62,margin:"0 auto 18px", objectFit:"cover", display:"block" }}/>
            <h1 style={{ margin:0, fontSize:26, fontWeight:700, color:C.g900 }}>Welcome back</h1>
            <p style={{ margin:"8px 0 0", fontSize:14, color:C.g500 }}>Sign in to your university account</p>
          </div>

          <form onSubmit={submit}>
            <div style={{ marginBottom:15 }}>
              <label style={{ display:"block", fontSize:13, fontWeight:600, color:C.g700, marginBottom:7 }}>Username</label>
              <input type="text" value={form.u} placeholder="your.username"
                onChange={e => setForm(p => ({...p, u:e.target.value}))}
                style={inp()} autoComplete="username"
                onFocus={e => e.target.style.borderColor=C.teal}
                onBlur={e => e.target.style.borderColor=C.g200}/>
            </div>
            <div style={{ marginBottom:22 }}>
              <label style={{ display:"block", fontSize:13, fontWeight:600, color:C.g700, marginBottom:7 }}>Password</label>
              <input type="password" value={form.p} placeholder="••••••••"
                onChange={e => setForm(p => ({...p, p:e.target.value}))}
                style={inp()} autoComplete="current-password"
                onFocus={e => e.target.style.borderColor=C.teal}
                onBlur={e => e.target.style.borderColor=C.g200}/>
            </div>

            {err && (
              <div style={{ background:C.redLight, border:`1px solid ${C.redBorder}`, borderRadius:10, padding:"11px 14px", marginBottom:18, fontSize:13, color:C.redDark, display:"flex", alignItems:"center", gap:8 }}>
                <span>⚠</span> {err}
              </div>
            )}

            <button type="submit" disabled={busy || !form.u || !form.p} style={{
              width:"100%", padding:"13px", border:"none", borderRadius:10,
              fontSize:15, fontWeight:600, cursor: busy || !form.u || !form.p ? "not-allowed" : "pointer",
              background: busy || !form.u || !form.p ? C.g200 : `linear-gradient(135deg,${C.teal},${C.navyLight})`,
              color: busy || !form.u || !form.p ? C.g400 : C.white,
              transition:"all .2s", fontFamily:"inherit",
            }}>
              {busy ? "Signing in…" : "Sign in →"}
            </button>
          </form>

          <div style={{ marginTop:28, padding:"16px 18px", background:C.g50, borderRadius:12, border:`1px solid ${C.g100}` }}>
            <p style={{ margin:"0 0 10px", fontSize:11, fontWeight:700, color:C.g500, textTransform:"uppercase", letterSpacing:"0.07em" }}>Demo accounts</p>
            {[{l:"Student",c:"student1 / pass123",e:"🎓"},{l:"Admin",c:"admin / admin123",e:"🛡️"}].map(a => (
              <div key={a.l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
                <span style={{ fontSize:13, color:C.g500 }}>{a.e} {a.l}</span>
                <code style={{ fontSize:12, background:C.white, padding:"3px 9px", borderRadius:6, border:`1px solid ${C.g200}`, color:C.g700, fontFamily:"monospace" }}>{a.c}</code>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── POST MODAL ───────────────────────────────────────────── */
function PostModal({ onClose, onSubmit }) {
  const [form, setForm] = useState({ type:"course", target:COURSES[0], content:"", rating:5 });
  const [err, setErr] = useState("");

  const changeType = t => setForm(p => ({...p, type:t, target: t==="course" ? COURSES[0] : PROFESSORS[0]}));

  const submit = e => {
    e.preventDefault();
    if (!form.content.trim()) { setErr("Please write your feedback before submitting."); return; }
    onSubmit(form);
  };

  const sel = { width:"100%", boxSizing:"border-box", padding:"11px 14px", border:`1.5px solid ${C.g200}`, borderRadius:10, fontSize:14, color:C.g900, background:C.white, outline:"none", fontFamily:"inherit", cursor:"pointer" };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(15,31,61,.55)", backdropFilter:"blur(5px)", display:"flex", alignItems:"center", justifyContent:"center", zIndex:100, padding:20, fontFamily:"'Segoe UI',system-ui,sans-serif" }}>
    <div style={{ background:C.white, borderRadius:20, padding:"32px 32px 28px", width:"100%", maxWidth:520, boxShadow:"0 24px 64px rgba(0,0,0,.22)", maxHeight:"90vh", overflowY:"auto" }}>        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:6 }}>
          <h2 style={{ margin:0, fontSize:20, fontWeight:700, color:C.g900 }}>Post feedback</h2>
          <button onClick={onClose} style={{ width:34, height:34, borderRadius:"50%", background:C.g100, border:"none", cursor:"pointer", fontSize:20, color:C.g500, display:"flex", alignItems:"center", justifyContent:"center" }}>×</button>
        </div>
        <p style={{ margin:"0 0 20px", fontSize:13, color:C.g500 }}>Your name will never be shown. All feedback is fully anonymous.</p>

        <div style={{ background:C.tealFaint, border:`1px solid ${C.tealBorder}`, borderRadius:10, padding:"11px 14px", marginBottom:24, fontSize:13, color:"#0f766e", display:"flex", alignItems:"center", gap:8 }}>
          <span>🔒</span><span>Anonymous mode is always on — your identity is protected.</span>
        </div>

        <form onSubmit={submit}>
          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:C.g700, marginBottom:8 }}>Feedback type</label>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
              {[{k:"course",l:"Course"},{k:"professor",l:"Professor"}].map(t => (
                <button key={t.k} type="button" onClick={() => changeType(t.k)} style={{
                  padding:"12px", border:`2px solid ${form.type===t.k ? C.teal : C.g200}`,
                  borderRadius:10, background: form.type===t.k ? C.tealFaint : C.white,
                  color: form.type===t.k ? C.teal : C.g500,
                  fontSize:14, fontWeight: form.type===t.k ? 600 : 400,
                  cursor:"pointer", transition:"all .15s",
                  display:"flex", alignItems:"center", justifyContent:"center", gap:8,
                  fontFamily:"inherit",
                }}>
                  <span>{t.e}</span><span>{t.l}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:C.g700, marginBottom:8 }}>
              {form.type==="course" ? "Select course" : "Select professor"}
            </label>
            <select value={form.target} onChange={e => setForm(p => ({...p, target:e.target.value}))} style={sel}>
              {(form.type==="course" ? COURSES : PROFESSORS).map(x => <option key={x}>{x}</option>)}
            </select>
          </div>

          <div style={{ marginBottom:18 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:C.g700, marginBottom:8 }}>Rating</label>
            <div style={{ display:"flex", alignItems:"center", gap:14 }}>
              <Stars rating={form.rating} onChange={r => setForm(p => ({...p, rating:r}))}/>
              <span style={{ fontSize:13, color:C.g500 }}>{["","Poor","Fair","Good","Very good","Excellent"][form.rating]}</span>
            </div>
          </div>

          <div style={{ marginBottom:24 }}>
            <label style={{ display:"block", fontSize:13, fontWeight:600, color:C.g700, marginBottom:8 }}>Your feedback</label>
            <textarea value={form.content} rows={4} placeholder="Share your honest thoughts…"
              onChange={e => { setForm(p => ({...p, content:e.target.value})); setErr(""); }}
              style={{ width:"100%", boxSizing:"border-box", padding:"11px 14px", border:`1.5px solid ${err ? C.red : C.g200}`, borderRadius:10, fontSize:14, color:C.g900, background:C.white, outline:"none", resize:"vertical", fontFamily:"inherit", lineHeight:1.6 }}
              onFocus={e => e.target.style.borderColor=C.teal}
              onBlur={e => e.target.style.borderColor=err ? C.red : C.g200}/>
            {err && <p style={{ margin:"5px 0 0", fontSize:12, color:C.redDark }}>{err}</p>}
          </div>

          <div style={{ display:"flex", gap:10 }}>
            <button type="button" onClick={onClose} style={{ flex:1, padding:"12px", background:C.white, border:`1.5px solid ${C.g200}`, borderRadius:10, fontSize:14, color:C.g500, cursor:"pointer", fontFamily:"inherit" }}>Cancel</button>
            <button type="submit" style={{ flex:2, padding:"12px", background:`linear-gradient(135deg,${C.teal},${C.navyLight})`, color:C.white, border:"none", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer", fontFamily:"inherit", boxShadow:`0 4px 14px rgba(13,148,136,.35)` }}>
              Submit anonymously
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ── CARD ─────────────────────────────────────────────────── */
function Card({ fb, isAdmin, onDelete }) {
  const fmt = iso => new Date(iso).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
  const isCourse = fb.type === "course";
  const [bg, fg] = AVATAR_PALETTES[fb.id % AVATAR_PALETTES.length];

  return (
    <article style={{ background:C.white, border:`1px solid ${C.g100}`, borderRadius:16, padding:"22px 24px", boxShadow:"0 1px 4px rgba(0,0,0,.04)", transition:"box-shadow .2s" }}
      onMouseEnter={e => e.currentTarget.style.boxShadow="0 4px 20px rgba(0,0,0,.09)"}
      onMouseLeave={e => e.currentTarget.style.boxShadow="0 1px 4px rgba(0,0,0,.04)"}>

      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <div style={{ width:40, height:40, borderRadius:"50%", background:bg, display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:700, color:fg, flexShrink:0 }}>A</div>
          <div>
            <p style={{ margin:0, fontSize:14, fontWeight:600, color:C.g900 }}>Anonymous Student</p>
            <p style={{ margin:"2px 0 0", fontSize:12, color:C.g400 }}>{fmt(fb.timestamp)}</p>
          </div>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8, flexShrink:0 }}>
          <span style={{ fontSize:11, fontWeight:700, padding:"4px 10px", borderRadius:20, textTransform:"uppercase", letterSpacing:"0.04em", background: isCourse ? C.indigoLight : C.purpleLight, color: isCourse ? C.indigo : C.purple }}>
            {isCourse ? "Course" : "Professor"}
          </span>
          {isAdmin && (
            <button onClick={() => onDelete(fb.id)} style={{ display:"flex", alignItems:"center", gap:5, padding:"5px 12px", background:C.redLight, color:C.redDark, border:`1px solid ${C.redBorder}`, borderRadius:8, fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"inherit", transition:"all .15s" }}
              onMouseEnter={e => { e.currentTarget.style.background=C.red; e.currentTarget.style.color=C.white; }}
              onMouseLeave={e => { e.currentTarget.style.background=C.redLight; e.currentTarget.style.color=C.redDark; }}>
              🗑 Delete
            </button>
          )}
        </div>
      </div>

      <div style={{ display:"inline-flex", alignItems:"center", background:C.g50, border:`1px solid ${C.g100}`, borderRadius:8, padding:"5px 12px", marginBottom:14 }}>
        <span style={{ fontSize:12, fontWeight:700, color:C.teal }}>{fb.target}</span>
      </div>

      <p style={{ margin:"0 0 14px", fontSize:14, color:C.g700, lineHeight:1.72 }}>{fb.content}</p>

      <div style={{ display:"flex", alignItems:"center", gap:10, paddingTop:14, borderTop:`1px solid ${C.g100}` }}>
        <Stars rating={fb.rating}/>
        <span style={{ fontSize:12, color:C.g400 }}>{fb.rating}/5 — {["","Poor","Fair","Good","Very good","Excellent"][fb.rating]}</span>
      </div>
    </article>
  );
}

/* ── APP ──────────────────────────────────────────────────── */
export default function App() {
  const [user, setUser]       = useState(null);
  const [fbs,  setFbs]        = useState(SEED);
  const [filter, setFilter]   = useState("all");
  const [modal, setModal]     = useState(false);
  const [toast, setToast]     = useState("");

  const post = form => {
    setFbs(p => [{ id:Date.now(), type:form.type, target:form.target, content:form.content.trim(), rating:form.rating, timestamp:new Date().toISOString(), userId:user.id }, ...p]);
    setModal(false);
    setToast("Feedback posted anonymously!");
  };

  const del = id => { setFbs(p => p.filter(f => f.id !== id)); setToast("Feedback removed."); };

  if (!user) return <Login onLogin={setUser}/>;

  const shown = fbs.filter(f => filter === "all" || f.type === filter);
  return (
    <div style={{ minHeight:"100vh", background:C.offWhite, fontFamily:"'Segoe UI',system-ui,sans-serif" }}>

      {/* ── Navbar */}
      <header style={{ background:C.white, borderBottom:`1px solid ${C.g100}`, padding:"0 28px", height:62, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:50, boxShadow:"0 1px 8px rgba(0,0,0,.05)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <img src={logo} alt="logo" style={{ width:36, height:36, objectFit:"cover" }}/>
          <span style={{ fontSize:16, fontWeight:700, color:C.g900 }}>UniVoice</span>
          <span style={{ color:C.g200, fontSize:18, margin:"0 2px" }}>|</span>
          <span style={{ fontSize:13, color:C.g400 }}>Lebanese University</span>
          {user.role==="admin" && <span style={{ fontSize:11, fontWeight:700, padding:"3px 10px", background:C.amberLight, color:C.amberDark, borderRadius:20, textTransform:"uppercase", letterSpacing:"0.05em" }}>Admin</span>}
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:14 }}>
          <div style={{ display:"flex", alignItems:"center", gap:8 }}>
            <div style={{ width:30, height:30, borderRadius:"50%", background:C.tealFaint, border:`1px solid ${C.tealBorder}`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700, color:C.teal }}>{user.name[0]}</div>
            <span style={{ fontSize:13, fontWeight:500, color:C.g700 }}>{user.name}</span>
          </div>
          <button onClick={() => setUser(null)} style={{ padding:"7px 14px", background:"transparent", border:`1px solid ${C.g200}`, borderRadius:8, fontSize:13, color:C.g500, cursor:"pointer", fontFamily:"inherit", transition:"all .15s" }}
            onMouseEnter={e => { e.currentTarget.style.background=C.g50; e.currentTarget.style.color=C.g900; }}
            onMouseLeave={e => { e.currentTarget.style.background="transparent"; e.currentTarget.style.color=C.g500; }}>
            Sign out
          </button>
        </div>
      </header>

      {/* ── Hero banner */}
      <div style={{ background:`linear-gradient(135deg,${C.navy} 0%,${C.navyLight} 60%,#0a3d5c 100%)`, padding:"36px 28px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-60, right:-60, width:280, height:280, borderRadius:"50%", background:"rgba(255,255,255,.03)" }}/>
        <div style={{ position:"absolute", bottom:-40, left:220, width:180, height:180, borderRadius:"50%", background:"rgba(255,255,255,.03)" }}/>
        <div style={{ maxWidth:720, margin:"0 auto", position:"relative" }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:16, marginBottom:28 }}>
            <div>
              <h1 style={{ margin:0, fontSize:26, fontWeight:700, color:C.white }}>{user.role==="admin" ? " Feedback Management" : "Student Feedback Board"}</h1>
              <p style={{ margin:"8px 0 0", fontSize:14, color:"rgba(255,255,255,.58)" }}>{user.role==="admin" ? "Review and moderate all submitted feedback." : "Submit anonymous feedback about your courses and professors."}</p>
            </div>
            {user.role==="student" && (
              <button onClick={() => setModal(true)} style={{ display:"flex", alignItems:"center", gap:8, padding:"12px 22px", background:C.teal, color:C.white, border:"none", borderRadius:12, fontSize:14, fontWeight:600, cursor:"pointer", boxShadow:`0 4px 16px rgba(13,148,136,.4)`, fontFamily:"inherit", transition:"transform .15s", whiteSpace:"nowrap" }}
                onMouseEnter={e => e.currentTarget.style.transform="translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform="translateY(0)"}>
                <span style={{ fontSize:18 }}>+</span> Post feedback
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ── Feed */}
      <main style={{ maxWidth:720, margin:"0 auto", padding:"28px 20px" }}>
        <div style={{ display:"flex", gap:8, marginBottom:22, alignItems:"center" }}>
          {[{k:"all",l:"All feedback"},{k:"course",l:"Courses"},{k:"professor",l:"Professors"}].map(f => (
            <button key={f.k} onClick={() => setFilter(f.k)} style={{ padding:"8px 18px", borderRadius:24, border:`1.5px solid ${filter===f.k ? C.teal : C.g200}`, background: filter===f.k ? C.tealFaint : C.white, color: filter===f.k ? C.teal : C.g500, fontSize:13, fontWeight: filter===f.k ? 600 : 400, cursor:"pointer", fontFamily:"inherit", transition:"all .15s" }}>
              {f.l}
            </button>
          ))}
          <span style={{ marginLeft:"auto", fontSize:13, color:C.g400 }}>{shown.length} result{shown.length!==1?"s":""}</span>
        </div>

        <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
          {shown.length === 0
            ? <div style={{ background:C.white, border:`1px solid ${C.g100}`, borderRadius:16, padding:"56px 24px", textAlign:"center" }}>
                <div style={{ fontSize:44, marginBottom:14 }}>📭</div>
                <p style={{ margin:0, color:C.g400, fontSize:15 }}>No feedback found for this filter.</p>
              </div>
            : shown.map(f => <Card key={f.id} fb={f} isAdmin={user.role==="admin"} onDelete={del}/>)
          }
        </div>
      </main>

      {modal && <PostModal onClose={() => setModal(false)} onSubmit={post}/>}
      {toast && <Toast msg={toast} onClose={() => setToast("")}/>}
    </div>
  );
}
