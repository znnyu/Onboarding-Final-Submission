import './OnboardingMobileWireframes.css';
import React, { useState } from "react";
import { House, BookOpen, ChartPie, UserRound, LockKeyhole, ArrowRight, ArrowLeft, ChevronRight, BriefcaseBusiness, UsersRound, MessageCircle, Play, Check, Volume2, VolumeX, RotateCcw, Sparkles, Compass, Clock3, Bookmark, Menu, ShieldCheck, Route, ShoppingBag, Building2 } from "lucide-react";
const chapters = [{
  title: "Workplace Expectations",
  sub: "Find your footing.",
  color: "#A8D5D1",
  deep: "#2D6B68",
  icon: BriefcaseBusiness,
  scenario: "The Assignment Nobody Explained",
  lesson: "Clarify before you assume",
  description: "Your manager needs a report by 3 PM, but the instructions are incomplete.",
  choices: ["Ask which information should be included", "Agree and figure it out independently", "Wait until your manager is free"]
}, {
  title: "Coworker Relationships",
  sub: "Navigate the people around you.",
  color: "#B8A4E3",
  deep: "#65518B",
  icon: UsersRound,
  scenario: "The Coworker Who Crosses the Line",
  lesson: "Communicate boundaries respectfully",
  description: "A coworker repeatedly gives you directions outside their responsibilities.",
  choices: ["Politely clarify your responsibilities", "Follow every instruction", "Ignore the coworker"]
}, {
  title: "Feedback & Accountability",
  sub: "Grow through the unexpected.",
  color: "#F2C87B",
  deep: "#94652A",
  icon: MessageCircle,
  scenario: "The Feedback You Didn't Expect",
  lesson: "Listen before responding",
  description: "Your manager criticizes work you believed was completed correctly.",
  choices: ["Listen and ask for examples", "Defend your work immediately", "Agree without asking any questions"]
}];
const pathways = [
  { title: "My First Job", sub: "Find your footing in the workforce.", color: "#A8D5D1", icon: BriefcaseBusiness, available: true, chapters: chapters.map(c => c.title) },
  { title: "Retail", sub: "Navigate customer-facing work.", color: "#B8A4E3", icon: ShoppingBag, available: false, chapters: ["Customer Experience", "Workplace Operations", "Difficult Customers", "Teamwork Under Pressure"] },
  { title: "Corporate America", sub: "Navigate professional office life.", color: "#F2C87B", icon: Building2, available: false, chapters: ["Corporate Culture", "Professional Communication", "Workplace Politics", "Career Advancement"] },
  { title: "New Leader", sub: "Build confidence as a leader.", color: "#EAC3BA", icon: UsersRound, available: false, chapters: ["Transitioning into Leadership", "Delegation", "Managing Personalities", "Coaching & Accountability"] }
];
const ink = "#342B31",
  plum = "#532F32",
  cream = "#FAF9F5";
export const OnboardingMobileWireframes = () => {
  const [screen, setScreen] = useState("welcome"),
    [chapter, setChapter] = useState(0),
    [pathway, setPathway] = useState(0),
    [completed, setCompleted] = useState(0),
    [stage, setStage] = useState(0),
    [first, setFirst] = useState(-1),
    [second, setSecond] = useState(-1),
    [reflect, setReflect] = useState(""),
    [muted, setMuted] = useState(false),
    [name, setName] = useState("Emma");
  const active = chapters[chapter];
  const Icon = active.icon;
  const start = (i: number) => {
    if (i > completed) return;
    setPathway(0);
    setChapter(i);
    setStage(0);
    setFirst(-1);
    setSecond(-1);
    setScreen("chapter");
  };
  const finish = () => {
    setCompleted(Math.max(completed, chapter + 1));
    setScreen("results");
  };
  const pill = (text: string, click: () => void, disabled = false, light = false) => <button disabled={disabled} onClick={click} className="ob-pill" style={{
    background: light ? "white" : plum,
    color: light ? ink : "white",
    opacity: disabled ? .45 : 1
  }}>{text}<ArrowRight size={17} /></button>;
  const top = (title: string, back: () => void) => <div className="ob-top"><button aria-label="Go back" className="ob-round" onClick={back}><ArrowLeft size={19} /></button><span>{title}</span><button className="ob-round" aria-label="Profile" onClick={() => setScreen("profile")}><UserRound size={19} /></button></div>;
  const bottom = <nav className="ob-bottom">{[{
      s: "home",
      t: "Home",
      I: House
    }, {
      s: "pathways",
      t: "Pathways",
      I: Route
    }, {
      s: "progress",
      t: "Progress",
      I: ChartPie
    }, {
      s: "profile",
      t: "Profile",
      I: UserRound
    }].map(({
      s,
      t,
      I
    }) => <button key={s} onClick={() => setScreen(s)} className={(screen === s || (s === "pathways" && ["chapters", "chapter", "feedback", "results"].includes(screen))) ? "ob-nav-active" : ""}><span><I size={20} strokeWidth={1.9} /></span><small>{t}</small></button>)}</nav>;
  const chapterCard = (i: number, wide = false) => {
    const c = chapters[i],
      I = c.icon,
      locked = i > completed;
    return <button key={i} className={"ob-chapter " + (wide ? "ob-chapter-wide" : "")} style={{
      background: c.color
    }} onClick={() => start(i)} disabled={locked}><div className="ob-chapter-top"><span>CHAPTER 0{i + 1}</span><span className="ob-number">{i < completed ? <Check size={16} /> : locked ? <LockKeyhole size={16} /> : <ArrowRight size={16} />}</span></div><div className="ob-chapter-art"><div className="ob-orb"><I size={48} strokeWidth={1.25} /></div><span className="ob-art-dot dot1" /><span className="ob-art-dot dot2" /></div><div className="ob-chapter-bottom"><b>{c.title}</b><small>{c.sub}</small><span className="ob-small-pill">{i < completed ? "Replay" : locked ? "Locked" : "Let's go"} <ChevronRight size={14} /></span></div></button>;
  };
  const pathwayCard = (i: number, wide = false) => {
    const p = pathways[i], I = p.icon;
    return <button key={i} className={"ob-chapter ob-pathway " + (wide ? "ob-chapter-wide" : "")} style={{background: p.color}} onClick={() => {setPathway(i); setScreen("chapters");}}>
      <div className="ob-chapter-top"><span>PATHWAY 0{i + 1}</span><span className="ob-number"><ArrowRight size={16}/></span></div>
      <div className="ob-chapter-art"><div className="ob-orb"><I size={48} strokeWidth={1.25}/></div><span className="ob-art-dot dot1"/><span className="ob-art-dot dot2"/></div>
      <div className="ob-chapter-bottom"><b>{p.title}</b><small>{p.available ? `${completed} of ${chapters.length} chapters complete` : "Coming soon"}</small><span className="ob-small-pill">{p.available ? "Explore" : "Preview"} <ChevronRight size={14}/></span></div>
    </button>;
  };
  const choiceButton = (text: string, i: number, val: number, select: (i: number) => void) => <button key={i} className={"ob-choice " + (val === i ? "selected" : "")} onClick={() => select(i)}><span className="ob-choice-num">{String.fromCharCode(65 + i)}</span><span>{text}</span>{val === i && <Check size={17} />}</button>;
  return <div className="ob-root"><div className="ob-editor"><div><div className="ob-kicker">ONBOARDING / DESIGN SYSTEM V2</div><h1>Fresh Studio <span>×</span> Story Mode</h1><p>Mobile-first interactive design exploration. Updated buttons, icons, chapter cards and navigation inspired by your reference.</p></div><div className="ob-swatches">{[cream, "#A8D5D1", "#B8A4E3", "#F2C87B", plum].map(x => <span key={x} title={x} style={{
          background: x
        }} />)}</div><div className="ob-tabs">{["welcome", "home", "pathways", "chapters", "lesson", "simulation", "feedback", "results", "progress", "profile"].map(s => <button key={s} className={screen === s ? "on" : ""} onClick={() => {
          if (s === "lesson") {
            setScreen("chapter");
            setStage(0);
          } else setScreen(s);
        }}>{s === "lesson" ? "Lesson" : s}</button>)}</div><p className="ob-editor-note">Preview only: animations, AI video and persistent database are planned for development, not yet implemented.</p></div><div className="ob-phone"><div className="ob-status"><b>9:41</b><span>●●● ▰</span></div><div className="ob-scroll">
{screen === "welcome" && <div className="ob-welcome"><div className="ob-brand">ONBOARDING<span>.</span></div><div className="ob-hero"><div className="ob-sun" /><div className="ob-hill h1" /><div className="ob-hill h2" /><div className="ob-hero-character"><BriefcaseBusiness size={83} strokeWidth={1.1} /></div><div className="ob-star s1">✦</div><div className="ob-star s2">✧</div></div><div className="ob-welcome-copy"><div className="ob-kicker">A NEW WAY TO LEARN WORK</div><h2>Every career<br />has a first chapter.</h2><p>Learn the skills. Step into the story. Make choices that matter.</p>{pill("Let's get started", () => setScreen("home"))}<button className="ob-link" onClick={() => setScreen("home")}>Continue as a returning learner</button></div></div>}
{screen === "home" && <div className="ob-page"><div className="ob-greeting"><div><small>Good morning, {name} ✦</small><h2>Discover<span>.</span></h2></div><button className="ob-round ob-avatar" onClick={() => setScreen("profile")}><UserRound size={20} /></button></div><div className="ob-progress-banner"><div><span className="ob-label">YOUR JOURNEY</span><h3>You're writing<br />your own story.</h3><small>{completed} of {chapters.length} chapters complete</small></div><div className="ob-progress-circle"><strong>{Math.round(completed / chapters.length * 100)}%</strong></div><div className="ob-banner-deco">✦</div></div><div className="ob-quicklinks">{[{
              I: Route,
              t: "Pathways",
              s: "pathways"
            }, {
              I: Compass,
              t: "Explore",
              s: "pathways"
            }, {
              I: ChartPie,
              t: "Progress",
              s: "progress"
            }, {
              I: UserRound,
              t: "Profile",
              s: "profile"
            }].map(({
              I,
              t,
              s
            }) => <button onClick={() => setScreen(s)} key={t}><span><I size={21} strokeWidth={1.75} /></span><small>{t}</small></button>)}</div><div className="ob-section-title"><h3>Your pathways</h3><button onClick={() => setScreen("pathways")}>See all <ArrowRight size={15} /></button></div><div className="ob-chapter-row">{pathways.map((_, i) => pathwayCard(i))}</div><div className="ob-section-title"><h3>Up next</h3></div>{completed < chapters.length ? <button className="ob-next" onClick={() => start(completed)}><span className="ob-next-icon"><Play size={21} fill={plum} /></span><span><b>{chapters[Math.min(completed, 2)].scenario}</b><small>My First Job · Short lesson + interactive story</small></span><ChevronRight size={19} /></button> : <button className="ob-next" onClick={() => setScreen("pathways")}><span className="ob-next-icon"><Check size={21}/></span><span><b>My First Job complete!</b><small>Explore upcoming pathways</small></span><ChevronRight size={19}/></button>}</div>}
{screen === "pathways" && <div className="ob-page">{top("Pathways", () => setScreen("home"))}<h2 className="ob-page-title">Choose your journey<span>.</span></h2><p className="ob-muted">Explore learning pathways for different stages of your career.</p><div className="ob-chapter-list">{pathways.map((_, i) => pathwayCard(i, true))}</div></div>}
{screen === "chapters" && <div className="ob-page">{top("Pathways", () => setScreen("pathways"))}<h2 className="ob-page-title">{pathways[pathway].title}<span>.</span></h2><p className="ob-muted">{pathways[pathway].sub}</p>{pathways[pathway].available ? <div className="ob-chapter-list">{chapters.map((_, i) => chapterCard(i, true))}</div> : <><div className="ob-tip"><Clock3 size={20}/><div><b>Coming soon</b><p>Preview the planned chapters for this pathway.</p></div></div>{pathways[pathway].chapters.map((title, i) => <div className="ob-milestone" key={title}><span><LockKeyhole size={20}/></span><div><b>{title}</b><small>Chapter {i + 1} · Planned</small></div></div>)}</>}</div>}
{screen === "chapter" && <div className="ob-page">{top("Chapter 0" + (chapter + 1), () => setScreen("chapters"))}<div className="ob-lesson-art" style={{
            background: active.color
          }}><div className="ob-orb large"><Icon size={75} strokeWidth={1.3} /></div><span className="ob-lesson-spark">✦</span></div><div className="ob-kicker">MICRO-LESSON · 1 OF 1</div><h2 className="ob-page-title">{active.lesson}<span>.</span></h2><p className="ob-muted">At work, there isn't always one perfect answer. Consider the context, communicate clearly, and think through the consequences before you act.</p><div className="ob-tip"><Sparkles size={20} /><div><b>Keep in mind</b><p>Good professional judgment is thoughtful, not just fast.</p></div></div>{pill("Enter the story", () => {
            setScreen("simulation");
            setStage(0);
          })}</div>}
{screen === "simulation" && <div className="ob-game"><div className="ob-game-scene"><div className="ob-game-top"><button className="ob-game-circle" onClick={() => setScreen("chapter")}><ArrowLeft size={19} /></button><span>CHAPTER 0{chapter + 1} · SCENE {stage + 1}</span><button className="ob-game-circle" onClick={() => setMuted(!muted)}>{muted ? <VolumeX size={19} /> : <Volume2 size={19} />}</button></div><div className="ob-office-window" /><div className="ob-office-desk" /><div className="ob-character"><div className="ob-head" /><div className="ob-body" /><div className="ob-neck" /></div><div className="ob-scene-label">THE WORKPLACE · 10:15 AM</div></div><div className="ob-game-bottom"><div className="ob-dialogue"><span>YOUR MANAGER</span><p>{stage === 0 ? active.description : stage === 1 ? "The situation changes. You have new information and limited time. How do you follow through?" : "Your choices lead to an outcome."}</p></div>{stage < 2 ? <><h3>What do you do?</h3>{(stage === 0 ? active.choices : ["Communicate your next step and verify details", "Proceed without checking the details", "Ask for more time without explaining why"]).map((t, i) => choiceButton(t, i, stage === 0 ? first : second, stage === 0 ? setFirst : setSecond))}{pill(stage === 0 ? "Continue the story" : "See what happens", () => {
                if (stage === 0) setStage(1);else {
                  setStage(2);
                  setScreen("feedback");
                }
              }, stage === 0 ? first < 0 : second < 0)}</> : pill("See your feedback", () => setScreen("feedback"))}</div></div>}
{screen === "feedback" && <div className="ob-page">{top("Your story", () => setScreen("chapters"))}<div className="ob-outcome-art"><Sparkles size={58} strokeWidth={1.1} /><span>SCENE COMPLETE</span></div><h2 className="ob-page-title">Every choice teaches something<span>.</span></h2><div className="ob-feedback-card"><span className="ob-kicker">YOUR OUTCOME</span><p>{first === 0 && second === 0 ? "You asked questions and followed through thoughtfully. Your communication helped prevent confusion." : "Your choices created tradeoffs. Reflect on what you knew, what you assumed, and what you could communicate more clearly."}</p></div><div className="ob-feedback-card"><span className="ob-kicker">REFLECTION</span><p>What would you do differently in a similar situation?</p><textarea value={reflect} onChange={e => setReflect(e.target.value)} placeholder="Write a quick reflection (optional)..." rows={3} /></div>{pill("Complete chapter", finish)}</div>}
{screen === "results" && <div className="ob-page">{top("Chapter complete", () => setScreen("chapters"))}<div className="ob-results-hero"><div className="ob-medal"><Check size={45} /></div><h2>Chapter complete!</h2><p>Another step toward workplace confidence.</p></div><div className="ob-feedback-card"><span className="ob-kicker">YOUR PROGRESS</span><h3>{completed} of {chapters.length} chapters</h3><div className="ob-bar"><span style={{
                width: completed / chapters.length * 100 + "%"
              }} /></div><p>{completed < chapters.length ? "Your next chapter is now unlocked." : "You've completed the prototype learning journey."}</p></div>{pill(completed < chapters.length ? "Explore next chapter" : "Return to dashboard", () => completed < chapters.length ? start(completed) : setScreen("home"))}<button className="ob-link" onClick={() => setScreen("progress")}>View all progress</button></div>}
{screen === "progress" && <div className="ob-page">{top("Progress", () => setScreen("home"))}<h2 className="ob-page-title">Look how far you've come<span>.</span></h2><div className="ob-progress-banner"><div><span className="ob-label">YOUR JOURNEY</span><h3>{completed} / {chapters.length} chapters</h3><small>Keep showing up for yourself.</small></div><div className="ob-progress-circle"><strong>{Math.round(completed / chapters.length * 100)}%</strong></div></div><div className="ob-section-title"><h3>Chapter milestones</h3></div>{chapters.map((c, i) => <div className="ob-milestone" key={i}><span style={{
              background: c.color
            }}>{i < completed ? <Check size={20} /> : i === completed ? <Play size={19} /> : <LockKeyhole size={19} />}</span><div><b>{c.title}</b><small>{i < completed ? "Completed" : i === completed ? "Ready to begin" : "Locked"}</small></div></div>)}<div className="ob-tip"><ShieldCheck size={21} /><div><b>Learning, not perfection</b><p>Onboarding tracks your decisions and completion, not a single right answer.</p></div></div></div>}
{screen === "profile" && <div className="ob-page">{top("Profile", () => setScreen("home"))}<div className="ob-profile-banner"><div className="ob-profile-avatar"><UserRound size={42} /></div><h2>{name}</h2><p>Your workplace journey</p></div><label className="ob-kicker">DISPLAY NAME</label><input className="ob-input" value={name} onChange={e => setName(e.target.value)} /><div className="ob-milestone"><span><Bookmark size={20} /></span><div><b>Saved chapters</b><small>{completed} completed in this preview</small></div></div><button className="ob-reset" onClick={() => {
            setCompleted(0);
            setFirst(-1);
            setSecond(-1);
            setScreen("home");
          }}><RotateCcw size={17} /> Reset demo progress</button></div>}
</div>{!["welcome", "simulation"].includes(screen) && bottom}<div className="ob-home-indicator" /></div></div>;
};