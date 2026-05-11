import { useState, useEffect, useRef } from "react";

// ─── GLOBAL STYLES (v2) ─────────────────────────────────────────────────────────
var CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&display=swap');
  :root {
    --y:#F5E642; --yd:#C8BB1A;
    --r:#FF4D1A; --rd:#C93A12;
    --g:#A8FF3E; --gd:#6FC418;
    --bg:#080c14; --s0:#0a0f1a; --s1:#0f172a; --s2:#1e293b;
    --t0:#e2e8f0; --t1:#94a3b8; --t2:#475569; --t3:#334155;
  }
  *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
  html,body{height:100%;overscroll-behavior:none;background:var(--bg)}
  body{font-family:'Syne',sans-serif;color:var(--t0);-webkit-tap-highlight-color:transparent;-webkit-font-smoothing:antialiased}
  button{font-family:'Syne',sans-serif;-webkit-tap-highlight-color:transparent}
  *{touch-action:manipulation}

  /* scanline — pointer-events:none so nothing blocks taps */
  .scan::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:9000;
    background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.02) 2px,rgba(0,0,0,0.02) 4px)}

  /* grid bg */
  .gbg{background-image:linear-gradient(rgba(245,230,66,0.025) 1px,transparent 1px),
    linear-gradient(90deg,rgba(245,230,66,0.025) 1px,transparent 1px);background-size:40px 40px}

  @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
  @keyframes slideIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
  @keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-5px)}40%{transform:translateX(5px)}60%{transform:translateX(-3px)}80%{transform:translateX(3px)}}
  @keyframes pip{0%,100%{box-shadow:0 0 4px currentColor}50%{box-shadow:0 0 12px currentColor}}

  .af{animation:float 3s ease-in-out infinite}
  .spin{animation:spin 1s linear infinite}
  .fu{animation:fadeUp 0.3s ease forwards}
  .si{animation:slideIn 0.3s ease}
  .shake{animation:shake 0.4s ease}

  /* ── Buttons ── */
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;
    border:none;border-radius:10px;cursor:pointer;font-family:'Syne',sans-serif;
    font-weight:800;transition:all 0.15s;min-height:48px;padding:12px 20px;font-size:14px;letter-spacing:0.03em}
  .btn:active{transform:scale(0.96)}
  .btn:disabled{opacity:0.4;cursor:not-allowed;transform:none!important;box-shadow:none!important}
  .by{background:var(--y);color:#000}
  .by:hover{background:#ffe830;box-shadow:0 0 20px rgba(245,230,66,0.4)}
  .br{background:var(--r);color:#fff}
  .br:hover{box-shadow:0 0 20px rgba(255,77,26,0.5)}
  .bg-btn{background:transparent;color:var(--t1);border:1px solid var(--s2)}
  .bg-btn:hover{border-color:#334155;color:var(--t0)}
  .bfw{width:100%}

  /* ── Nav ── */
  .tnav{position:sticky;top:0;z-index:200;background:rgba(8,12,20,0.96);
    backdrop-filter:blur(16px);border-bottom:1px solid var(--s2);
    height:52px;display:flex;align-items:center;padding:0 14px}
  .bnav{position:fixed;bottom:0;left:0;right:0;z-index:200;
    background:rgba(8,12,20,0.97);backdrop-filter:blur(16px);
    border-top:1px solid var(--s2);height:58px;display:flex;align-items:stretch}
  .bnb{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;
    gap:2px;border:none;background:transparent;cursor:pointer;padding:4px 2px;
    font-family:'Syne',sans-serif;font-size:9px;font-weight:700;color:var(--t3);transition:color 0.15s;min-height:48px}
  .bnb.on{color:var(--y)}
  .bnb .ni{font-size:17px}
  .dtabs{display:none}
  @media(min-width:720px){.dtabs{display:flex}.bnav{display:none}.page{padding:24px 24px 24px!important}}

  /* ── Page ── */
  .page{padding:14px 14px 80px;max-width:700px;margin:0 auto}

  /* ── Box / Label ── */
  .box{background:var(--s0);border:1px solid var(--s2);border-radius:12px;padding:14px}
  .lbl{font-family:'Space Mono',monospace;font-size:9px;color:var(--t3);letter-spacing:0.14em;text-transform:uppercase;margin-bottom:8px}

  /* ── Grids ── */
  .g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
  @media(max-width:380px){.g3{grid-template-columns:1fr 1fr}}

  /* ── Input ── */
  .inp{width:100%;background:var(--s1);border:1px solid var(--s2);border-radius:8px;
    padding:10px 12px;color:var(--t0);font-family:'Space Mono',monospace;font-size:13px;outline:none;min-height:48px}
  .inp:focus{border-color:rgba(245,230,66,0.5)}

  ::-webkit-scrollbar{width:3px}
  ::-webkit-scrollbar-thumb{background:var(--s2);border-radius:2px}
  @keyframes slideIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}

  /* ── New polish animations ── */
  @keyframes dmgPop{0%{opacity:1;transform:translateY(0) scale(1.2)}100%{opacity:0;transform:translateY(-44px) scale(0.8)}}
  @keyframes specialGlow{0%,100%{box-shadow:0 0 12px rgba(245,230,66,0.3)}50%{box-shadow:0 0 40px rgba(245,230,66,0.9),0 0 80px rgba(245,230,66,0.4)}}
  @keyframes burnRise{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-80px) scale(0.3)}}
  @keyframes victoryPop{0%{opacity:0;transform:scale(0.4) rotate(-8deg)}60%{transform:scale(1.15) rotate(2deg)}100%{opacity:1;transform:scale(1) rotate(0deg)}}
  @keyframes defeatDrop{0%{opacity:0;transform:scale(1.2) translateY(-20px)}100%{opacity:1;transform:scale(1) translateY(0)}}
  @keyframes rankUp{0%{opacity:0;transform:translateY(20px) scale(0.8)}50%{transform:translateY(-8px) scale(1.1)}100%{opacity:1;transform:translateY(0) scale(1)}}
  @keyframes xpFill{from{width:0%}to{width:var(--xp-target)}}
  @keyframes tooltipPulse{0%,100%{box-shadow:0 0 0 2px rgba(245,230,66,0.3)}50%{box-shadow:0 0 0 4px rgba(245,230,66,0.6)}}
  @keyframes burnMeter{0%{width:0%}100%{width:100%}}
  @keyframes confetti{0%{opacity:1;transform:translateY(0) rotate(0deg)}100%{opacity:0;transform:translateY(-100px) rotate(360deg)}}

  .dmg-pop{position:absolute;pointer-events:none;font-family:'Bebas Neue',sans-serif;font-size:28px;font-weight:900;z-index:100;animation:dmgPop 0.7s ease forwards}
  .special-glow{animation:specialGlow 0.6s ease}
  .victory-pop{animation:victoryPop 0.5s cubic-bezier(0.175,0.885,0.32,1.275) forwards}
  .defeat-drop{animation:defeatDrop 0.4s ease forwards}
  .rank-up{animation:rankUp 0.6s cubic-bezier(0.175,0.885,0.32,1.275) forwards}
  .tooltip-highlight{animation:tooltipPulse 1.5s ease infinite;border-radius:10px}

  /* Tooltip callout */
  .guide-tip{
    background:rgba(245,230,66,0.12);border:1px solid rgba(245,230,66,0.5);
    border-radius:10px;padding:8px 12px;font-size:11px;color:var(--y);
    line-height:1.5;margin-bottom:12px;position:relative;
  }
  .guide-tip::before{content:"💡 ";font-size:12px}
`;

// ═══════════════════════════════════════════════════════════
// CARD DATA  (PDF engine data + Lemon Arena flavour)
// ═══════════════════════════════════════════════════════════
var CARDS = {
  ZEST_BERSERKER:   { id:"ZEST_BERSERKER",   name:"Zest Berserker",   emoji:"🔥", color:"#f87171", rarity:"legendary",
    style:"Aggressive", passive:"First successful Attack deals +1 damage.",
    specialName:"Zest Frenzy", special:"If this Attack hits, deal +1 additional damage." },
  PEEL_GUARDIAN:    { id:"PEEL_GUARDIAN",    name:"Peel Guardian",    emoji:"🛡️", color:"#60a5fa", rarity:"epic",
    style:"Defensive",  passive:"Blocks the first incoming damage once per match. The shield breaks after use — it does not refresh between rounds.",
    specialName:"Hardened Peel", special:"Take 0 damage from all sources this entire slot." },
  CITRUS_SNIPER:    { id:"CITRUS_SNIPER",    name:"Citrus Sniper",    emoji:"🎯", color:"#fbbf24", rarity:"epic",
    style:"Precision",  passive:"First Precision cannot be reduced or prevented by passives.",
    specialName:"Deadeye Citrus", special:"Your Precision guarantees 1 damage even if it would normally deal 0." },
  LEMON_DUELIST:    { id:"LEMON_DUELIST",    name:"Lemon Duelist",    emoji:"⚔️", color:"#F5E642", rarity:"legendary",
    style:"Counter",    passive:"In Attack vs Attack, you take 0 damage; opponent still takes damage.",
    specialName:"Perfect Counter", special:"ATK vs ATK: you take 0 and deal +1 extra." },
  RIND_TANK:        { id:"RIND_TANK",        name:"Rind Tank",        emoji:"🧱", color:"#fb923c", rarity:"rare",
    style:"Build-up",   passive:"Each CounterCharge block gives +2 CC instead of +1.",
    specialName:"Thick Rind", special:"Gain +2 shield that absorbs incoming damage." },
  TRICK_LEMON:      { id:"TRICK_LEMON",      name:"Trick Lemon",      emoji:"🎲", color:"#e879f9", rarity:"epic",
    style:"Chaos",      passive:"First slot: your attack deals +1 if it hits.",
    specialName:"Citrus Trick", special:"Your move becomes Attack + Precision hybrid." },
  LEMON_STRATEGIST: { id:"LEMON_STRATEGIST", name:"Lemon Strategist", emoji:"🧠", color:"#34d399", rarity:"rare",
    style:"Control",    passive:"Reduce the first damage you would take by 1.",
    specialName:"Mind Squeeze", special:"Your damage this slot +1." },
  SOUR_PHANTOM:     { id:"SOUR_PHANTOM",     name:"Sour Phantom",     emoji:"👻", color:"#a78bfa", rarity:"epic",
    style:"Disrupt",    passive:"Reduce first damage taken to 1 (not 0).",
    specialName:"Phase Shift", special:"Cancel the opponent's move this slot entirely." },
};

var MOVE_META = {
  ATTACK:    { icon:"⚔️",  color:"#f87171", short:"ATK", desc:"Beats Precision (2 dmg). Blocked by Defense." },
  DEFENSE:   { icon:"🛡️",  color:"#60a5fa", short:"DEF", desc:"Blocks Attack, gain CounterCharge. Loses to Precision." },
  PRECISION: { icon:"🎯",  color:"#fbbf24", short:"PRE", desc:"Beats Defense (1 dmg). Loses to Attack (you both take dmg)." },
};

var NOTE_COLORS = { clash:"#f87171", block:"#60a5fa", pierce:"#fbbf24", shield:"#4ade80", special:"#e879f9", cancel:"#94a3b8", cc:"#fb923c" };

// ═══════════════════════════════════════════════════════════
// ARENA CHALLENGERS  (simulated two-sided opponents)
// ═══════════════════════════════════════════════════════════
var CHALLENGERS = [
  { name:"CitrusKing",   rank:2,  wins:128, losses:31, xp:16100, card:"CITRUS_SNIPER",    tagline:"Precision specialist" },
  { name:"ZestGod",      rank:3,  wins:115, losses:40, xp:14300, card:"ZEST_BERSERKER",   tagline:"Aggressive opener" },
  { name:"PeelMaster",   rank:4,  wins:98,  losses:44, xp:11800, card:"PEEL_GUARDIAN",    tagline:"Defensive tank" },
  { name:"SourPhantom",  rank:5,  wins:87,  losses:52, xp:10200, card:"SOUR_PHANTOM",     tagline:"Disruption ghost" },
  { name:"RindBoss",     rank:7,  wins:71,  losses:48, xp:8900,  card:"RIND_TANK",        tagline:"Counter-charge builder" },
  { name:"LemonLegend",  rank:8,  wins:66,  losses:55, xp:7600,  card:"LEMON_DUELIST",    tagline:"Counter master" },
  { name:"ArenaGhost",   rank:9,  wins:58,  losses:50, xp:6400,  card:"TRICK_LEMON",      tagline:"Chaos agent" },
  { name:"ZestyWhale",   rank:10, wins:52,  losses:61, xp:5800,  card:"LEMON_STRATEGIST", tagline:"Mind games" },
];

// Simulated arena feed — makes the arena feel alive
var STREAK_MILESTONES = [
  {day:1,  label:"First Daily Fight",  reward:"+50 XP",                    icon:"✅"},
  {day:3,  label:"Badge Progress",     reward:"3-day streak badge progress",icon:"🔥"},
  {day:5,  label:"Pack Fragment",      reward:"+1 Pack Fragment",           icon:"📦"},
  {day:7,  label:"Cosmetic Unlock",    reward:"Week 1 cosmetic card border",icon:"🎨"},
  {day:14, label:"Rare Streak Badge",  reward:"Dedicated Fighter badge",    icon:"🔥"},
  {day:21, label:"Pack Fragments",     reward:"+2 Pack Fragments",          icon:"📦"},
  {day:30, label:"Legendary Cosmetic", reward:"Iron Citrus title",          icon:"👑"},
  {day:60, label:"Seasonal Title",     reward:"Season Stalwart title",      icon:"🏆"},
];

var ARENA_FEED = [
  {text:"LemX_Kraken 👑 burned 0.060 LEMX in a ranked match",      time:"2m ago", color:"#ef4444"},
  {text:"CitrusKing climbed to Rank #2 with a 5-win streak",        time:"5m ago", color:"#fbbf24"},
  {text:"PeelMaster lost a 3-win streak to ZestGod",                time:"8m ago", color:"#94a3b8"},
  {text:"ZestGod opened an Arena Pack — got Lemon Duelist mastery", time:"11m ago",color:"#a78bfa"},
  {text:"SniperX landed a clutch Precision win in Sudden Death",    time:"14m ago",color:"#60a5fa"},
  {text:"840 LEMX burned platform-wide this season",                time:"today",  color:"#ef4444"},
];

var SIMULATED_LIVE = [
  { p1:"ZestGod",     p2:"CitrusKing",  tier:"$5",  lemxEntry:"0.30", winnerEarns:"~0.42", round:2 },
  { p1:"PeelMaster",  p2:"SourPhantom", tier:"$10", lemxEntry:"0.61", winnerEarns:"~0.85", round:1 },
  { p1:"RindBoss",    p2:"LemonLegend", tier:"$1",  lemxEntry:"0.06", winnerEarns:"~0.08", round:3 },
  { p1:"ArenaGhost",  p2:"ZestyWhale",  tier:"$5",  lemxEntry:"0.30", winnerEarns:"~0.42", round:1 },
];


var LEMX_PRICE = 16.50; // early-access price pinned
var TIERS = [
  { label:"$1",  usd:1,  lemx:0.06, burnPct:10, prizePct:70, seasonPct:10, treasuryPct:10, color:"#60a5fa" },
  { label:"$5",  usd:5,  lemx:0.30, burnPct:10, prizePct:70, seasonPct:10, treasuryPct:10, color:"#F5E642" },
  { label:"$10", usd:10, lemx:0.61, burnPct:10, prizePct:70, seasonPct:10, treasuryPct:10, color:"#f87171" },
];

// Identity tag per favourite card — cosmetic only
var IDENTITY_TAGS = {
  ZEST_BERSERKER:   {tag:"🔥 Berserker Main",   color:"#f87171"},
  PEEL_GUARDIAN:    {tag:"🛡 Guardian Main",     color:"#60a5fa"},
  CITRUS_SNIPER:    {tag:"🎯 Precision Spec",    color:"#fbbf24"},
  LEMON_DUELIST:    {tag:"⚔️ Duelist",           color:"#F5E642"},
  RIND_TANK:        {tag:"🧱 Tank Player",       color:"#fb923c"},
  TRICK_LEMON:      {tag:"🎲 Chaos Player",      color:"#e879f9"},
  LEMON_STRATEGIST: {tag:"🧠 Strategist",        color:"#34d399"},
  SOUR_PHANTOM:     {tag:"👻 Disruptor",         color:"#a78bfa"},
};

var LB = [
  { rank:1, name:"LemX_Kraken", wins:142, losses:23, xp:18420, card:"ZEST_BERSERKER",  badge:"👑", isKing:true, streak:9, mv:+1 },
  { rank:2, name:"CitrusKing",  wins:128, losses:31, xp:16100, card:"LEMON_DUELIST",   badge:"🥈" },
  { rank:3, name:"ZestGod",     wins:115, losses:40, xp:14300, card:"ZEST_BERSERKER",  badge:"🥉" },
  { rank:4, name:"PeelMaster",  wins:98,  losses:44, xp:11800, card:"PEEL_GUARDIAN",   badge:"⭐" },
  { rank:5, name:"AcidRain99",  wins:87,  losses:52, xp:10200, card:"TRICK_LEMON",     badge:"⭐" },
  { rank:6, name:"You",         wins:34,  losses:18, xp:4200,  card:"CITRUS_SNIPER",   badge:"🍋", isPlayer:true },
  { rank:7, name:"BerserkerX",  wins:29,  losses:22, xp:3400,  card:"RIND_TANK",       badge:"" },
  { rank:8, name:"GuardianOne", wins:22,  losses:31, xp:2800,  card:"LEMON_STRATEGIST",badge:"" },
];

// ═══════════════════════════════════════════════════════════
// LEMONQUEST INTEGRATION DATA
// ═══════════════════════════════════════════════════════════
var LQ_NFT_MOCK = [
  { name:"Sour Kurosawa",  rarity:"Legendary",  set:"Set #001", emoji:"🍋", color:"#F5E642" },
  { name:"Lemmy Mays",     rarity:"Uncommon",   set:"Set #001", emoji:"🌿", color:"#44FFAA" },
  { name:"Daigoro Lem",    rarity:"Legendary",  set:"Set #002", emoji:"🔥", color:"#f87171" },
  { name:"Chosen Lemon",   rarity:"Ultra Rare", set:"Set #003", emoji:"👑", color:"#e879f9" },
];

var LQ_FEATURED = LQ_NFT_MOCK[0]; // Sour Kurosawa

// Arena titles granted by LemonQuest NFT holdings — cosmetic only
var LQ_TITLES = {
  "Legendary": "👑 Legendary Holder",
  "Ultra Rare": "✨ Chosen One",
  "Uncommon":   "🌿 Set Collector",
  "Common":     "🍋 Lemon Collector",
};

// Set completion tracker (demo values)
var LQ_SET_PROGRESS = { owned:18, total:25, set:"Set #001" };

var LQ_PLAYER_FEATURED = {
  "LemX_Kraken": { name:"Chosen Lemon",   emoji:"👑", rarity:"Ultra Rare" },
  "CitrusKing":  { name:"Sour Kurosawa",  emoji:"🍋", rarity:"Legendary" },
  "ZestGod":     { name:"Daigoro Lem",    emoji:"🔥", rarity:"Legendary" },
  "PeelMaster":  { name:"Lemmy Mays",     emoji:"🌿", rarity:"Uncommon"  },
  "AcidRain99":  null,
  "You":         { name:"Sour Kurosawa",  emoji:"🍋", rarity:"Legendary" },
};


// ── DEMO / JUDGE MODE CONFIG ──
var DEMO_CONFIG = {
  playerCard: "LEMON_DUELIST",
  oppCard: "CITRUS_SNIPER",
  challengerIdx: 0, // CitrusKing
  tierIdx: 1, // $5 tier — judge demo
  // Predictable moves: player wins excitingly in ~2 rounds
  playerMoves: [
    [{move:"ATTACK",useSpecial:false},{move:"ATTACK",useSpecial:true},{move:"PRECISION",useSpecial:false}],
    [{move:"ATTACK",useSpecial:false},{move:"PRECISION",useSpecial:false},{move:"ATTACK",useSpecial:false}],
  ],
};

// ── GUIDE STEPS ──
var GUIDE_STEPS = {
  tier:   "Choose an arena tier. Higher tiers create larger testnet burns and rewards.",
  player: "Pick your fighter. Each card has a passive ability and one special you can use once per match.",
  ready:  "Two-sided stake: your entry + the challenger's entry form the total pot. A portion is testnet burned every match.",
  plan:   "Choose 3 moves per round. Attack, Defense, and Precision each counter different strategies.",
  special:"Use your special ability once per match for a powerful edge.",
  result: "Every match contributes to simulated LEMX burn and the season pool.",
};

// ─── BURN PARTICLES ────────────────────────────────────────────────────────────
function BurnParticles({ active }) {
  if (!active) return null;
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9500,overflow:"hidden"}}>
      {Array.apply(null,Array(12)).map((_,i)=>(
        <div key={i} style={{
          position:"absolute",
          left:`${8+i*7}%`,
          bottom:"15%",
          fontSize:`${16+Math.random()*14}px`,
          animation:`burnRise ${0.6+i*0.08}s ease forwards`,
          animationDelay:`${i*0.04}s`,
        }}>🔥</div>
      ))}
      {Array.apply(null,Array(8)).map((_,i)=>(
        <div key={"s"+i} style={{
          position:"absolute",
          left:`${15+i*9}%`,
          bottom:"10%",
          width:8,height:8,borderRadius:"50%",
          background:`hsl(${20+i*10},100%,60%)`,
          animation:`burnRise ${0.5+i*0.06}s ease forwards`,
          animationDelay:`${0.1+i*0.04}s`,
        }}/>
      ))}
    </div>
  );
}

// ─── DAMAGE POP ────────────────────────────────────────────────────────────────
function DamagePop({value,color,side}) {
  if(side===undefined)side="left";
  return (
    <div className="dmg-pop" style={{
      color:color,top:0,
      left:side==="left"?"50%":undefined,right:side!=="left"?"50%":undefined,
      textShadow:"0 0 12px "+color,
    }}>-{value}</div>
  );
}

// ─── RANK UP OVERLAY ───────────────────────────────────────────────────────────
function RankUpOverlay({ onDone }) {
  useEffect(()=>{ var t=setTimeout(onDone,2200); return()=>clearTimeout(t); },[]);
  return (
    <div style={{position:"fixed",inset:0,zIndex:9800,pointerEvents:"none",
      display:"flex",alignItems:"center",justifyContent:"center",
      background:"rgba(8,12,20,0.7)"}}>
      <div className="rank-up" style={{textAlign:"center"}}>
        <div style={{fontSize:64,marginBottom:8,filter:"drop-shadow(0 0 20px #F5E642)"}}>⬆️</div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:40,color:"var(--y)",
          letterSpacing:"0.1em",textShadow:"0 0 30px rgba(245,230,66,0.8)"}}>
          RANK UP!
        </div>
        <div style={{fontSize:14,color:"var(--t1)",marginTop:6}}>Your arena rank improved</div>
      </div>
    </div>
  );
}

// ─── CONFETTI (victory wow moment) ────────────────────────────────────────────
function ConfettiBlast() {
  var items = Array.apply(null,Array(20)).map((_,i)=>({
    left:`${Math.random()*100}%`,
    color:["#F5E642","#A8FF3E","#FF4D1A","#60a5fa","#e879f9"][i%5],
    delay:`${Math.random()*0.5}s`,
    size:`${10+Math.random()*14}px`,
  }));
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9600,overflow:"hidden"}}>
      {items.map((it,i)=>(
        <div key={i} style={{
          position:"absolute",top:"30%",left:it.left,
          width:it.size,height:it.size,borderRadius:"2px",
          background:it.color,
          animation:`confetti 1.2s ease forwards`,
          animationDelay:it.delay,
        }}/>
      ))}
    </div>
  );
}

// ─── GUIDE TOOLTIP ─────────────────────────────────────────────────────────────
function GuideTip({ text, onSkip }) {
  if(!text) return null;
  return (
    <div className="guide-tip" style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:8}}>
      <span style={{flex:1}}>{text}</span>
      <button onClick={onSkip} style={{background:"none",border:"none",cursor:"pointer",
        fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace",flexShrink:0,
        padding:"0 2px",lineHeight:"1.5"}}>skip</button>
    </div>
  );
}

// ─── NEXT PHASE SECTION ────────────────────────────────────────────────────────
function NextPhaseSection() {
  return (
    <div className="box" style={{background:"linear-gradient(135deg,rgba(168,255,62,0.05),var(--s0))",marginBottom:14}}>
      <div className="lbl">NEXT PHASE (POST-PROTOTYPE)</div>
      <div style={{fontSize:11,color:"var(--t1)",marginBottom:12,lineHeight:1.6}}>
        This prototype demonstrates the full gameplay and token-flow loop. The next phase connects Lemon Arena to real LEMX transactions and on-chain rewards.
      </div>
      {[
        "Real wallet connection",
        "Real LEMX staking",
        "On-chain burns (verifiable)",
        "Smart contract prize pools",
        "Live PvP matchmaking",
        "Ranked seasons with claimable rewards",
        "Wallet check for owned LemonQuest NFTs",
        "LemonQuest NFTs as Arena avatars",
        "LemonQuest profile badges + set-completion rewards",
        "Cosmetic Arena skins for NFT holders",
        "Collector-only tournaments",
        "Marketplace / trading links",
        "NFT-gated cosmetic smart contract integration",
      ].map((f,i)=>(
        <div key={f} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid var(--s2)"}}>
          <span style={{color:i>=6?"#c084fc":"var(--g)",fontSize:12,flexShrink:0}}>○</span>
          <span style={{fontSize:11,color:"var(--t2)"}}>{f}{i>=6&&<span style={{fontSize:8,color:"#c084fc",marginLeft:4,fontFamily:"'Space Mono',monospace"}}> · LemonQuest</span>}</span>
        </div>
      ))}
      <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
        🔮 Purple items = LemonQuest integration · Future mainnet launch
      </div>
    </div>
  );
}

// ─── FAIR PLAY NOTE ────────────────────────────────────────────────────────────
function FairPlayNote() {
  return (
    <div style={{padding:"8px 12px",background:"rgba(168,255,62,0.05)",
      border:"1px solid rgba(168,255,62,0.18)",borderRadius:8,
      fontSize:10,color:"var(--t2)",lineHeight:1.6}}>
      ⚖️ <strong style={{color:"var(--g)"}}>Fair Play:</strong> Lemon Arena is skill-first. Card mastery and LemonQuest NFT integrations are cosmetic or identity-based in this early-access build — they do not increase damage, health, or win chance. Free Play is available for practice. Only ranked matches affect rewards and rankings. Arena Challengers follow the same rules as players.
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// BATTLE ENGINE  (from PDF — untouched logic)
// ═══════════════════════════════════════════════════════════
function createState(playerId, cardId) {
  return { playerId, cardId, damageDealt:0, damageTaken:0, counterCharge:0, specialUsed:false,
    passiveFlags:{ zesterFirstAttackUsed:false, peelGuardianPreventUsed:false,
      citrusFirstPrecisionUsed:false, sourPhantomPreventUsed:false, strategistPreventUsed:false },
    rindShield:0, hardenedPeelActive:false };
}

function applyDmg(state, raw, notes, who) {
  if (raw <= 0) return 0;
  var d = raw;
  if (state.hardenedPeelActive) { notes.push({text:who+": Hardened Peel (special) blocks all "+d+" dmg!", type:"shield"}); return 0; }
  if (state.cardId==="PEEL_GUARDIAN" && !state.passiveFlags.peelGuardianPreventUsed) {
    notes.push({text:who+": Peel Guardian's shield blocks the hit! Shield is now broken.", type:"shield"});
    state.passiveFlags.peelGuardianPreventUsed=true; return 0;
  }
  if (state.cardId==="SOUR_PHANTOM" && !state.passiveFlags.sourPhantomPreventUsed) {
    var r=Math.max(0,d-1); notes.push({text:`${who}: Sour Phantom reduces first damage by 1`, type:"shield"});
    state.passiveFlags.sourPhantomPreventUsed=true; d=r;
  }
  if (state.cardId==="LEMON_STRATEGIST" && !state.passiveFlags.strategistPreventUsed && d>0) {
    notes.push({text:`${who}: Strategist passive reduces first damage by 1`, type:"shield"});
    state.passiveFlags.strategistPreventUsed=true; d=Math.max(0,d-1);
  }
  if (state.rindShield>0 && d>0) {
    var a=Math.min(state.rindShield,d); d-=a; state.rindShield-=a;
    notes.push({text:`${who}: Rind Shield absorbs ${a} dmg (${state.rindShield} left)`, type:"shield"});
  }
  if (d>0) state.damageTaken+=d;
  return d;
}

function stdMatchup(a, b, notes) {
  if (!a&&!b) return [0,0,false,false];
  if (!a) { notes.push({text:"Your move was cancelled — 0 dmg", type:"cancel"}); return [0,0,false,false]; }
  if (!b) { notes.push({text:"Opponent's move cancelled — 0 dmg", type:"cancel"}); return [0,0,false,false]; }
  if (a==="ATTACK"&&b==="ATTACK")     { notes.push({text:"⚔️ Attack vs Attack — both take 1", type:"clash"});   return [1,1,false,false]; }
  if (a==="ATTACK"&&b==="DEFENSE")    { notes.push({text:"🛡️ Attack blocked! Defender gains CounterCharge", type:"block"}); return [0,0,false,true]; }
  if (a==="DEFENSE"&&b==="ATTACK")    { notes.push({text:"🛡️ Attack blocked! You gain CounterCharge", type:"block"}); return [0,0,true,false]; }
  if (a==="ATTACK"&&b==="PRECISION")  { notes.push({text:"⚔️ Attack beats Precision! Atk:2 dmg, Prc:1 dmg", type:"clash"}); return [2,1,false,false]; }
  if (a==="PRECISION"&&b==="ATTACK")  { notes.push({text:"⚔️ Attack beats Precision! Atk:2 dmg, Prc:1 dmg", type:"clash"}); return [1,2,false,false]; }
  if (a==="DEFENSE"&&b==="DEFENSE")   { notes.push({text:"🛡️ Defense vs Defense — standoff", type:"block"}); return [0,0,false,false]; }
  if (a==="DEFENSE"&&b==="PRECISION") { notes.push({text:"🎯 Precision pierces Defense! 1 dmg, no CC", type:"pierce"}); return [0,1,false,false]; }
  if (a==="PRECISION"&&b==="DEFENSE") { notes.push({text:"🎯 Precision pierces Defense! 1 dmg, no CC", type:"pierce"}); return [1,0,false,false]; }
  if (a==="PRECISION"&&b==="PRECISION"){ notes.push({text:"🎯 Precision vs Precision — both take 1", type:"pierce"}); return [1,1,false,false]; }
  return [0,0,false,false];
}

function resolveSlot(sA, sB, inA, inB, ri, si) {
  var notes = [];
  sA.hardenedPeelActive = false; sB.hardenedPeelActive = false;
  var aS = !!inA.useSpecial && !sA.specialUsed;
  var bS = !!inB.useSpecial && !sB.specialUsed;
  if (aS) { sA.specialUsed=true; notes.push({text:`✨ You use: ${CARDS[sA.cardId].specialName}!`, type:"special"}); }
  if (bS) { sB.specialUsed=true; notes.push({text:`✨ Opp uses: ${CARDS[sB.cardId].specialName}!`, type:"special"}); }
  if (aS&&sA.cardId==="PEEL_GUARDIAN") sA.hardenedPeelActive=true;
  if (bS&&sB.cardId==="PEEL_GUARDIAN") sB.hardenedPeelActive=true;
  if (aS&&sA.cardId==="RIND_TANK") { sA.rindShield+=2; notes.push({text:`Thick Rind: +2 shield (total ${sA.rindShield})`, type:"shield"}); }
  if (bS&&sB.cardId==="RIND_TANK") { sB.rindShield+=2; notes.push({text:`Opp Thick Rind: +2 shield (total ${sB.rindShield})`, type:"shield"}); }
  var aBlocked = bS&&sB.cardId==="SOUR_PHANTOM";
  var bBlocked = aS&&sA.cardId==="SOUR_PHANTOM";
  if (aBlocked) notes.push({text:"👻 Phase Shift cancels YOUR move!", type:"cancel"});
  if (bBlocked) notes.push({text:"👻 Phase Shift cancels OPPONENT'S move!", type:"cancel"});
  var aTrick = aS&&sA.cardId==="TRICK_LEMON";
  var bTrick = bS&&sB.cardId==="TRICK_LEMON";
  var rA=0,rB=0,ccA=false,ccB=false;
  if (aTrick&&!aBlocked) {
    notes.push({text:"🃏 Citrus Trick: your move = Attack + Precision!", type:"special"});
    if (!bBlocked) {
      if (inB.move==="DEFENSE") { rA=1; notes.push({text:"Citrus Trick pierces Defense — 1 dmg", type:"pierce"}); }
      else { rA=1; rB=1; notes.push({text:`Citrus Trick vs ${inB.move}: both take 1`, type:"clash"}); }
    } else { rA=1; }
  } else if (bTrick&&!bBlocked) {
    notes.push({text:"🃏 Opp Citrus Trick: Attack + Precision!", type:"special"});
    if (!aBlocked) {
      if (inA.move==="DEFENSE") { rB=1; notes.push({text:"Citrus Trick pierces your Defense — 1 dmg", type:"pierce"}); }
      else { rA=1; rB=1; notes.push({text:`Opp Citrus Trick vs ${inA.move}: both take 1`, type:"clash"}); }
    } else { rB=1; }
  } else {
    [rA,rB,ccA,ccB] = stdMatchup(aBlocked?null:inA.move, bBlocked?null:inB.move, notes);
  }
  // CounterCharge application
  if (!aTrick&&rA>0&&inA.move==="ATTACK"&&sA.counterCharge>0&&!aBlocked) {
    notes.push({text:`⚡ You spend ${sA.counterCharge} CounterCharge: +${sA.counterCharge} dmg!`, type:"cc"});
    rA+=sA.counterCharge; sA.counterCharge=0;
  }
  if (!bTrick&&rB>0&&inB.move==="ATTACK"&&sB.counterCharge>0&&!bBlocked) {
    notes.push({text:`⚡ Opp spends ${sB.counterCharge} CounterCharge: +${sB.counterCharge} dmg!`, type:"cc"});
    rB+=sB.counterCharge; sB.counterCharge=0;
  }
  var ccGA = sA.cardId==="RIND_TANK"?2:1, ccGB = sB.cardId==="RIND_TANK"?2:1;
  if (ccA) { sA.counterCharge+=ccGA; notes.push({text:`⚡ You gain ${ccGA} CounterCharge (total: ${sA.counterCharge})`, type:"cc"}); }
  if (ccB) { sB.counterCharge+=ccGB; notes.push({text:`⚡ Opp gains ${ccGB} CounterCharge (total: ${sB.counterCharge})`, type:"cc"}); }
  // Zest Berserker passive + special
  if (rA>0&&inA.move==="ATTACK"&&!aBlocked&&sA.cardId==="ZEST_BERSERKER"&&!sA.passiveFlags.zesterFirstAttackUsed) {
    rA+=1; sA.passiveFlags.zesterFirstAttackUsed=true; notes.push({text:"🔥 Zest Berserker: first attack +1!", type:"special"});
  }
  if (rB>0&&inB.move==="ATTACK"&&!bBlocked&&sB.cardId==="ZEST_BERSERKER"&&!sB.passiveFlags.zesterFirstAttackUsed) {
    rB+=1; sB.passiveFlags.zesterFirstAttackUsed=true; notes.push({text:"🔥 Opp Zest Berserker: first attack +1!", type:"special"});
  }
  if (rA>0&&inA.move==="ATTACK"&&!aBlocked&&aS&&sA.cardId==="ZEST_BERSERKER") { rA+=1; notes.push({text:"🔥 Zest Frenzy: +1 more!", type:"special"}); }
  if (rB>0&&inB.move==="ATTACK"&&!bBlocked&&bS&&sB.cardId==="ZEST_BERSERKER") { rB+=1; notes.push({text:"🔥 Opp Zest Frenzy: +1 more!", type:"special"}); }
  // Lemon Duelist passive + special
  if (inA.move==="ATTACK"&&inB.move==="ATTACK"&&!aBlocked&&!bBlocked) {
    if (sA.cardId==="LEMON_DUELIST") { rB=0; notes.push({text:"⚔️ Lemon Duelist: you take 0 in ATK clash", type:"shield"}); }
    if (sB.cardId==="LEMON_DUELIST") { rA=0; notes.push({text:"⚔️ Opp Lemon Duelist: they take 0 in ATK clash", type:"shield"}); }
    if (aS&&sA.cardId==="LEMON_DUELIST") { rB=0; rA+=1; notes.push({text:"⚔️ Perfect Counter: you take 0, deal +1!", type:"special"}); }
    if (bS&&sB.cardId==="LEMON_DUELIST") { rA=0; rB+=1; notes.push({text:"⚔️ Opp Perfect Counter: they take 0, deal +1!", type:"special"}); }
  }
  // Citrus Sniper passive + special
  if (rA>0&&inA.move==="PRECISION"&&!aBlocked&&sA.cardId==="CITRUS_SNIPER"&&!sA.passiveFlags.citrusFirstPrecisionUsed) {
    notes.push({text:"🎯 Citrus Sniper: first Precision unblockable!", type:"pierce"});
    sA.passiveFlags.citrusFirstPrecisionUsed=true;
    var fd=rA; rA=0; sB.damageTaken+=fd; sA.damageDealt+=fd;
    notes.push({text:`Unblockable Precision deals ${fd} dmg!`, type:"pierce"});
  }
  if (aS&&sA.cardId==="CITRUS_SNIPER"&&inA.move==="PRECISION"&&!aBlocked&&rA===0) { rA=1; notes.push({text:"🎯 Deadeye: guaranteed 1 dmg!", type:"special"}); }
  if (bS&&sB.cardId==="CITRUS_SNIPER"&&inB.move==="PRECISION"&&!bBlocked&&rB===0) { rB=1; notes.push({text:"🎯 Opp Deadeye: guaranteed 1 dmg!", type:"special"}); }
  // Lemon Strategist special
  if (aS&&sA.cardId==="LEMON_STRATEGIST"&&rA>0&&!aBlocked) { rA+=1; notes.push({text:"🧠 Mind Squeeze: +1 dmg!", type:"special"}); }
  if (bS&&sB.cardId==="LEMON_STRATEGIST"&&rB>0&&!bBlocked) { rB+=1; notes.push({text:"🧠 Opp Mind Squeeze: +1 dmg!", type:"special"}); }
  // Trick Lemon first-slot passive
  if (si===0&&sA.cardId==="TRICK_LEMON"&&rA>0&&!aBlocked) { rA+=1; notes.push({text:"🃏 Trick Lemon: first slot +1 dmg!", type:"special"}); }
  if (si===0&&sB.cardId==="TRICK_LEMON"&&rB>0&&!bBlocked) { rB+=1; notes.push({text:"🃏 Opp Trick Lemon: first slot +1 dmg!", type:"special"}); }
  var dOnB = applyDmg(sB, rA, notes, "Opp");
  var dOnA = applyDmg(sA, rB, notes, "You");
  sA.damageDealt+=dOnB; sB.damageDealt+=dOnA;
  // Clutch callout labels
  if (dOnB>=3) notes.push({text:"🔥 Big Hit — "+dOnB+" damage!", type:"special"});
  if (dOnA>=3) notes.push({text:"⚠️ Heavy hit — "+dOnA+" damage taken!", type:"loss"});
  if (rA>0&&dOnB===0&&!aBlocked) notes.push({text:"🎯 Clean Precision landed!", type:"win"});
  if (rA>0&&dOnB===0&&aBlocked)  notes.push({text:"🛡 Perfect Block!", type:"shield"});
  return { aDealt:dOnB, bDealt:dOnA, aSpecial:aS, bSpecial:bS, notes,
    roundIndex:ri, slotIndex:si,
    playerAMove:inA.move, playerBMove:inB.move,
    playerACC:sA.counterCharge, playerBCC:sB.counterCharge,
    playerAShield:sA.rindShield, playerBShield:sB.rindShield };
}

function runBattle(inputA, inputB, startHP) {
  var hp = (startHP && startHP > 0) ? startHP : 4;
  var sA = createState(inputA.playerId, inputA.cardId);
  var sB = createState(inputB.playerId, inputB.cardId);
  var log = []; var total = 0;
  for (var ri=0; ri<inputA.rounds.length; ri++) {
    for (var si=0; si<3; si++) {
      total++;
      var r = resolveSlot(sA, sB, inputA.rounds[ri][si], inputB.rounds[ri][si], ri, si);
      log.push(r);
      var aW = sB.damageTaken>=hp, bW = sA.damageTaken>=hp;
      if (aW&&bW) {
        // Both KO'd same slot — compare damage dealt THIS slot only (not cumulative)
        // aDealt = damage player dealt to opponent this slot; bDealt = damage opponent dealt to player
        var slotDmgA = r.aDealt; // what player dealt this slot
        var slotDmgB = r.bDealt; // what opponent dealt this slot
        if (slotDmgA > slotDmgB) {
          // Player dealt more damage — player wins immediately, no overtime
          r.notes = (r.notes||[]).concat([
            {text:"Both fighters were knocked out.", type:"neutral"},
            {text:"You dealt "+slotDmgA+" damage this round. Opponent dealt "+slotDmgB+".", type:"neutral"},
            {text:"You win by higher final-round damage!", type:"win"},
          ]);
          return {winner:"player",draw:false,log,totalSlotsResolved:total,
            finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
        } else if (slotDmgB > slotDmgA) {
          // Opponent dealt more — opponent wins immediately
          r.notes = (r.notes||[]).concat([
            {text:"Both fighters were knocked out.", type:"neutral"},
            {text:"You dealt "+slotDmgA+" damage this round. Opponent dealt "+slotDmgB+".", type:"neutral"},
            {text:"Opponent wins by higher final-round damage.", type:"loss"},
          ]);
          return {winner:"opponent",draw:false,log,totalSlotsResolved:total,
            finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
        } else {
          // Equal damage dealt — true tie, overtime required
          r.notes = (r.notes||[]).concat([
            {text:"Both fighters were knocked out.", type:"neutral"},
            {text:"You dealt "+slotDmgA+" damage. Opponent dealt "+slotDmgB+" damage.", type:"neutral"},
            {text:"Damage is equal — Overtime begins!", type:"overtime"},
          ]);
          return {winner:null,draw:false,needsOvertime:true,log,totalSlotsResolved:total,
            finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
        }
      }
      if (aW) return {winner:"player",  draw:false,log,totalSlotsResolved:total,finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
      if (bW) return {winner:"opponent",draw:false,log,totalSlotsResolved:total,finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
    }
  }
  // Rounds exhausted without a KO — no winner yet, battle continues
  return {winner:null,draw:false,log,totalSlotsResolved:total,finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
}

// ═══════════════════════════════════════════════════════════
// DAILY MODE ENGINE
// ═══════════════════════════════════════════════════════════

// Chaos modifiers — applied equally both sides each round
var DAILY_MODES = [
  {
    id:"mirror_match",    emoji:"🪞", name:"Mirror Match",
    color:"#60a5fa",      difficulty:"Medium",
    challenge:"Your opponent mirrors your every card. Same kit, different skill.",
    opponentCard:null,
    description:"Both fighters use the same card. Pure skill decides the winner.",
    rules:["Both players use the same card","No card advantage","Specials still work","Win by outsmarting, not outgearing"],
  },
  {
    id:"limited_arsenal", emoji:"🏴", name:"Limited Arsenal",
    color:"#fb923c",      difficulty:"Medium",
    challenge:"Three cards. Choose wisely.",
    opponentCard:"RIND_TANK",
    description:"Only 3 cards are available for selection this fight. No swapping mid-match.",
    rules:["Only 3 cards available","Pick carefully before the fight","Specials still work","Opponent uses the same restriction"],
  },
  {
    id:"chaos_mode",      emoji:"🌀", name:"Chaos Mode",
    color:"#e879f9",      difficulty:"Hard",
    challenge:"The rules change every round. Adapt or lose.",
    opponentCard:"TRICK_LEMON",
    description:"A random modifier activates each round. You won't know what hits next.",
    rules:["Random modifier each round","Modifier affects both players","Specials still work","Read the chaos clue before you move"],
  },
  {
    id:"boss_fight",      emoji:"👹", name:"Boss Fight",
    color:"#f87171",      difficulty:"Medium",
    challenge:"The Boss telegraphs every move — but only if you can track it.",
    opponentCard:"RIND_TANK",
    description:"The Boss uses a repeating multi-step pattern. Watch each round carefully to learn the sequence and predict future moves.",
    rules:["Boss follows a hidden repeating pattern","Longer sequence — harder to predict","Watch carefully to crack the rhythm","Once you identify the pattern, exploit the window"],
  },
  {
    id:"no_specials",     emoji:"🚫", name:"No Specials",
    color:"#94a3b8",      difficulty:"Easy",
    challenge:"Pure moves only. No special abilities.",
    opponentCard:"LEMON_DUELIST",
    description:"Special abilities are fully disabled. Moves and reading your opponent are everything.",
    rules:["Specials disabled for both players","Pure move triangle: Attack beats Defense beats Precision","No passive effects","Cleanest test of core skill"],
  },
  {
    id:"precision_only",  emoji:"🎯", name:"Precision Only",
    color:"#fbbf24",      difficulty:"Hard",
    challenge:"Every slot is Precision. Win by using it smarter.",
    opponentCard:"CITRUS_SNIPER",
    description:"All three slots are forced to Precision. The winner is decided by special timing and card stats alone.",
    rules:["All moves are Precision","Specials still available","Card stats and specials decide the winner","No move variety — pure reading"],
  },
  {
    id:"sudden_death",    emoji:"💀", name:"Sudden Death",
    color:"#ef4444",      difficulty:"Expert",
    challenge:"First clean hit decides the match. No second chances.",
    opponentCard:"ZEST_BERSERKER",
    description:"First player to deal damage wins immediately. If both hit at the same time, the round ties and continues as overtime.",
    rules:["First hit wins the match","Simultaneous hit = tied round = overtime","Specials can block the decisive hit","Ultra high stakes — one mistake ends it"],
  },
];

var CHAOS_MODS = [
  {id:"atk_boost",  label:"⚡ Attack Boost",       desc:"Attack damage +1 for both players this round.",       fn:function(rA,rB,mA,mB){return [mA.move==="ATTACK"?rA+1:rA, mB.move==="ATTACK"?rB+1:rB];}},
  {id:"def_boost",  label:"🛡️ Defense Boost",       desc:"Defense prevents +1 extra damage this round.",        fn:function(rA,rB,mA,mB){return [mA.move==="DEFENSE"&&rA>0?Math.max(0,rA-1):rA, mB.move==="DEFENSE"&&rB>0?Math.max(0,rB-1):rB];}},
  {id:"pre_boost",  label:"🎯 Precision Boost",     desc:"Precision deals +1 damage this round.",               fn:function(rA,rB,mA,mB){return [mA.move==="PRECISION"?rA+1:rA, mB.move==="PRECISION"?rB+1:rB];}},
  {id:"no_spec",    label:"🚫 Specials Suppressed", desc:"All special abilities are disabled this round.",      fn:function(rA,rB){return [rA,rB];}}, // suppression handled at move level
];

// Pick a deterministic chaos mod for (roundIndex, dayOfYear)
function getChaosModForRound(roundIndex) {
  var d = new Date();
  var doy = Math.floor((d - new Date(d.getFullYear(),0,0))/(1000*60*60*24));
  return CHAOS_MODS[(doy + roundIndex) % CHAOS_MODS.length];
}

// ─── BOSS FIGHT PATTERN SYSTEM ─────────────────────────────
// Long patterns (4-6 moves) chosen once per match, stable through overtime.
// No two identical moves more than twice in a row.
// All three move types appear at least once.
// Pattern is never revealed to the player — only what was played is shown.

var _bossPatternCache = null;

// Pool of handcrafted valid patterns (length 4-6, balanced, no triple-runs)
var BOSS_PATTERNS = [
  // Length 4
  ["ATTACK","DEFENSE","PRECISION","ATTACK"],
  ["DEFENSE","PRECISION","ATTACK","DEFENSE"],
  ["PRECISION","ATTACK","DEFENSE","PRECISION"],
  ["ATTACK","PRECISION","DEFENSE","ATTACK"],
  ["DEFENSE","ATTACK","PRECISION","DEFENSE"],
  ["PRECISION","DEFENSE","ATTACK","PRECISION"],
  // Length 5
  ["ATTACK","DEFENSE","PRECISION","ATTACK","DEFENSE"],
  ["DEFENSE","PRECISION","ATTACK","PRECISION","DEFENSE"],
  ["ATTACK","PRECISION","ATTACK","DEFENSE","PRECISION"],
  ["PRECISION","ATTACK","DEFENSE","ATTACK","PRECISION"],
  ["DEFENSE","ATTACK","PRECISION","DEFENSE","ATTACK"],
  ["ATTACK","DEFENSE","ATTACK","PRECISION","DEFENSE"],
  // Length 6
  ["ATTACK","DEFENSE","PRECISION","DEFENSE","ATTACK","PRECISION"],
  ["DEFENSE","ATTACK","PRECISION","ATTACK","DEFENSE","PRECISION"],
  ["PRECISION","ATTACK","DEFENSE","PRECISION","ATTACK","DEFENSE"],
  ["ATTACK","PRECISION","DEFENSE","ATTACK","PRECISION","DEFENSE"],
  ["DEFENSE","PRECISION","ATTACK","DEFENSE","ATTACK","PRECISION"],
  ["PRECISION","DEFENSE","ATTACK","PRECISION","DEFENSE","ATTACK"],
];

function getBossPattern() {
  if (!_bossPatternCache) {
    _bossPatternCache = BOSS_PATTERNS[Math.floor(Math.random() * BOSS_PATTERNS.length)];
  }
  return _bossPatternCache;
}

function resetBossPattern() {
  _bossPatternCache = null;
}

// globalSlot keeps increasing through overtime — pattern continues unbroken
function bossMove(roundIndex, slotIndex) {
  var pattern = getBossPattern();
  var globalSlot = roundIndex * 3 + slotIndex;
  return {move: pattern[globalSlot % pattern.length], useSpecial: false};
}

// Apply chaos modifier to resolved damages
function applyChaosModifier(mod, dA, dB, mA, mB) {
  if (!mod || mod.id === "no_spec") return [dA, dB];
  return mod.fn(dA, dB, mA, mB);
}

// runSuddenDeath — first hit wins
function runSuddenDeath(playerCardId, oppCardId, playerMoves, aiMoves_) {
  var sA = createState("player",   playerCardId);
  var sB = createState("opponent", oppCardId);
  var log = [];
  var sdWinner = null, sdReason = "", sdSlot = -1;
  for (var si = 0; si < 3; si++) {
    var slotResult = resolveSlot(sA, sB, playerMoves[si], aiMoves_[si], 0, si);
    log.push(slotResult);
    var dA = slotResult.aDealt, dB = slotResult.bDealt;
    if (dA > 0 && dB === 0) {
      sdWinner = "player"; sdSlot = si;
      sdReason = "You landed the first hit. You win!"; break;
    } else if (dB > 0 && dA === 0) {
      sdWinner = "opponent"; sdSlot = si;
      sdReason = "Opponent landed the first hit. You lose."; break;
    } else if (dA > 0 && dB > 0) {
      // Both hit simultaneously — no random winner, trigger overtime
      sdSlot = si;
      sdReason = "Both players landed a hit at the same time. Overtime begins.";
      return {
        winner:null, reason:sdReason, firstHitSlot:sdSlot, log,
        totalSlotsResolved:sdSlot+1,
        finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt},
        isSuddenDeath:true, needsOvertime:true,
      };
    }
  }
  return {
    winner:sdWinner, reason:sdReason, firstHitSlot:sdSlot, log,
    totalSlotsResolved:sdSlot>=0?sdSlot+1:3,
    finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt},
    isSuddenDeath:true,
  };
}

// runNoSpecials — same as normal but strips all useSpecial flags
function runNoSpecials(playerCardId, oppCardId, playerMoves, aiMoves_, roundIndex) {
  var sA = createState("player",   playerCardId);
  var sB = createState("opponent", oppCardId);
  var log = [];
  var cleanP = playerMoves.map(function(m){return {move:m.move, useSpecial:false};});
  var cleanA = aiMoves_.map(function(m){return {move:m.move, useSpecial:false};});
  // Disable Zest Berserker passive too (passiveFlags pre-set to used so bonus never fires)
  sA.passiveFlags.zesterFirstAttackUsed = true;
  sA.passiveFlags.citrusFirstPrecisionUsed = true;
  sB.passiveFlags.zesterFirstAttackUsed = true;
  sB.passiveFlags.citrusFirstPrecisionUsed = true;
  // Also suppress Peel Guardian first-hit reduction by marking it used
  sA.firstHitAbsorbed = true;
  sB.firstHitAbsorbed = true;
  for (var si = 0; si < 3; si++) {
    var r = resolveSlot(sA, sB, cleanP[si], cleanA[si], roundIndex, si);
    r.notes = [{text:"🚫 No Specials: all abilities disabled.", type:"mode"}].concat(r.notes||[]);
    log.push(r);
  }
  return {log, finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}, noSpecials:true};
}

// runPrecisionOnly — forces both players to use PRECISION every slot
function runPrecisionOnly(playerCardId, oppCardId, playerMoves, aiMoves_, roundIndex) {
  var sA = createState("player",   playerCardId);
  var sB = createState("opponent", oppCardId);
  var log = [];
  // Override all moves to PRECISION; preserve useSpecial flag
  var forcedP = playerMoves.map(function(m){return {move:"PRECISION", useSpecial:m.useSpecial};});
  var forcedA = aiMoves_.map(function(m){return {move:"PRECISION", useSpecial:m.useSpecial};});
  for (var si = 0; si < 3; si++) {
    var r = resolveSlot(sA, sB, forcedP[si], forcedA[si], roundIndex, si);
    r.notes = [{text:"🎯 Precision Only: all moves overridden to Precision.", type:"mode"}].concat(r.notes||[]);
    log.push(r);
  }
  return {log, finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}, precisionOnly:true};
}

// runChaosRound — apply one random modifier per round
function runChaosRound(playerCardId, oppCardId, playerMoves, aiMoves_, roundIndex, existingState) {
  var sA = existingState ? existingState.sA : createState("player",   playerCardId);
  var sB = existingState ? existingState.sB : createState("opponent", oppCardId);
  var mod = getChaosModForRound(roundIndex);
  var log = [];
  // If mod suppresses specials, strip them
  var cleanP = mod.id==="no_spec" ? playerMoves.map(function(m){return {move:m.move,useSpecial:false};}) : playerMoves;
  var cleanA = mod.id==="no_spec" ? aiMoves_.map(function(m){return {move:m.move,useSpecial:false};}) : aiMoves_;
  for (var si = 0; si < 3; si++) {
    var r = resolveSlot(sA, sB, cleanP[si], cleanA[si], roundIndex, si);
    // Post-process: apply chaos damage modifier to this slot
    var result = applyChaosModifier(mod, r.aDealt, r.bDealt, cleanP[si], cleanA[si]);
    var adjA = result[0], adjB = result[1];
    var delta_A = adjA - r.aDealt, delta_B = adjB - r.bDealt;
    if (delta_A !== 0 || delta_B !== 0) {
      sA.damageDealt += delta_A; sB.damageDealt += delta_B;
      sA.damageTaken += delta_B; sB.damageTaken += delta_A;
      r.aDealt = adjA; r.bDealt = adjB;
    }
    r.chaosMod = mod;
    r.notes = [{text:"🌀 Chaos: "+mod.desc, type:"chaos"}].concat(r.notes||[]);
    log.push(r);
  }
  return {log, sA, sB, mod, finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
}

// runBossRound — boss follows fixed pattern; player plays normally
function runBossRound(playerCardId, oppCardId, playerMoves, roundIndex, existingState) {
  var sA = existingState ? existingState.sA : createState("player",   playerCardId);
  var sB = existingState ? existingState.sB : createState("opponent", oppCardId);
  var log = [];
  for (var si = 0; si < 3; si++) {
    var bossMv = bossMove(roundIndex, si);
    var r = resolveSlot(sA, sB, playerMoves[si], bossMv, roundIndex, si);
    r.bossPattern = bossMv.move;
     var bossNote = "👹 Boss plays: "+bossMv.move;
     var globalBossSlot = roundIndex * 3 + si;
     if (globalBossSlot > 0 && globalBossSlot % getBossPattern().length === 0) {
       bossNote += " — pattern repeating…";
     } else if (globalBossSlot >= getBossPattern().length - 1) {
       bossNote += " — you notice a rhythm forming";
     } else if (globalBossSlot === 0) {
       bossNote += " — round 1, no pattern yet";
     } else {
       bossNote += " — the pattern continues";
     }
     r.notes = [{text:bossNote, type:"boss"}].concat(r.notes||[]);
    log.push(r);
  }
  return {log, sA, sB, finalScore:{playerA:sA.damageDealt,playerB:sB.damageDealt}};
}

// ═══════════════════════════════════════════════════════════
// AI MOVE OVERRIDES for daily modes
// ═══════════════════════════════════════════════════════════
// Build AI moves respecting daily mode constraints
function aiMovesForMode(cardId, ri, specialUsed, dailyModeId, chaosModId) {
  // Boss fight: always use fixed pattern regardless of card
  if (dailyModeId === "boss_fight") {
    return [{move:bossMove(ri,0).move,useSpecial:false},{move:bossMove(ri,1).move,useSpecial:false},{move:bossMove(ri,2).move,useSpecial:false}];
  }
  // No specials: strip useSpecial
  var base = aiMoves(cardId, ri, specialUsed);
  if (dailyModeId === "no_specials") {
    return base.map(function(m){return {move:m.move,useSpecial:false};});
  }
  // Chaos + spec suppressed this round
  if (dailyModeId === "chaos_mode" && chaosModId === "no_spec") {
    return base.map(function(m){return {move:m.move,useSpecial:false};});
  }
  // Precision only: force all moves to PRECISION
  if (dailyModeId === "precision_only") {
    return [{move:"PRECISION",useSpecial:base[0].useSpecial},{move:"PRECISION",useSpecial:false},{move:"PRECISION",useSpecial:false}];
  }
  return base;
}




// ═══════════════════════════════════════════════════════════
// AI
// ═══════════════════════════════════════════════════════════
// ═══════════════════════════════════════════════════════════
// SHARED MOVE VALIDATION  (player and AI use the same rules)
// ═══════════════════════════════════════════════════════════

// Per-round action limits. Default: PRECISION once, ATK/DEF unlimited.
var ACTION_LIMITS = {
  PRECISION: 1,
  ATTACK:    3,   // effectively unlimited within a 3-slot round
  DEFENSE:   3,
};

// Given an ordered array of move strings, enforce per-round limits.
// Returns a new array with any violations replaced by the best legal fallback.
// Safe to call on both player moves and AI moves — shared logic, same rules.
function validateRoundMoves(rawMoves) {
  var usage = { ATTACK:0, DEFENSE:0, PRECISION:0 };
  var out = [];
  for (var i = 0; i < rawMoves.length; i++) {
    var mv = rawMoves[i];
    var limit = ACTION_LIMITS[mv] !== undefined ? ACTION_LIMITS[mv] : 1;
    if (usage[mv] !== undefined && usage[mv] < limit) {
      // Legal — accept it
      usage[mv] = (usage[mv]||0) + 1;
      out.push(mv);
    } else {
      // Illegal duplicate — find best fallback
      var fallback = null;
      for (var f = 0; f < ["ATTACK","DEFENSE","PRECISION"].length; f++) {
        var candidate = ["ATTACK","DEFENSE","PRECISION"][f];
        var cLimit = ACTION_LIMITS[candidate] !== undefined ? ACTION_LIMITS[candidate] : 1;
        if ((usage[candidate]||0) < cLimit) { fallback = candidate; break; }
      }
      if (!fallback) fallback = "ATTACK"; // absolute last resort
      console.warn("Illegal duplicate move blocked: "+mv+" → replaced with "+fallback+" (slot "+(i+1)+")");
      usage[fallback] = (usage[fallback]||0) + 1;
      out.push(fallback);
    }
  }
  return out;
}

function aiMoves(cardId, ri, specialUsed) {
  var pools = {
    ZEST_BERSERKER:   [["ATTACK","ATTACK","DEFENSE"],["ATTACK","PRECISION","ATTACK"]],
    PEEL_GUARDIAN:    [["DEFENSE","ATTACK","DEFENSE"],["DEFENSE","DEFENSE","ATTACK"]],
    CITRUS_SNIPER:    [["PRECISION","DEFENSE","ATTACK"],["DEFENSE","PRECISION","ATTACK"]],
    LEMON_DUELIST:    [["ATTACK","DEFENSE","ATTACK"],["ATTACK","ATTACK","DEFENSE"]],
    RIND_TANK:        [["DEFENSE","ATTACK","DEFENSE"],["DEFENSE","DEFENSE","ATTACK"]],
    TRICK_LEMON:      [["ATTACK","PRECISION","DEFENSE"],["DEFENSE","ATTACK","PRECISION"]],
    LEMON_STRATEGIST: [["DEFENSE","ATTACK","PRECISION"],["ATTACK","DEFENSE","PRECISION"]],
    SOUR_PHANTOM:     [["PRECISION","DEFENSE","ATTACK"],["ATTACK","PRECISION","DEFENSE"]],
  };
  var base = (pools[cardId]||pools.RIND_TANK)[ri%2];
  var ms = base.slice();
  if (Math.random()<0.25) {
    var randSlot = Math.floor(Math.random()*3);
    var candidates = ["ATTACK","DEFENSE","PRECISION"];
    ms[randSlot] = candidates[Math.floor(Math.random()*candidates.length)];
  }
  // Enforce shared rules: AI must obey the same per-round limits as the player
  var validated = validateRoundMoves(ms);
  var useSpecialSlot = (!specialUsed && ri===0) ? 2 : -1;
  return validated.map(function(move,si){ return {move:move, useSpecial:si===useSpecialSlot}; });
}

// ═══════════════════════════════════════════════════════════
// SHARED COMPONENTS
// ═══════════════════════════════════════════════════════════
function HpPips({current,max,color}) {
  if(max===undefined)max=4;
  return (
    <div style={{display:"flex",gap:4}}>
      {Array.from({length:max}).map((_,i)=>(
        <div key={i} style={{
          width:11,height:11,borderRadius:2,
          background: i<current ? color : "var(--s2)",
          boxShadow: i<current ? `0 0 6px ${color}90` : "none",
          border:"1px solid "+(i<current ? color+"60" : "var(--s1)"),
          transition:"all 0.3s",
        }}/>
      ))}
    </div>
  );
}

function CardPill({cardId,side}) {
  if(side===undefined)side="left";
  var c = CARDS[cardId];
  if(!c) return null;
  return (
    <div style={{display:"flex",alignItems:"center",gap:6,flexDirection:side==="right"?"row-reverse":"row"}}>
      <span style={{fontSize:18,filter:"drop-shadow(0 0 5px "+c.color+")"}}>{c.emoji}</span>
      <span style={{fontSize:11,fontWeight:700,color:c.color,letterSpacing:0.3}}>{c.name}</span>
    </div>
  );
}

function CardMini({ cardId, selected, onClick }) {
  var c = CARDS[cardId];
  if(!c) return null;
  var rarityColor = {common:"#475569",rare:"#60a5fa",epic:"#a78bfa",legendary:"#F5E642"}[c.rarity]||"#475569";
  return (
    <div onClick={onClick} style={{
      background:`linear-gradient(135deg,${c.color}12 0%,var(--s0) 70%)`,
      border:`1px solid ${selected?c.color:rarityColor+"50"}`,
      borderRadius:10,overflow:"hidden",cursor:"pointer",
      boxShadow:selected?`0 0 14px ${c.color}40`:"none",
      transform:selected?"scale(1.02)":"scale(1)",
      transition:"all 0.15s",
    }}>
      <div style={{height:2,background:rarityColor}}/>
      <div style={{padding:"9px 10px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
          <span style={{fontSize:20}}>{c.emoji}</span>
          <span style={{fontSize:8,fontFamily:"'Space Mono',monospace",padding:"1px 4px",
            background:rarityColor+"22",color:rarityColor,borderRadius:3}}>{c.rarity}</span>
        </div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:13,color:c.color,marginBottom:1}}>{c.name}</div>
        <div style={{fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace"}}>{c.style}</div>

      </div>
    </div>
  );
}

// Swipeable card picker (from PDF)
function CardPicker({ title, subtitle, color, excluded, onPick }) {
  var cards = Object.keys(CARDS).filter(id => id !== excluded);
  var [idx, setIdx] = useState(0);
  var [dragStart, setDragStart] = useState(null);
  var [offset, setOffset] = useState(0);
  var [animDir, setAnimDir] = useState(0);
  var card = CARDS[cards[idx]];
  var rc = {common:"#475569",rare:"#60a5fa",epic:"#a78bfa",legendary:"#F5E642"}[card.rarity]||"#475569";
  var go = (dir) => {
    setAnimDir(dir);
    setTimeout(() => { setIdx(i=>(i+dir+cards.length)%cards.length); setAnimDir(0); setOffset(0); }, 150);
  };
  var onTouchStart = (e) => setDragStart(e.touches[0].clientX);
  var onTouchMove  = (e) => { if (dragStart!==null) setOffset(e.touches[0].clientX-dragStart); };
  var onTouchEnd   = () => { if (Math.abs(offset)>50) go(offset<0?1:-1); setDragStart(null); setOffset(0); };
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",flex:1}}>
      <div style={{fontSize:10,color:"var(--t2)",letterSpacing:2,textTransform:"uppercase",marginBottom:4}}>{title}</div>
      <div style={{fontSize:10,color,marginBottom:4,textAlign:"center"}}>{subtitle}</div>

      <div style={{position:"relative",width:"100%",overflow:"hidden"}}
        onTouchStart={onTouchStart} onTouchMove={onTouchMove} onTouchEnd={onTouchEnd}>
        <div style={{
          background:"var(--s0)",border:`2px solid ${card.color}`,
          borderRadius:16,padding:20,margin:"0 4px",
          boxShadow:`0 0 24px ${card.color}30`,
          transform:`translateX(${offset+animDir*-60}px)`,
          opacity:animDir!==0?0:1,
          transition:offset===0?"transform 0.15s,opacity 0.15s":"none",
        }}>
          <div style={{height:2,background:rc,borderRadius:2,marginBottom:14}}/>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:14}}>
            <div style={{fontSize:40,filter:`drop-shadow(0 0 10px ${card.color})`}}>{card.emoji}</div>
            <div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:card.color,letterSpacing:0.5}}>{card.name}</div>
              <div style={{display:"flex",alignItems:"center",gap:8,marginTop:3,flexWrap:"wrap"}}>
                <span style={{fontSize:10,color:"var(--t2)",fontStyle:"italic"}}>{card.style} · {card.rarity}</span>

              </div>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            <div style={{background:"var(--bg)",borderRadius:8,padding:"10px 12px"}}>
              <div style={{fontSize:9,color:"var(--t3)",textTransform:"uppercase",letterSpacing:1.5,marginBottom:4}}>Passive</div>
              <div style={{fontSize:12,color:"var(--t1)",lineHeight:1.5}}>{card.passive}</div>
            </div>
            <div style={{background:"var(--bg)",borderRadius:8,padding:"10px 12px",border:`1px solid ${card.color}30`}}>
              <div style={{fontSize:9,color:card.color,textTransform:"uppercase",letterSpacing:1.5,marginBottom:4}}>✨ {card.specialName}</div>
              <div style={{fontSize:12,color:"var(--t0)",lineHeight:1.5}}>{card.special}</div>
            </div>
          </div>
        </div>
      </div>
      {/* Dots + arrows */}
      <div style={{display:"flex",alignItems:"center",gap:12,marginTop:14}}>
        <button onClick={()=>go(-1)} style={{background:"var(--s1)",border:"none",color:"var(--t1)",
          borderRadius:8,width:36,height:36,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>‹</button>
        <div style={{display:"flex",gap:5}}>
          {cards.map((_,i)=>(
            <div key={i} onClick={()=>setIdx(i)} style={{
              width:i===idx?18:6,height:6,borderRadius:3,cursor:"pointer",
              background:i===idx?card.color:"var(--s2)",transition:"all 0.2s",
            }}/>
          ))}
        </div>
        <button onClick={()=>go(1)} style={{background:"var(--s1)",border:"none",color:"var(--t1)",
          borderRadius:8,width:36,height:36,cursor:"pointer",fontSize:16,display:"flex",alignItems:"center",justifyContent:"center"}}>›</button>
      </div>
      <button onClick={()=>onPick(cards[idx])} style={{
        marginTop:16,width:"100%",
        background:`linear-gradient(135deg,${card.color},${card.color}bb)`,
        color:"#000",border:"none",borderRadius:12,padding:"14px",
        fontSize:13,fontWeight:900,cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif",
        boxShadow:`0 0 20px ${card.color}40`,
      }}>
        Pick {card.name} {card.emoji}
      </button>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// CONNECT SCREEN
// ═══════════════════════════════════════════════════════════
function HowItWorksModal({ onClose }) {
  return (
    <div style={{position:"fixed",inset:0,zIndex:9999,background:"rgba(0,0,0,0.85)",
      display:"flex",alignItems:"center",justifyContent:"center",padding:20}}
      onClick={onClose}>
      <div onClick={e=>e.stopPropagation()} style={{
        background:"var(--s0)",border:"1px solid var(--s2)",borderRadius:16,
        padding:"24px 20px",maxWidth:380,width:"100%",maxHeight:"80vh",overflowY:"auto"}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:"var(--y)",marginBottom:16,letterSpacing:"0.05em"}}>
          HOW LEMON ARENA WORKS
        </div>
        {[
          ["1","Choose your Lemon fighter card","8 unique cards, each with a passive ability and a once-per-match special. Pick the one that fits your style."],
          ["2","Pick your battle moves","Attack beats Precision. Precision beats Defense. Defense beats Attack. Choose 3 moves per round and outsmart your opponent."],
          ["3","Choose 3 moves each round.","Attack beats Precision. Precision beats Defense. Defense blocks Attack."],
          ["4","Use your special once.","Activate your card's special on any slot — once per battle."],
          ["5","Win to earn early-access rewards.","Winners earn testnet LEMX, XP, and season points. Losses still contribute to testnet burn and the season pool."],
          ["6","Season pool grows.","Every ranked match adds to the early-access season pool. Top 10 players earn from it at season end."],
          ["7","Free Play available.","Play casual matches for free to practice cards and learn strategy. Only ranked arena matches count toward burns, rewards, XP, season points, and leaderboard rank."],
        ].map(([n,t,d])=>(
          <div key={n} style={{display:"flex",gap:12,marginBottom:14,alignItems:"flex-start"}}>
            <div style={{width:24,height:24,borderRadius:"50%",background:"var(--y)",color:"#000",
              display:"flex",alignItems:"center",justifyContent:"center",
              fontSize:11,fontWeight:900,flexShrink:0,marginTop:1}}>{n}</div>
            <div>
              <div style={{fontSize:13,fontWeight:700,color:"var(--t0)",marginBottom:2}}>{t}</div>
              <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.5}}>{d}</div>
            </div>
          </div>
        ))}
        <div style={{marginTop:16,marginBottom:10}}>
          <FairPlayNote/>
        </div>
        <div style={{marginBottom:10,padding:"8px 10px",background:"rgba(168,100,255,0.07)",
          border:"1px solid rgba(168,100,255,0.2)",borderRadius:8,fontSize:10,color:"var(--t2)",lineHeight:1.5}}>
          🔮 <strong style={{color:"#c084fc"}}>LemonQuest Integration (Future):</strong> Owned LemonQuest NFTs can unlock cosmetic Arena avatars, badges, and themes. No battle stat effects.
        </div>
        <div style={{marginTop:10,padding:"8px 10px",background:"rgba(168,255,62,0.06)",
          border:"1px solid rgba(168,255,62,0.15)",borderRadius:8,fontSize:10,color:"var(--t2)",lineHeight:1.5,marginBottom:8}}>
          🎮 <strong style={{color:"var(--g)"}}>Free Play</strong> — practice only · no LEMX · no rankings.<br/>
          ⚔️ <strong style={{color:"var(--y)"}}>Ranked Match</strong> — LEMX entry · burns · rewards · XP · leaderboard.
        </div>
        <div style={{padding:"10px 12px",background:"rgba(255,77,26,0.08)",
          border:"1px solid rgba(255,77,26,0.2)",borderRadius:8,fontSize:10,color:"var(--t2)",lineHeight:1.6}}>
          Each match splits LEMX: 🔥 10% burn · 🏆 70% prize · 🌊 10% season · 🏦 10% treasury.<br/>
          ⚠️ Testnet • Pre-mainnet testnet yet
        </div>
        <button className="btn by bfw" onClick={onClose} style={{marginTop:14,fontSize:13}}>Got it →</button>
      </div>
    </div>
  );
}

function ConnectScreen({ onConnect }) {
  var [busy,setBusy]=useState(false);
  var [howOpen,setHowOpen]=useState(false);
  var go=(mode)=>{ setBusy(true); setTimeout(()=>{ setBusy(false); onConnect(mode); },600); };
  return (
    <div className="gbg" style={{minHeight:"100vh",display:"flex",flexDirection:"column",
      alignItems:"center",justifyContent:"center",padding:"24px 20px",position:"relative",overflow:"hidden"}}>
      {howOpen&&<HowItWorksModal onClose={()=>setHowOpen(false)}/>}
      {/* Ambient glow */}
      <div style={{position:"absolute",width:"90vw",maxWidth:500,height:"90vw",maxHeight:500,
        borderRadius:"50%",background:"radial-gradient(circle,rgba(245,230,66,0.07) 0%,transparent 70%)",
        top:"50%",left:"50%",transform:"translate(-50%,-50%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:0,right:0,width:300,height:300,
        background:"radial-gradient(circle,rgba(255,77,26,0.05) 0%,transparent 70%)",pointerEvents:"none"}}/>

      {/* Logo */}
      <div className="af" style={{textAlign:"center",marginBottom:20,userSelect:"none"}}>
        <div style={{fontSize:"clamp(56px,16vw,72px)",marginBottom:6,filter:"drop-shadow(0 0 20px rgba(245,230,66,0.7))"}}>🍋</div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(38px,12vw,62px)",
          color:"var(--y)",lineHeight:1,textShadow:"0 0 40px rgba(245,230,66,0.5)",letterSpacing:"0.03em"}}>
          LEMON ARENA
        </div>
        <div style={{fontFamily:"'Space Mono',monospace",fontSize:"clamp(9px,2.8vw,12px)",
          color:"var(--r)",letterSpacing:"0.28em",marginTop:6,fontWeight:700}}>
          COMPETE · BURN · EARN
        </div>
        <div style={{fontSize:13,color:"var(--t1)",marginTop:10,fontStyle:"italic"}}>
          Skill-based battles powered by LEMX.
        </div>
        <div style={{fontSize:10,color:"var(--t2)",marginTop:6,textAlign:"center",
          lineHeight:1.8,fontFamily:"'Space Mono',monospace"}}>
          Skill-based competition • Token burn • Seasonal rewards • Daily challenges
        </div>
        <div style={{fontSize:12,color:"var(--t1)",marginTop:8,textAlign:"center",lineHeight:1.6,
          maxWidth:300,padding:"8px 12px",background:"rgba(245,230,66,0.06)",
          border:"1px solid rgba(245,230,66,0.15)",borderRadius:8}}>
          Pick a card. Choose your moves. Win battles. Burn LEMX. Climb the leaderboard.
        </div>
      </div>

      {/* Demo Season Stats */}
      <div style={{width:"100%",maxWidth:340,marginTop:8,marginBottom:8,padding:"10px 14px",
        background:"rgba(245,230,66,0.05)",border:"1px solid rgba(245,230,66,0.12)",borderRadius:12}}>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
          textAlign:"center",letterSpacing:"0.12em",marginBottom:8}}>DEMO SEASON STATS (TESTNET)</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
          {[["840 LEMX","Burned This Season"],["18.50 LEMX","Season Pool"],
            ["847","Battles Played"],["3 🔥","Your Streak"]].map(function(row){return(
            <div key={row[0]} style={{textAlign:"center",padding:"5px 4px",background:"var(--bg)",borderRadius:6}}>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:"var(--y)"}}>{row[0]}</div>
              <div style={{fontSize:8,color:"var(--t3)"}}>{row[1]}</div>
            </div>
          );})}
        </div>
      </div>
      {/* Stat cards */}
      <div style={{display:"flex",gap:10,marginBottom:24,width:"100%",maxWidth:340}}>
        {[["840 LEMX","Burned Testnet","var(--r)"],["847","Arena Players","var(--y)"],["3 🔥","Daily Streak","var(--r)"]].map(([v,l,c])=>(
          <div key={l} style={{flex:1,textAlign:"center",padding:"10px 6px",
            background:"var(--s0)",border:`1px solid ${c}30`,borderRadius:10}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(13px,4vw,16px)",color:c,lineHeight:1.1}}>{v}</div>
            <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginTop:3}}>{l}</div>
          </div>
        ))}
      </div>

      {/* Primary CTA */}
      <button className="btn by" onClick={()=>go("guided")} disabled={busy}
        style={{fontSize:18,padding:"16px 52px",borderRadius:12,minWidth:240,
          letterSpacing:"0.05em",fontFamily:"'Bebas Neue',sans-serif",
          boxShadow:"0 0 28px rgba(245,230,66,0.4)",position:"relative",zIndex:1,marginBottom:10}}>
        {busy?<span><span className="spin" style={{display:"inline-block",marginRight:8}}>⟳</span>LOADING...</span>:"⚔️ ENTER ARENA"}
      </button>
      {/* Judge demo */}
      <button onClick={()=>go("judge")} disabled={busy}
        style={{background:"rgba(255,77,26,0.12)",border:"1px solid rgba(255,77,26,0.4)",
          borderRadius:10,padding:"10px 24px",color:"var(--r)",cursor:"pointer",
          fontSize:12,fontFamily:"'Syne',sans-serif",fontWeight:700,
          marginBottom:12,letterSpacing:"0.05em",minWidth:200}}>
        🎬 Guided Demo
      </button>

      {/* Secondary: How it works */}
      <button onClick={()=>setHowOpen(true)} style={{
        background:"transparent",border:"1px solid var(--s2)",borderRadius:8,
        padding:"9px 20px",color:"var(--t1)",cursor:"pointer",fontSize:12,
        fontFamily:"'Syne',sans-serif",fontWeight:600,marginBottom:16}}>
        How It Works
      </button>

      {/* Core loop reminder */}
      <div style={{display:"flex",gap:6,alignItems:"center",fontSize:11,color:"var(--t3)",userSelect:"none",marginBottom:8}}>
        <span style={{color:"var(--y)"}}>Stake</span>
        <span>→</span>
        <span style={{color:"var(--r)"}}>Burn</span>
        <span>→</span>
        <span style={{color:"var(--g)"}}>Battle</span>
        <span>→</span>
        <span style={{color:"var(--t1)"}}>Earn</span>
      </div>
      <p style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center",userSelect:"none"}}>
        Testnet · 1 LEMX = $16.50 · Pre-mainnet testnet
      </p>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// NAV
// ═══════════════════════════════════════════════════════════
var TABS=[{id:"Arena",icon:"⚔️",label:"Arena"},{id:"Daily",icon:"🗓️",label:"Daily"},{id:"Cards",icon:"🃏",label:"Cards"},
  {id:"Staking",icon:"🔐",label:"Vault"},{id:"Arena Rankings",icon:"🏆",label:"Ranks"},{id:"Utility",icon:"🍋",label:"Why"},{id:"Profile",icon:"👤",label:"You"}];

function Nav({ tab, setTab, balance, treasury }) {
  return (
    <div>
      <div className="tnav">
        <div style={{display:"flex",alignItems:"center",gap:8,marginRight:14}}>
          <span style={{fontSize:17,filter:"drop-shadow(0 0 5px #F5E642)"}}>🍋</span>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:"var(--y)",letterSpacing:"0.05em"}}>LEMON ARENA</span>
        </div>
        <div className="dtabs" style={{flex:1,gap:0}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={{
              background:"none",border:"none",cursor:"pointer",padding:"0 13px",height:52,
              fontFamily:"'Syne',sans-serif",fontWeight:600,fontSize:13,
              color:tab===t.id?"var(--y)":"var(--t2)",
              borderBottom:tab===t.id?"2px solid var(--y)":"2px solid transparent",transition:"all 0.15s"}}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:6}}>
          <div style={{display:"flex",alignItems:"center",gap:4,padding:"4px 8px",
            background:"rgba(245,230,66,0.07)",border:"1px solid rgba(245,230,66,0.2)",borderRadius:8}}>
            <span style={{fontSize:10}}>🍋</span>
            <span style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:"var(--y)",fontWeight:700}}>{typeof balance==="number"?balance.toFixed(2):balance}</span>
            <span style={{fontSize:7,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>testnet LEMX</span>
          </div>
        </div>
      </div>
      <div className="bnav">
        {TABS.map(t=>(
          <button key={t.id} className={"bnb"+(tab===t.id?" on":"")} onClick={()=>setTab(t.id)}>
            <span className="ni">{t.icon}</span><span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// MATCHMAKING OVERLAY
// ═══════════════════════════════════════════════════════════
function MatchmakingOverlay({tier,challenger,onReady,isFree}) {
  if(isFree===undefined)isFree=false;
  var [step,setStep]=useState(0);
  var steps=isFree
    ?["Finding practice opponent...","Practice match found!"]
    :["Finding opponent...","Checking arena tier...","Match found!"];
  useEffect(()=>{
    var t0=setTimeout(()=>setStep(1),700);
    var t1=setTimeout(()=>setStep(2),1400);
    var t2=setTimeout(()=>onReady(),2400);
    return()=>{ clearTimeout(t0); clearTimeout(t1); clearTimeout(t2); };
  },[]);
  var card=CARDS[challenger.card];
  return (
    <div style={{position:"fixed",inset:0,zIndex:9000,background:"rgba(8,12,20,0.96)",
      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:24}}>
      {/* Animated status */}
      <div style={{marginBottom:32,textAlign:"center"}}>
        {steps.map((s,i)=>(
          <div key={i} style={{
            fontSize:i===2?16:13,
            fontFamily:"'Space Mono',monospace",
            color:i<step?"var(--t3)":i===step?"var(--y)":"var(--t3)",
            opacity:i<=step?1:0.3,
            marginBottom:8,
            transition:"all 0.4s",
            fontWeight:i===step?700:400,
          }}>
            {i<step?"✓ ":i===step?<span style={{display:"inline-flex",alignItems:"center",gap:6}}>
              <span className="spin" style={{display:"inline-block",fontSize:12}}>⟳</span>{" "}
            </span>:"○ "}
            {i<step?s:i===step?s:s}
          </div>
        ))}
      </div>

      {/* Challenger card — appears on "Match found!" */}
      {step>=2&&(
        <div className="fu" style={{
          background:"var(--s0)",border:`2px solid ${card.color}`,
          borderRadius:16,padding:"20px 18px",width:"100%",maxWidth:340,
          boxShadow:`0 0 32px ${card.color}30`,
        }}>
          <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
            letterSpacing:"0.14em",marginBottom:12,textAlign:"center"}}>
            {isFree?"🎮 FREE PLAY OPPONENT FOUND":"⚔️ ARENA CHALLENGER FOUND"}
          </div>
          <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:14}}>
            <span style={{fontSize:36,filter:`drop-shadow(0 0 10px ${card.color})`}}>{card.emoji}</span>
            <div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:card.color}}>{challenger.name}</div>
              <div style={{fontSize:11,color:"var(--t1)",marginTop:1}}>Rank #{challenger.rank} · {challenger.tagline}</div>
              <div style={{fontSize:10,color:"var(--t2)",marginTop:2}}>
                <span style={{color:"var(--g)"}}>{challenger.wins}W</span>
                <span style={{color:"var(--t3)"}}>/</span>
                <span style={{color:"var(--r)"}}>{challenger.losses}L</span>
                <span style={{color:"var(--t3)",marginLeft:6}}>{challenger.xp.toLocaleString()} XP</span>
              </div>
            </div>
          </div>
          <div style={{fontSize:10,color:"var(--t2)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>
            Card: {card.name}
          </div>
          {isFree?(
            <div style={{marginTop:8,padding:"6px 10px",background:"rgba(168,255,62,0.08)",
              border:"1px solid rgba(168,255,62,0.2)",borderRadius:20,textAlign:"center"}}>
              <span style={{fontSize:9,color:"var(--g)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>
                🎮 No LEMX entry · No rankings · No rewards · Practice only
              </span>
            </div>
          ):(
            <div>
              <div style={{display:"inline-flex",alignItems:"center",gap:6,marginTop:8,
                padding:"4px 10px",background:"rgba(245,230,66,0.08)",
                border:"1px solid rgba(245,230,66,0.2)",borderRadius:20,marginBottom:8}}>
                <span style={{fontSize:10}}>🏦</span>
                <span style={{fontSize:9,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>
                  Ranked match backed by Arena Treasury
                </span>
              </div>
              <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
                textAlign:"center",lineHeight:1.6}}>
                Match split: 🔥 10% Burn · 🏆 70% Prize · 🌊 10% Season · 🏦 10% Treasury
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// ARENA SCREEN  (tier + card select → launches battle)
// ═══════════════════════════════════════════════════════════
function ArenaScreen({onStartBattle,balance,setBalance,treasury,guideMode}){
  if(guideMode===undefined)guideMode=false;
  if(balance===undefined)balance=5;
  var [matchMode,setMatchMode]=useState("ranked"); // ranked | free
  var [tier,setTier]=useState(null);
  var [playerCard,setPlayerCard]=useState(null);
  var [step,setStep]=useState("tier"); // tier | player | ready
  var [matchmaking,setMatchmaking]=useState(false);
  var [challenger,setChallenger]=useState(null);
  var [watchMatch,setWatchMatch]=useState(null);

  var t = tier!==null ? TIERS[tier] : null;

  var handlePlayerPick = (id) => {
    setPlayerCard(id);
    // free play skips tier/ready — go straight to ready with no tier
    setStep("ready");
  };

  var enter = () => {
    if (!playerCard) return;
    if (matchMode==="ranked" && (!t || balance < t.lemx)) return;
    var ch = CHALLENGERS[Math.floor(Math.random()*CHALLENGERS.length)];
    setChallenger(ch);
    if (matchMode==="ranked") setBalance(b=>b-t.lemx);
    setMatchmaking(true);
  };

  var onMatchReady = () => {
    setMatchmaking(false);
    onStartBattle(playerCard, challenger.card, matchMode==="ranked"?tier:0, challenger, matchMode);
  };

  // Safe preview opponent for the ready-step matchup display (before enter() is called)
  // Safe preview opponent for the ready-step VS display
  var previewOppCardId = (challenger && challenger.card && CARDS[challenger.card])
    ? challenger.card : CHALLENGERS[0].card;
  var safeOppCard = CARDS[previewOppCardId] || CARDS["LEMON_DUELIST"];

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100dvh",overflow:"hidden",background:"var(--bg)"}}>
      {matchmaking&&challenger&&(
        <MatchmakingOverlay tier={t||TIERS[0]} challenger={challenger} onReady={onMatchReady} isFree={matchMode==="free"}/>
      )}

      {/* Match Mode Selector */}
      <div style={{flexShrink:0,background:"var(--bg)",borderBottom:"1px solid var(--s2)",padding:"10px 14px"}}>
        <div style={{display:"flex",gap:8}}>
          <button onClick={()=>{setMatchMode("ranked");setStep("tier");setPlayerCard(null);setTier(null);}}
            style={{flex:1,padding:"10px 8px",borderRadius:10,border:"1.5px solid "+(matchMode==="ranked"?"var(--y)":"var(--s2)"),
              background:matchMode==="ranked"?"rgba(245,230,66,0.1)":"var(--s0)",cursor:"pointer",
              fontFamily:"'Syne',sans-serif",fontWeight:700,transition:"all 0.15s"}}>
            <div style={{fontSize:13,color:matchMode==="ranked"?"var(--y)":"var(--t1)",marginBottom:1}}>⚔️ Ranked Match</div>
            <div style={{fontSize:9,color:matchMode==="ranked"?"var(--t2)":"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              LEMX entry · Burns · Season points · Leaderboard
            </div>
          </button>
          <button onClick={()=>{setMatchMode("free");setStep("player");setTier(0);}}
            style={{flex:1,padding:"10px 8px",borderRadius:10,border:"1.5px solid "+(matchMode==="free"?"var(--g)":"var(--s2)"),
              background:matchMode==="free"?"rgba(168,255,62,0.08)":"var(--s0)",cursor:"pointer",
              fontFamily:"'Syne',sans-serif",fontWeight:700,transition:"all 0.15s"}}>
            <div style={{fontSize:13,color:matchMode==="free"?"var(--g)":"var(--t1)",marginBottom:1}}>🎮 Free Play</div>
            <div style={{fontSize:9,color:matchMode==="free"?"var(--t2)":"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              Practice · No cost · No rankings
            </div>
          </button>
        </div>
        {matchMode==="free"&&(
          <div style={{marginTop:8,padding:"5px 8px",background:"rgba(168,255,62,0.06)",
            border:"1px solid rgba(168,255,62,0.15)",borderRadius:6,
            fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
            Free Play: practice only — no rewards, no burn, no rankings.
          </div>
        )}
      </div>

      {/* Step header */}
      <div style={{flexShrink:0,background:"var(--s0)",borderBottom:"1px solid var(--s2)",padding:"12px 14px"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"var(--y)"}}>⚔️ ARENA</div>
          {/* Treasury pill */}
          <div style={{display:"flex",alignItems:"center",gap:5,padding:"4px 10px",
            background:"rgba(245,230,66,0.07)",border:"1px solid rgba(245,230,66,0.2)",borderRadius:20}}>
            <span style={{fontSize:10}}>🏦</span>
            <span style={{fontSize:9,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>
              {typeof treasury==="number"?treasury.toFixed(2):treasury} LEMX
            </span>
            <span style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              treasury · funds opponent rewards
            </span>
          </div>
        </div>
        {matchMode==="ranked"?(
          <div style={{display:"flex",gap:6}}>
            {[["tier","1. Tier"],["player","2. Card"],["ready","3. Fight"]].map(([s,l])=>{
              var steps=["tier","player","ready"];
              var done=steps.indexOf(step)>steps.indexOf(s);
              var active=step===s;
              return (
                <div key={s} style={{flex:1,padding:"5px 4px",borderRadius:6,textAlign:"center",
                  background:active?"rgba(245,230,66,0.1)":done?"rgba(168,255,62,0.06)":"var(--s1)",
                  border:"1px solid "+(active?"var(--yd)":done?"var(--gd)":"var(--s2)"),
                  fontSize:8,fontWeight:700,fontFamily:"'Space Mono',monospace",
                  color:active?"var(--y)":done?"var(--g)":"var(--t3)",letterSpacing:"0.05em"}}>
                  {done?"✓ ":""}{l}
                </div>
              );
            })}
          </div>
        ):(
          <div style={{fontSize:9,color:"var(--g)",fontFamily:"'Space Mono',monospace",
            padding:"4px 8px",background:"rgba(168,255,62,0.08)",borderRadius:6}}>
            🎮 FREE PLAY MODE — Pick your card and battle for free
          </div>
        )}
      </div>

      {/* Scrollable content */}
      <div style={{flex:1,overflowY:"auto",padding:"14px 14px 0"}}>

        {/* STEP 1: Tier */}
        {step==="tier"&&(
          <div className="fu">
            {/* Core loop */}
            <div style={{padding:"10px 12px",background:"rgba(245,230,66,0.06)",
              border:"1px solid rgba(245,230,66,0.14)",borderRadius:8,marginBottom:14,
              fontSize:11,color:"var(--t1)",lineHeight:1.6,textAlign:"center"}}>
              Every ranked match burns LEMX permanently · skill earns rewards · every match grows the season pool.
            </div>
            {guideMode&&<GuideTip text={GUIDE_STEPS.tier} onSkip={()=>{}}/>}
            <div style={{padding:"8px 12px",background:"rgba(245,230,66,0.05)",
              border:"1px solid rgba(245,230,66,0.1)",borderRadius:8,marginBottom:12,
              fontSize:10,color:"var(--t2)",lineHeight:1.5}}>
              All tiers use identical gameplay — only reward size changes
            </div>
            <div className="lbl">1. CHOOSE TIER</div>
            <div style={{display:"flex",flexDirection:"column",gap:10,marginBottom:20}}>
              {TIERS.map((t2,i)=>{
                var bA=Math.floor(t2.lemx*t2.burnPct/100);
                var pA=Math.floor(t2.lemx*t2.prizePct/100);
                var poolA=t2.lemx-bA-pA;
                return(
                <button key={i} onClick={()=>{setTier(i);setStep("player");}}
                  style={{background:tier===i?t2.color+"12":"var(--s0)",
                    border:"1px solid "+(tier===i?t2.color:"var(--s2)"),
                    borderRadius:12,padding:"14px 12px",cursor:"pointer",transition:"all 0.15s",
                    width:"100%",textAlign:"left",
                    boxShadow:tier===i?`0 0 14px ${t2.color}28`:"none"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                    <div>
                      <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:t2.color}}>{t2.label} TIER</span>
                      <div style={{fontSize:10,color:"var(--t2)",marginTop:1}}>{t2.lemx.toFixed(2)} LEMX entry · ≈ ${t2.usd}.00</div>
                    </div>
                    <div style={{textAlign:"right"}}>
                      <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>2-sided pot</div>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:t2.color}}>{(t2.lemx*2).toFixed(2)} LEMX</div>
                    </div>
                  </div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:4}}>
                    {[
                      ["🔥 Burn",`${(t2.lemx*2*0.10).toFixed(3)}`,"var(--r)"],
                      ["🏆 Prize",`${(t2.lemx*2*0.70).toFixed(3)}`,"var(--g)"],
                      ["🌊 Season",`${(t2.lemx*2*0.10).toFixed(3)}`,"var(--y)"],
                      ["🏦 Treas.",`${(t2.lemx*2*0.10).toFixed(3)}`,"var(--t1)"],
                    ].map(([l,v,col])=>(
                      <div key={l} style={{background:"var(--bg)",borderRadius:6,padding:"5px 3px",textAlign:"center"}}>
                        <div style={{fontSize:7,color:"var(--t3)",marginBottom:1,lineHeight:1.2}}>{l}</div>
                        <div style={{fontFamily:"'Space Mono',monospace",fontSize:10,color:col,fontWeight:700}}>{v}</div>
                      </div>
                    ))}
                  </div>
                </button>
              );})}
            </div>
            {/* Simulated Live Matches */}
            {/* Quick Match shortcut */}
            <button onClick={()=>{
              setTier(0);
              setPlayerCard(Object.keys(CARDS)[Math.floor(Math.random()*Object.keys(CARDS).length)]);
              setStep("ready");
            }} style={{
              width:"100%",background:"rgba(168,255,62,0.08)",
              border:"1px solid rgba(168,255,62,0.25)",borderRadius:10,
              padding:"10px 14px",cursor:"pointer",marginBottom:14,
              display:"flex",justifyContent:"space-between",alignItems:"center",
            }}>
              <span style={{fontSize:13,fontWeight:700,color:"var(--g)"}}>⚡ Quick Match</span>
              <span style={{fontSize:10,color:"var(--t2)"}}>$1 tier · Random card · Instant</span>
            </button>
            <div style={{marginBottom:14}}>
              <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.5,padding:"8px 10px",
                background:"rgba(245,230,66,0.04)",borderRadius:6,border:"1px solid rgba(245,230,66,0.1)"}}>
                💡 Ranked matches use testnet LEMX and count toward burns, rewards, XP, season points, and leaderboard rank. · Demo · Pre-mainnet — transactions go live next phase.
              </div>
            </div>
            <div style={{marginBottom:14}}><FairPlayNote/></div>
            <div style={{padding:"8px 12px",background:"rgba(96,165,250,0.06)",
              border:"1px solid rgba(96,165,250,0.2)",borderRadius:8,marginBottom:14,
              fontSize:10,color:"var(--t2)",lineHeight:1.5}}>
              🃏 Cards are collectible and cosmetic. Ranked battles use balanced arena rules — wins are based on matchups, choices, and reads. Not pay-to-win stats.
            </div>
            {/* Token flow info card */}
            <div className="box" style={{marginBottom:14,background:"rgba(245,230,66,0.04)",borderColor:"rgba(245,230,66,0.2)"}}>
              <div className="lbl">TOKEN FLOW</div>
              <div style={{fontSize:11,color:"var(--t1)",marginBottom:10,fontFamily:"'Space Mono',monospace"}}>
                1 LEMX = $16.50 early-access price
              </div>
              <div style={{fontSize:11,color:"var(--t2)",marginBottom:8}}>Each match splits testnet LEMX:</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:5,marginBottom:8}}>
                {[["🔥 Burn","10%","var(--r)"],["🏆 Prize","70%","var(--g)"],["🌊 Season","10%","var(--y)"],["🏦 Treasury","10%","var(--t1)"]].map(([l,v,col])=>(
                  <div key={l} style={{padding:"6px 8px",background:"var(--bg)",borderRadius:6,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <span style={{fontSize:11,color:"var(--t2)"}}>{l}</span>
                    <span style={{fontSize:13,color:col,fontFamily:"'Bebas Neue',sans-serif",letterSpacing:"0.03em"}}>{v}</span>
                  </div>
                ))}
              </div>
              <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
                Demo prototype · Pre-mainnet testnet transactions yet.
              </div>
            </div>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div style={{display:"flex",alignItems:"center",gap:8}}>
                <div className="lbl" style={{marginBottom:0}}>LIVE MATCHES</div>
                <div style={{display:"flex",alignItems:"center",gap:4}}>
                  <div style={{width:6,height:6,borderRadius:"50%",background:"var(--r)",boxShadow:"0 0 6px var(--r)"}}/>
                  <span style={{fontSize:9,color:"var(--r)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>4 LIVE NOW</span>
                </div>
              </div>
              <span style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>simulated</span>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:7,marginBottom:20}}>
              {SIMULATED_LIVE.map((b,i)=>{
                var c1=CHALLENGERS.find(ch=>ch.name===b.p1);
                var c2=CHALLENGERS.find(ch=>ch.name===b.p2);
                return(
                <div key={i} className="box" style={{padding:"10px 13px"}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:4}}>
                    <div>
                      <span style={{fontSize:12,fontWeight:700}}>{b.p1}</span>
                      <span style={{fontSize:10,color:"var(--t3)",margin:"0 4px"}}>vs</span>
                      <span style={{fontSize:12,fontWeight:700}}>{b.p2}</span>
                    </div>
                    <div style={{display:"flex",alignItems:"center",gap:5}}>
                      <span style={{fontSize:8,color:"var(--g)",fontFamily:"'Space Mono',monospace"}}>LIVE</span>
                      <div style={{width:6,height:6,borderRadius:"50%",background:"var(--g)",boxShadow:"0 0 5px rgba(168,255,62,0.8)"}}/>
                    </div>
                  </div>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                    <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
                      {b.tier} Tier · {b.lemxEntry} LEMX entry · Winner earns {b.winnerEarns} LEMX
                    </div>
                    {c1&&c2&&(
                      <button onClick={()=>setWatchMatch({p1card:c1.card,p2card:c2.card,tierIdx:0})}
                        style={{background:"var(--s1)",border:"1px solid var(--s2)",
                          borderRadius:6,padding:"3px 9px",cursor:"pointer",
                          fontSize:9,color:"var(--t1)",fontFamily:"'Syne',sans-serif",fontWeight:600}}>
                        Watch Live →
                      </button>
                    )}
                  </div>
                </div>
              );})}
            </div>
            {/* Global demo clarity footer */}
            <div style={{padding:"6px 10px",background:"rgba(168,255,62,0.04)",
              border:"1px solid rgba(168,255,62,0.1)",borderRadius:6,
              fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
              textAlign:"center",marginBottom:10}}>
              Demo · Simulated LEMX · Pre-mainnet — transactions go live next phase
            </div>
          </div>
        )}

        {/* STEP 2: Player card */}
        {step==="player"&&(
          <div className="fu" style={{display:"flex",flexDirection:"column",paddingBottom:20}}>
            {guideMode&&<GuideTip text={GUIDE_STEPS.player} onSkip={()=>{}}/>}
            <CardPicker title="Choose your fighter" subtitle="Swipe or tap arrows to browse"
              color="var(--y)" excluded={null} onPick={handlePlayerPick}/>
          </div>
        )}

        {/* STEP 3: Ready */}
        {step==="ready"&&playerCard&&(matchMode==="free"||t)&&(
          <div className="fu">
            {/* Your card */}
            <div className="lbl">YOUR FIGHTER</div>
            <div className="box" style={{marginBottom:14,
              background:"linear-gradient(135deg,"+CARDS[playerCard].color+"10,var(--s0))"}}>
              {/* Matchup header */}
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                <span style={{fontSize:28,filter:"drop-shadow(0 0 8px "+CARDS[playerCard].color+")"}}>{CARDS[playerCard].emoji}</span>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:CARDS[playerCard].color,lineHeight:1}}>
                    {CARDS[playerCard].name}
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginTop:3}}>
                    <span style={{fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace"}}>{CARDS[playerCard].style}</span>

                  </div>
                </div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:13,color:"var(--t3)",letterSpacing:2}}>VS</div>
                <div style={{flex:1,textAlign:"right"}}>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:safeOppCard.color,lineHeight:1}}>
                    {safeOppCard.name}
                  </div>
                  <div style={{display:"flex",alignItems:"center",justifyContent:"flex-end",gap:8,marginTop:3}}>

                    <span style={{fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace"}}>{safeOppCard.style}</span>
                  </div>
                </div>
                <span style={{fontSize:28,filter:"drop-shadow(0 0 8px "+safeOppCard.color+")"}}>{safeOppCard.emoji}</span>
              </div>
              {/* Simultaneous resolution note */}
              <div style={{padding:"6px 10px",background:"var(--bg)",borderRadius:6,
                fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",lineHeight:1.5}}>
                All battles resolve simultaneously — no card acts first.
              </div>
            </div>

            {guideMode&&<GuideTip text={GUIDE_STEPS.ready} onSkip={()=>{}}/>}

            {matchMode==="free"?(
              <div style={{padding:"12px 14px",background:"rgba(168,255,62,0.08)",
                border:"1px solid rgba(168,255,62,0.25)",borderRadius:12,marginBottom:14,textAlign:"center"}}>
                <div style={{fontSize:28,marginBottom:6}}>🎮</div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"var(--g)",marginBottom:4}}>FREE PLAY MATCH</div>
                <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.6}}>
                  Practice battle · No LEMX entry · No rewards · No burn · No rankings
                </div>
              </div>
            ):(            <div>
            {/* YOUR ENTRY BREAKDOWN — critical clarity */}
            <div className="lbl">YOUR ENTRY BREAKDOWN</div>
            <div className="box" style={{marginBottom:14,border:"1px solid rgba(245,230,66,0.25)",
              background:"linear-gradient(135deg,rgba(245,230,66,0.06),var(--s0))"}}>
              {/* Your entry hero */}
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                padding:"10px 12px",background:"rgba(245,230,66,0.08)",borderRadius:8,marginBottom:12}}>
                <div>
                  <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>YOU ENTERED</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,color:"var(--y)",lineHeight:1}}>{t.lemx.toFixed(2)} testnet LEMX</div>
                  <div style={{fontSize:10,color:"var(--t2)",marginTop:2}}>≈ ${t.usd}.00 · {t.label} Tier</div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>+ CHALLENGER</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:"var(--t1)"}}>{t.lemx.toFixed(2)} LEMX</div>
                  <div style={{fontSize:9,color:"var(--t3)"}}>🏦 Demo Treasury</div>
                </div>
              </div>
              {/* Where your entry goes */}
              {t&&[
                  ["🔥 Testnet Burn", (t.lemx*0.10).toFixed(3), "var(--r)", "10%"],
                  ["🏆 Prize Pool",     (t.lemx*0.70).toFixed(3), "var(--g)", "70%"],
                  ["📊 Season Pool",    (t.lemx*0.10).toFixed(3), "var(--y)", "10%"],
                  ["🏦 Treasury",       (t.lemx*0.10).toFixed(3), "var(--t1)","10%"],
                ].map(function(row){return(
                  <div key={row[0]} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
                    padding:"6px 0",borderBottom:"1px solid var(--s2)"}}>
                    <span style={{fontSize:11,color:"var(--t1)"}}>{row[0]}</span>
                    <div style={{display:"flex",gap:8,alignItems:"center"}}>
                      <span style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{row[3]}</span>
                      <span style={{fontSize:12,color:row[2],fontFamily:"'Space Mono',monospace",fontWeight:700}}>{row[1]} LEMX</span>
                    </div>
                  </div>
                );})}
              <div style={{marginTop:8,padding:"6px 8px",background:"rgba(168,255,62,0.06)",
                borderRadius:6,fontSize:10,color:"var(--t2)",lineHeight:1.5,textAlign:"center"}}>
                This match demonstrates how LEMX is split across burn, rewards, and ecosystem pools.
              </div>
            </div>

            {/* Two-sided summary (compact) */}
            <div className="box" style={{marginBottom:14}}>
              <div className="lbl">TWO-SIDED POT</div>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:"var(--y)"}}>{(t.lemx*2).toFixed(2)} testnet LEMX</div>
                  <div style={{fontSize:9,color:"var(--t3)"}}>Your entry + Challenger entry</div>
                </div>
                <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"right",lineHeight:1.6}}>
                  Challenger backed by<br/>Arena Treasury
                </div>
              </div>
            </div>

            </div>)}
            <button className="btn bg-btn bfw" onClick={()=>setStep("player")} style={{fontSize:12,marginBottom:16}}>
              ← Change Card
            </button>
          </div>
        )}
        <div style={{height:120}}/>
      </div>

      {/* Bottom action */}
      {step==="ready"&&(
        <div style={{flexShrink:0,background:"rgba(8,12,20,0.98)",borderTop:"1px solid var(--s2)",
          padding:"10px 14px",paddingBottom:"calc(10px + 58px + env(safe-area-inset-bottom))",zIndex:150}}>
          {matchMode==="ranked"?(
            <div>
              <button className="btn bfw" onClick={enter} disabled={balance<(t?t.lemx:0)||!playerCard}
                style={{fontSize:18,padding:"16px",borderRadius:12,
                  fontFamily:"'Bebas Neue',sans-serif",letterSpacing:"0.08em",
                  background:(balance<(t?t.lemx:0)||!playerCard)?"var(--s2)":"var(--y)",
                  color:(balance<(t?t.lemx:0)||!playerCard)?"var(--t3)":"#000",
                  boxShadow:(balance>=(t?t.lemx:0)&&playerCard)?"0 0 24px rgba(245,230,66,0.35)":"none"}}>
                ⚔️ ENTER RANKED ARENA
              </button>
              <div style={{textAlign:"center",marginTop:6,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
                {t?`${t.lemx.toFixed(2)} testnet LEMX · Ranked matches count toward XP, rewards, and rankings.`:""}
              </div>
            </div>
          ):(
            <button className="btn bfw" onClick={enter} disabled={!playerCard}
              style={{fontSize:18,padding:"16px",borderRadius:12,
                fontFamily:"'Bebas Neue',sans-serif",letterSpacing:"0.08em",
                background:playerCard?"var(--g)":"var(--s2)",color:"#000",
                boxShadow:playerCard?"0 0 20px rgba(168,255,62,0.3)":"none"}}>
              🎮 PLAY FREE MATCH
            </button>
          )}
        </div>
      )}

      {/* Watch match overlay */}
      {watchMatch&&(
        <div style={{position:"fixed",inset:0,zIndex:8000,background:"rgba(8,12,20,0.97)",
          display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:20}}>
          <div style={{fontSize:14,color:"var(--y)",fontFamily:"'Bebas Neue',sans-serif",
            letterSpacing:3,marginBottom:16}}>WATCHING SIMULATED MATCH</div>
          <BattleScreen
            playerCard={watchMatch.p1card}
            opponentCard={watchMatch.p2card}
            tierIdx={watchMatch.tierIdx}
            isSpectator={true}
            onRematch={()=>setWatchMatch(null)}
            onViewRankings={()=>setWatchMatch(null)}/>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// BATTLE SCREEN  (PDF engine + Lemon Arena skin)
// ═══════════════════════════════════════════════════════════
function BattleScreen({playerCard,opponentCard,tierIdx,challenger,treasury,onBattleEnd,onRematch,onViewRankings,isSpectator,guideMode,playerXP,playerRank,winStreak,matchHistory,matchMode,setPlayerXP,dailyModeId,isDemoPreview}){
  if(isSpectator===undefined)isSpectator=false;
  if(guideMode===undefined)guideMode=false;
  if(playerXP===undefined)playerXP=4200;
  if(playerRank===undefined)playerRank=6;
  if(winStreak===undefined)winStreak=0;
  if(matchHistory===undefined)matchHistory=[];
  if(matchMode===undefined)matchMode="ranked";
  if(setPlayerXP===undefined)setPlayerXP=null;
  if(dailyModeId===undefined)dailyModeId=null;
  if(isDemoPreview===undefined)isDemoPreview=false;
  // pCard / oCard resolved after effectivePlayerCard (see state block below)
  var tier  = TIERS[tierIdx];

  var [roundIndex,setRoundIndex]=useState(0);
  var [moves,setMoves]=useState([null,null,null]);
  var [specialSlot,setSpecialSlot]=useState(null);
  var [playerSpecialUsed,setPlayerSpecialUsed]=useState(false);
  var [aiSpecialUsed,setAiSpecialUsed]=useState(false);
  var [allPlayerRounds,setAllPlayerRounds]=useState([]);
  var [allAiRounds,setAllAiRounds]=useState([]);
  var [phase,setPhase]=useState("plan"); // plan | reveal | result | overtime
  var [overtimeData,setOvertimeData]=useState(null); // {round, nextHP}
  var [revealLog,setRevealLog]=useState([]);
  var [revealStep,setRevealStep]=useState(0);
  var [battleResult,setBattleResult]=useState(null);
  var [dmgPops,setDmgPops]=useState([]);
  var [specialActive,setSpecialActive]=useState(false);
  var [guideHints,setGuideHints]=useState(guideMode);
  var [playerHP,setPlayerHP]=useState(4);
  var [oppHP,setOppHP]=useState(4);
  var [activeSlot,setActiveSlot]=useState(0);
  var [chaosState,setChaosState]=useState(null);  // persists sA/sB across chaos rounds
  var [bossState,setBossState]=useState(null);    // persists sA/sB across boss rounds
  var [activeChaosModId,setActiveChaosModId]=useState(null);
  var [overtimeCount,setOvertimeCount]=useState(0); // 0 = normal; 1-5 = overtime rounds
  var MAX_OVERTIME = 5;
  var scrollRef=useRef(null);
  // Reset boss pattern so each new match gets a fresh hidden pattern
  resetBossPattern();

  // Derived: effective player card for mirror match
  var effectivePlayerCard = dailyModeId==="mirror_match" ? opponentCard : playerCard;
  var pCard = CARDS[effectivePlayerCard];
  var oCard = CARDS[opponentCard];

  var precCount = moves.filter(m=>m==="PRECISION").length;

  // Allowed moves in this mode
  var allowedMoves = dailyModeId==="precision_only"
    ? ["PRECISION"]
    : ["ATTACK","DEFENSE","PRECISION"];

  var setMove = (si, move) => {
    if (phase!=="plan") return;
    if (!allowedMoves.includes(move)) return; // mode lock
    if (move==="PRECISION" && dailyModeId!=="precision_only" && precCount>=1 && moves[si]!=="PRECISION") return;
    var next=moves.slice(); next[si]=move; setMoves(next);
    // auto-advance to next empty slot
    var nextEmpty = [0,1,2].find(i=>i!==si&&!next[i]);
    if (nextEmpty!==undefined) setActiveSlot(nextEmpty);
  };

  var toggleSpecial = (si) => {
    if (playerSpecialUsed) return;
    setSpecialSlot(s=>{
      var next = s===si?null:si;
      if(next!==null) { setSpecialActive(true); setTimeout(()=>setSpecialActive(false),700); }
      return next;
    });
  };

  // ── Battle helper functions (component scope so JSX can access them) ──

  function revealAndContinue(thisLog, done) {
    setRevealLog(thisLog); setRevealStep(0); setPhase("reveal");
    var step=0;
    var iv = setInterval(function(){
      step++; setRevealStep(step);
      if (step>=thisLog.length) { clearInterval(iv); setTimeout(done, 600); }
    }, dailyModeId==="sudden_death"?1000:1200);
  }

  function finishBattle(result) {
    var finalResult = result;
    if (overtimeCount > 0 && !finalResult.overtimeRounds) {
      finalResult = {
        winner: result.winner, draw: result.draw, log: result.log,
        totalSlotsResolved: result.totalSlotsResolved,
        finalScore: result.finalScore, isSuddenDeath: result.isSuddenDeath,
        sdReason: result.sdReason, sdFirstHitSlot: result.sdFirstHitSlot,
        isDraw: result.isDraw, overtimeRounds: overtimeCount,
        needsOvertime: result.needsOvertime,
      };
    }
    setBattleResult(finalResult);
    setPhase("result");
    if (onBattleEnd) onBattleEnd(finalResult.winner==="player", tierIdx, matchMode, isDemoPreview);
  }

  function nextRound() {
    setRoundIndex(function(r){return r+1;});
    setMoves([null,null,null]); setSpecialSlot(null);
    setActiveSlot(0); setRevealLog([]); setRevealStep(0); setPhase("plan");
  }

  function triggerOvertime(log, finalScore) {
    var nextOT = overtimeCount + 1;
    if (nextOT > MAX_OVERTIME) {
      finishBattle({winner:null, draw:true, log:log||[],
        totalSlotsResolved:0, finalScore:finalScore||{playerA:0,playerB:0},
        isDraw:true, overtimeRounds:MAX_OVERTIME});
      return;
    }
    setOvertimeData({round: nextOT});
    setPhase("overtime");
  }

  function startOvertimeRound() {
    var nextOT = overtimeData ? overtimeData.round : overtimeCount + 1;
    setOvertimeCount(nextOT);
    setPlayerHP(1);
    setOppHP(1);
    setRoundIndex(function(r){return r+1;});
    setMoves([null,null,null]);
    setSpecialSlot(null);
    setActiveSlot(0);
    setRevealLog([]);
    setRevealStep(0);
    setOvertimeData(null);
    setPhase("plan");
  }

  var submitRound = () => {
    if (moves.some(m=>!m)) return;

    // ── Build player moves, applying mode constraints + shared validation ──
    var rawPlayerMoves;
    if (dailyModeId === "precision_only") {
      // All forced to PRECISION — bypass normal limit for this mode
      rawPlayerMoves = moves.map(function(m){ return "PRECISION"; });
    } else {
      rawPlayerMoves = moves.map(function(m){ return m; });
    }
    // Apply shared validator (same rules as AI)
    var validatedPlayerMoves = dailyModeId === "precision_only"
      ? rawPlayerMoves   // precision_only overrides limits intentionally
      : validateRoundMoves(rawPlayerMoves);
    var pRound;
    if (dailyModeId === "no_specials") {
      pRound = validatedPlayerMoves.map(function(m,si){return {move:m, useSpecial:false};});
    } else {
      pRound = validatedPlayerMoves.map(function(m,si){return {move:m, useSpecial:specialSlot===si};});
    }

    // ── Get AI moves for the mode ──
    var curChaosMod = dailyModeId==="chaos_mode" ? getChaosModForRound(roundIndex) : null;
    var aiRound = aiMovesForMode(
      dailyModeId==="mirror_match" ? effectivePlayerCard : opponentCard,
      roundIndex, aiSpecialUsed, dailyModeId,
      curChaosMod ? curChaosMod.id : null
    );
    var aiUsedSpecialNow = aiRound.some(function(m){return m.useSpecial;});
    var newPR=allPlayerRounds.concat([pRound]);
    var newAR=allAiRounds.concat([aiRound]);
    setAllPlayerRounds(newPR); setAllAiRounds(newAR);
    if (specialSlot!==null && dailyModeId!=="no_specials") setPlayerSpecialUsed(true);
    if (aiUsedSpecialNow) setAiSpecialUsed(true);






    // ══════════════════════════════════════════════
    //  DAILY MODE DISPATCHERS
    // ══════════════════════════════════════════════

    // ── SUDDEN DEATH ──
    if (dailyModeId === "sudden_death") {
      var sdResult = runSuddenDeath(effectivePlayerCard, opponentCard, pRound, aiRound);
      var thisLog  = sdResult.log;
      if (thisLog.length>0) {
        thisLog[thisLog.length-1].notes = (thisLog[thisLog.length-1].notes||[]).concat([{text:"💀 "+sdResult.reason,type:"sd"}]);
      }
      revealAndContinue(thisLog, function(){
        if (sdResult.needsOvertime) {
          triggerOvertime(sdResult.log, sdResult.finalScore);
        } else if (sdResult.winner) {
          finishBattle({winner:sdResult.winner,draw:false,log:sdResult.log,
            totalSlotsResolved:sdResult.totalSlotsResolved,finalScore:sdResult.finalScore,
            isSuddenDeath:true,sdReason:sdResult.reason,sdFirstHitSlot:sdResult.firstHitSlot});
        } else {
          nextRound();
        }
      });
      return;
    }

    // ── NO SPECIALS ──
    if (dailyModeId === "no_specials") {
      var nsResult = runNoSpecials(effectivePlayerCard, opponentCard, pRound, aiRound, roundIndex);
      var fullNS = runBattle(
        {playerId:"player",   cardId:effectivePlayerCard, rounds:newPR.map(function(r){return r.map(function(m){return {move:m.move,useSpecial:false};});})},
        {playerId:"opponent", cardId:opponentCard,        rounds:newAR.map(function(r){return r.map(function(m){return {move:m.move,useSpecial:false};});})}
      );
      var nsLog = overtimeCount>0 ? fullNS.log.slice() : fullNS.log.filter(function(l){return l.roundIndex===roundIndex;});
      nsLog.forEach(function(l){l.notes=[{text:"🚫 No Specials Mode",type:"mode"}].concat(l.notes||[]);});
      revealAndContinue(nsLog, function(){
        setPlayerHP(Math.max(0,4-fullNS.finalScore.playerB));
        setOppHP(Math.max(0,4-fullNS.finalScore.playerA));
        if (fullNS.needsOvertime) {
          triggerOvertime(fullNS.log, fullNS.finalScore);
        } else if (fullNS.winner) {
          finishBattle(fullNS);
        } else { nextRound(); }
      });
      return;
    }

    // ── PRECISION ONLY ──
    if (dailyModeId === "precision_only") {
      var prResult = runPrecisionOnly(effectivePlayerCard, opponentCard, pRound, aiRound, roundIndex);
      var prHP = overtimeCount>0 ? playerHP : 4;
      var prRoundsP = overtimeCount>0 ? [pRound] : newPR;
      var prRoundsA = overtimeCount>0 ? [aiRound] : newAR;
      var fullPR = runBattle(
        {playerId:"player",   cardId:effectivePlayerCard, rounds:prRoundsP.map(function(r){return r.map(function(m){return {move:"PRECISION",useSpecial:m.useSpecial};});})},
        {playerId:"opponent", cardId:opponentCard,        rounds:prRoundsA}
        , prHP
      );
      var prLog = overtimeCount>0 ? fullPR.log.slice() : fullPR.log.filter(function(l){return l.roundIndex===roundIndex;});
      prLog.forEach(function(l){l.notes=[{text:"🎯 Precision Only: Attack/Defense disabled.",type:"mode"}].concat(l.notes||[]);});
      revealAndContinue(prLog, function(){
        setPlayerHP(Math.max(0,4-fullPR.finalScore.playerB));
        setOppHP(Math.max(0,4-fullPR.finalScore.playerA));
        if (fullPR.needsOvertime) {
          triggerOvertime(fullPR.log, fullPR.finalScore);
        } else if (fullPR.winner) {
          finishBattle(fullPR);
        } else { nextRound(); }
      });
      return;
    }

    // ── BOSS FIGHT ──
    if (dailyModeId === "boss_fight") {
      // Run all accumulated rounds with boss pattern
      var bossRounds = newAR.map(function(r,ri){
        return [{move:bossMove(ri,0).move,useSpecial:false},{move:bossMove(ri,1).move,useSpecial:false},{move:bossMove(ri,2).move,useSpecial:false}];
      });
      var fullBoss = runBattle(
        {playerId:"player",   cardId:effectivePlayerCard, rounds:newPR},
        {playerId:"opponent", cardId:opponentCard,        rounds:bossRounds}
        , overtimeCount>0 ? playerHP : 4
      );
      var bossLog = overtimeCount>0 ? fullBoss.log.slice() : fullBoss.log.filter(function(l){return l.roundIndex===roundIndex;});
      bossLog.forEach(function(l){
        var pat = bossMove(l.roundIndex, l.slotIndex);
        l.notes=[{text:"👹 Boss plays "+pat.move+" — watch for the pattern",type:"boss"}].concat(l.notes||[]);
      });
      revealAndContinue(bossLog, function(){
        setPlayerHP(Math.max(0,4-fullBoss.finalScore.playerB));
        setOppHP(Math.max(0,4-fullBoss.finalScore.playerA));
        if (fullBoss.needsOvertime) {
          triggerOvertime(fullBoss.log, fullBoss.finalScore);
        } else if (fullBoss.winner) {
          finishBattle(fullBoss);
        } else { nextRound(); }
      });
      return;
    }

    // ── CHAOS MODE ──
    if (dailyModeId === "chaos_mode") {
      var chaosRounds = newAR; // AI already has specials stripped if mod says so
      var fullChaos = runBattle(
        {playerId:"player",   cardId:effectivePlayerCard, rounds:newPR},
        {playerId:"opponent", cardId:opponentCard,        rounds:chaosRounds}
        , overtimeCount>0 ? playerHP : 4
      );
      var chLog = overtimeCount>0 ? fullChaos.log.slice() : fullChaos.log.filter(function(l){return l.roundIndex===roundIndex;});
      var cmod = getChaosModForRound(roundIndex);
      setActiveChaosModId(cmod.id);
      chLog.forEach(function(l){l.notes=[{text:"🌀 Chaos: "+cmod.desc,type:"chaos"}].concat(l.notes||[]);});
      revealAndContinue(chLog, function(){
        setPlayerHP(Math.max(0,4-fullChaos.finalScore.playerB));
        setOppHP(Math.max(0,4-fullChaos.finalScore.playerA));
        if (fullChaos.needsOvertime) {
          triggerOvertime(fullChaos.log, fullChaos.finalScore);
        } else if (fullChaos.winner) {
          finishBattle(fullChaos);
        } else { nextRound(); }
      });
      return;
    }

    // ── MIRROR MATCH ── (engine: both use same card — effectivePlayerCard already set)
    // ── LIMITED ARSENAL ── (engine: card restriction enforced via UI, normal battle)
    // Both fall through to normal battle with effectivePlayerCard

    // ── NORMAL BATTLE (+ mirror/limited) ──
    // During overtime, only run the current round with the overtime HP threshold
    var battleRoundsP = overtimeCount > 0 ? [pRound] : newPR;
    var battleRoundsA = overtimeCount > 0 ? [aiRound] : newAR;
    var battleHP      = overtimeCount > 0 ? playerHP : 4;
    var result = runBattle(
      {playerId:"player",   cardId:effectivePlayerCard, rounds:battleRoundsP},
      {playerId:"opponent", cardId:opponentCard,        rounds:battleRoundsA},
      battleHP
    );
    // During overtime we passed only 1 round so ri=0 — skip roundIndex filter
    var thisLog = overtimeCount > 0
      ? result.log.slice()
      : result.log.filter(function(l){return l.roundIndex===roundIndex;});
    if (dailyModeId==="mirror_match") {
      thisLog.forEach(function(l){l.notes=[{text:"🪞 Mirror Match: both players use "+pCard.name,type:"mode"}].concat(l.notes||[]);});
    }
    if (dailyModeId==="limited_arsenal") {
      thisLog.forEach(function(l){l.notes=[{text:"🏴‍☠️ Limited Arsenal: only today's 3 cards are available",type:"mode"}].concat(l.notes||[]);});
    }
    // Annotate every overtime slot entry with the current overtime round number
    if (overtimeCount > 0) {
      thisLog.forEach(function(l){ l.isOvertimeRound = overtimeCount + 1; });
    }
    // Add overtime outcome summary entry to the log
    if (overtimeCount > 0 || result.needsOvertime) {
      var otRound = overtimeCount + 1;
      var otSummary;
      if (result.needsOvertime) {
        otSummary = {
          isOvertimeSummary: true,
          text: "⚡ Overtime Round "+otRound+" — Both players hit simultaneously. Tied round — overtime continues.",
          subtext: "No winner yet. Next overtime round begins.",
          color: "#f59e0b",
        };
      } else if (result.winner === "player") {
        otSummary = {
          isOvertimeSummary: true,
          text: "⚡ Overtime Round "+otRound+" — You landed the decisive hit.",
          subtext: pCard.name+" wins the overtime round. Victory in Overtime!",
          color: "#4ade80",
        };
      } else if (result.winner === "opponent") {
        otSummary = {
          isOvertimeSummary: true,
          text: "⚡ Overtime Round "+otRound+" — Opponent landed the decisive hit.",
          subtext: oCard.name+" wins the overtime round. Defeat in Overtime.",
          color: "#f87171",
        };
      }
      if (otSummary) thisLog = thisLog.concat([otSummary]);
    }
    revealAndContinue(thisLog, function(){
      if (overtimeCount > 0) {
        setPlayerHP(Math.max(0, playerHP - result.finalScore.playerB));
        setOppHP(Math.max(0,   playerHP - result.finalScore.playerA));
      } else {
        setPlayerHP(Math.max(0, 4 - result.finalScore.playerB));
        setOppHP(Math.max(0,    4 - result.finalScore.playerA));
      }
      if (result.needsOvertime) {
        triggerOvertime(thisLog, result.finalScore);
      } else if (result.winner) {
        finishBattle(result);
      } else {
        nextRound();
      }
    });
  };


  // Pre-computed display vars (avoids inline computation in JSX)
  var previewOppCardId = (challenger && challenger.card && CARDS[challenger.card])
    ? challenger.card : CHALLENGERS[0].card;
  var safeOppCard = CARDS[previewOppCardId] || CARDS["LEMON_DUELIST"];
  var activeDm = dailyModeId ? DAILY_MODES.find(function(d){return d.id===dailyModeId;}) : null;
  var activeDmColor = activeDm ? activeDm.color : "var(--t3)";

  return (
    <div style={{display:"flex",flexDirection:"column",height:"100dvh",overflow:"hidden",background:"var(--bg)"}}>
      {/* ── TOP BAR ── */}
      <div style={{background:"var(--s0)",borderBottom:"1px solid var(--s2)",padding:"12px 14px 10px",flexShrink:0}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <CardPill cardId={playerCard} side="left"/>
          <div>
            <div style={{textAlign:"center"}}>
              {isDemoPreview?(
                <div style={{fontSize:8,color:"#c084fc",fontFamily:"'Space Mono',monospace",letterSpacing:1,fontWeight:700}}>
                  🎬 DEMO
                </div>
              ):activeDm?(
                <div style={{fontSize:8,color:activeDmColor,fontFamily:"'Space Mono',monospace",letterSpacing:1,fontWeight:700}}>
                  {activeDm.emoji} {activeDm.name.toUpperCase()}
                </div>
              ):(
                <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",letterSpacing:2}}>LEMON ARENA</div>
              )}
              <div style={{fontSize:10,color:overtimeCount>0?"#ef4444":activeDm?activeDmColor:"var(--y)",fontWeight:700,letterSpacing:2,fontFamily:"'Space Mono',monospace"}}>
                {overtimeCount>0?"OT "+overtimeCount:"RND "+(roundIndex+1)}
              </div>
              {dailyModeId==="chaos_mode"&&activeChaosModId&&(
                <div style={{fontSize:7,color:"#e879f9",fontFamily:"'Space Mono',monospace",marginTop:1,maxWidth:70}}>
                  {(CHAOS_MODS.find(function(m){return m.id===activeChaosModId;})||{label:""}).label}
                </div>
              )}
            </div>
            {roundIndex>0&&allAiRounds.length>0&&(
              <div style={{fontSize:7,color:"#fb923c",fontFamily:"'Space Mono',monospace",marginTop:1}}>
                OPP favors {
                  (function(){
                    var mv=allAiRounds.reduce(function(a,r){return a.concat(r.map(function(m){return m.move;}));},[]); 
                    var ak=mv.filter(function(m){return m==="ATTACK";}).length/mv.length;
                    var dk=mv.filter(function(m){return m==="DEFENSE";}).length/mv.length;
                    return ak>=0.5?"Attack ("+(Math.round(ak*100))+"%)" : dk>=0.4?"Defense ("+(Math.round(dk*100))+"%)" : "Precision ("+(Math.round((1-ak-dk)*100))+"%)";
                  })()
                }
              </div>
            )}
          </div>
          <div style={{textAlign:"right"}}>
            <CardPill cardId={opponentCard} side="right"/>
            {challenger&&<div style={{fontSize:8,color:"var(--y)",fontFamily:"'Space Mono',monospace",marginTop:1}}>⚔️ Arena Challenger · Rank #{challenger.rank}</div>}
          </div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 36px 1fr",gap:8,alignItems:"center"}}>
          <div>
            <HpPips current={playerHP} color={pCard.color}/>
            <div style={{fontSize:9,color:"var(--t3)",marginTop:4,fontFamily:"'Space Mono',monospace"}}>
              YOU · {playerHP}/4 HP
            </div>
          </div>
          <div style={{textAlign:"center",fontSize:11,color:"var(--t3)",fontWeight:900}}>VS</div>
          <div style={{textAlign:"right"}}>
            <div style={{display:"flex",justifyContent:"flex-end"}}>
              <HpPips current={oppHP} color={oCard.color}/>
            </div>
            <div style={{fontSize:9,color:"var(--t3)",marginTop:4,fontFamily:"'Space Mono',monospace"}}>
              OPP · {oppHP}/4 HP
            </div>
          </div>
        </div>
        {!playerSpecialUsed&&phase==="plan"&&(
          <div style={{marginTop:8,padding:"5px 10px",
            background:pCard.color+"18",
            border:"1px solid "+pCard.color+"50",
            borderRadius:6,textAlign:"center",cursor:"pointer"}}
            onClick={()=>{}}>
            <span style={{fontSize:9,color:pCard.color,fontFamily:"'Space Mono',monospace",fontWeight:700,letterSpacing:"0.08em"}}>
              ⚡ {pCard.specialName.toUpperCase()} READY
            </span>
            <span style={{fontSize:8,color:pCard.color,opacity:0.8,marginLeft:6}}>— use once this match</span>
          </div>
        )}
        {!playerSpecialUsed&&phase==="plan"&&roundIndex>0&&(
          <div style={{marginTop:4,fontSize:8,color:"var(--r)",textAlign:"center",fontFamily:"'Space Mono',monospace",fontWeight:700}}>
            ⚠️ SPECIAL UNUSED — this could be the round
          </div>
        )}
      </div>

      {/* Damage pops */}
      {dmgPops.map(d=>(
        <div key={d.id} style={{position:"fixed",top:"22%",
          left:d.side==="left"?"20%":undefined,right:d.side!=="left"?"20%":undefined,
          zIndex:9700,pointerEvents:"none",
          fontFamily:"'Bebas Neue',sans-serif",fontSize:36,fontWeight:900,
          color:d.side==="left"?"#f87171":"#A8FF3E",
          textShadow:"0 0 12px "+(d.side==="left"?"#f87171":"#A8FF3E"),
          animation:"dmgPop 0.7s ease forwards",
        }}>-{d.value}</div>
      ))}
      {/* Special ability glow flash */}
      {specialActive&&(
        <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:9400,
          background:"radial-gradient(circle at 50% 40%,rgba(245,230,66,0.15) 0%,transparent 70%)",
          animation:"specialGlow 0.6s ease",
        }}/>
      )}
      {/* ── SCROLLABLE MIDDLE ── */}
      <div ref={scrollRef} style={{flex:1,overflowY:"auto",padding:"12px 14px",WebkitOverflowScrolling:"touch"}}>

        {/* PLAN PHASE */}
        {phase==="plan"&&(
          <div>
            {/* Overtime banner */}
            {overtimeCount>0&&(
              <div style={{marginBottom:10,padding:"10px 12px",
                background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.4)",
                borderRadius:8,textAlign:"center"}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:"#ef4444",
                  letterSpacing:3,marginBottom:3}}>
                  ⚡ OVERTIME — ROUND {overtimeCount}
                </div>
                <div style={{fontSize:10,color:"#fca5a5",fontFamily:"'Space Mono',monospace",lineHeight:1.5}}>
                  Next clean win takes it · No random winners
                </div>
                {overtimeCount>=4&&(
                  <div style={{marginTop:4,fontSize:9,color:"var(--r)",fontFamily:"'Space Mono',monospace"}}>
                    ⚠️ Final overtime — draw declared if tied again
                  </div>
                )}
              </div>
            )}
            {/* Guide tip */}
            {guideHints&&phase==="plan"&&(
              <div style={{marginBottom:10}}>
                <GuideTip text={GUIDE_STEPS.plan} onSkip={()=>setGuideHints(false)}/>
              </div>
            )}
            {/* Slot tabs */}
            <div style={{display:"flex",gap:6,marginBottom:12}}>
              {[0,1,2].map(si=>(
                <button key={si} onClick={()=>setActiveSlot(si)} style={{
                  flex:1,padding:"9px 4px",borderRadius:10,cursor:"pointer",fontFamily:"'Syne',sans-serif",
                  background:activeSlot===si?"var(--s0)":"var(--bg)",
                  border:"1px solid "+(moves[si]?MOVE_META[moves[si]].color+"80":activeSlot===si?"var(--s2)":"var(--s1)"),
                  color:moves[si]?MOVE_META[moves[si]].color:activeSlot===si?"var(--t1)":"var(--t3)",
                  display:"flex",flexDirection:"column",alignItems:"center",gap:4,transition:"all 0.15s",
                }}>
                  <div style={{fontSize:9,letterSpacing:1.5,fontWeight:700}}>SLOT {si+1}</div>
                  {moves[si]
                    ?<div style={{fontSize:18}}>{MOVE_META[moves[si]].icon}</div>
                    :<div style={{fontSize:16,opacity:0.3}}>·</div>}
                  {specialSlot===si&&<div style={{fontSize:8,color:pCard.color}}>★</div>}
                </button>
              ))}
            </div>

            {/* Move buttons */}
            <div style={{background:"var(--s0)",border:"1px solid var(--s2)",borderRadius:14,padding:14,marginBottom:10}}>
              <div style={{fontSize:10,color:"var(--t3)",letterSpacing:2,marginBottom:12,textAlign:"center",fontFamily:"'Space Mono',monospace"}}>
                SLOT {activeSlot+1} — CHOOSE MOVE
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
                {["ATTACK","DEFENSE","PRECISION"].map(move=>{
                  var m=MOVE_META[move];
                  var sel=moves[activeSlot]===move;
                  var modeDisabled=dailyModeId==="precision_only"&&move!=="PRECISION";
                  var dis=(move==="PRECISION"&&dailyModeId!=="precision_only"&&precCount>=1&&!sel)||modeDisabled;
                  return (
                    <button key={move} onClick={()=>setMove(activeSlot,move)} disabled={dis} style={{
                      display:"flex",alignItems:"center",gap:12,
                      background:modeDisabled?"var(--s2)":sel?`${m.color}18`:"var(--bg)",
                      border:`1.5px solid ${sel?m.color:dis?"var(--s1)":"var(--s2)"}`,
                      borderRadius:12,padding:"13px 16px",cursor:dis?"not-allowed":"pointer",
                      opacity:dis?0.35:1,transition:"all 0.15s",
                      boxShadow:sel?`0 0 14px ${m.color}30`:"none",
                    }}>
                      <span style={{fontSize:24}}>{m.icon}</span>
                      <div style={{flex:1,textAlign:"left"}}>
                        <div style={{fontSize:14,fontWeight:700,color:sel?m.color:dis?"var(--t3)":"var(--t0)",
                          fontFamily:"'Bebas Neue',sans-serif",letterSpacing:"0.04em"}}>{move}</div>
                        <div style={{fontSize:10,color:"var(--t3)",marginTop:2,lineHeight:1.4}}>{m.desc}</div>
                      </div>
                      {sel&&<div style={{width:8,height:8,borderRadius:"50%",background:m.color,flexShrink:0}}/>}
                      {move==="PRECISION"&&dis&&<div style={{fontSize:9,color:"var(--t3)"}}>1 max</div>}
                    </button>
                  );
                })}
              </div>
              {/* Special toggle */}
              {guideHints&&!playerSpecialUsed&&(
                <div style={{marginBottom:6}}>
                  <GuideTip text={GUIDE_STEPS.special} onSkip={()=>setGuideHints(false)}/>
                </div>
              )}
              {!playerSpecialUsed&&(
                <button onClick={()=>toggleSpecial(activeSlot)} style={{
                  width:"100%",padding:"11px",
                  background:specialSlot===activeSlot?`${pCard.color}15`:"var(--bg)",
                  border:"1.5px solid "+(specialSlot===activeSlot?pCard.color:"var(--s2)"),
                  borderRadius:10,cursor:"pointer",
                  color:specialSlot===activeSlot?pCard.color:"var(--t2)",
                  fontFamily:"'Syne',sans-serif",fontSize:11,fontWeight:700,letterSpacing:1,
                  display:"flex",alignItems:"center",justifyContent:"center",gap:8,
                }}>
                  <span>{specialSlot===activeSlot?"✓":"+"}</span>
                  <span>{specialSlot===activeSlot?`${pCard.specialName} ACTIVE`:`Add ${pCard.specialName}`}</span>
                </button>
              )}
            </div>

            {/* Round summary */}
            {moves.some(m=>m)&&(
              <div style={{background:"var(--bg)",border:"1px solid var(--s2)",borderRadius:10,padding:12,marginBottom:12}}>
                <div style={{fontSize:9,color:"var(--t3)",letterSpacing:2,marginBottom:8,textAlign:"center",fontFamily:"'Space Mono',monospace"}}>YOUR SEQUENCE</div>
                <div className="g3">
                  {moves.map((m,i)=>(
                    <div key={i} style={{textAlign:"center",padding:"8px 6px",
                      background:m?"var(--s0)":"var(--s1)",
                      border:`1px solid ${m?MOVE_META[m].color+"40":"var(--s2)"}`,borderRadius:8}}>
                      <div style={{fontSize:9,color:"var(--t3)",marginBottom:4,fontFamily:"'Space Mono',monospace"}}>S{i+1}</div>
                      {m?<div>
                        <div style={{fontSize:20}}>{MOVE_META[m].icon}</div>
                        <div style={{fontSize:9,color:MOVE_META[m].color,fontWeight:700,marginTop:2}}>{MOVE_META[m].short}</div>
                        {specialSlot===i&&<div style={{fontSize:8,color:pCard.color,marginTop:2}}>★</div>}
                      </div>:<div style={{fontSize:18,color:"var(--s2)"}}>?</div>}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* OVERTIME PHASE — shown between rounds when a tie triggers overtime */}
        {phase==="overtime"&&overtimeData&&(
          <div style={{display:"flex",flexDirection:"column",alignItems:"center",
            padding:"20px 14px",gap:14}}>
            {/* Overtime intro card */}
            <div style={{width:"100%",background:"rgba(239,68,68,0.1)",
              border:"2px solid rgba(239,68,68,0.6)",borderRadius:16,
              padding:"20px 16px",textAlign:"center"}}>
              <div style={{fontSize:36,marginBottom:8}}>⚡</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:32,
                color:"#ef4444",letterSpacing:4,marginBottom:8}}>
                OVERTIME
              </div>
              <div style={{fontFamily:"'Space Mono',monospace",fontSize:11,
                color:"#fca5a5",marginBottom:4}}>
                ROUND {overtimeData.round} OF {MAX_OVERTIME}
              </div>
              <div style={{fontSize:12,color:"var(--t1)",marginBottom:16,
                lineHeight:1.7,padding:"0 8px"}}>
                The match is tied — both fighters gave it everything.
                Battle continues until one player wins a <strong style={{color:"#ef4444"}}>clean round</strong>.
              </div>
              {/* Info grid */}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:16}}>
                {[
                  ["🏥","1 Life Each","HP resets"],
                  ["⚔️","Same Cards","No swaps"],
                  ["🚫","No Coin Flip","Skill only"],
                ].map(function(row){return(
                  <div key={row[0]} style={{padding:"10px 6px",
                    background:"rgba(239,68,68,0.08)",borderRadius:8}}>
                    <div style={{fontSize:20,marginBottom:4}}>{row[0]}</div>
                    <div style={{fontSize:10,color:"#ef4444",fontWeight:700,
                      fontFamily:"'Space Mono',monospace"}}>{row[1]}</div>
                    <div style={{fontSize:8,color:"var(--t3)"}}>{row[2]}</div>
                  </div>
                );})}
              </div>
              {/* HP preview */}
              <div style={{display:"flex",justifyContent:"space-between",
                alignItems:"center",padding:"10px 14px",
                background:"var(--bg)",borderRadius:10,marginBottom:4}}>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>YOU</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:"var(--g)"}}>1 HP</div>
                </div>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:14,color:"var(--t3)"}}>VS</div>
                <div style={{textAlign:"center"}}>
                  <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>OPP</div>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:"var(--r)"}}>1 HP</div>
                </div>
              </div>
              {overtimeData.round >= MAX_OVERTIME && (
                <div style={{marginTop:8,padding:"6px 12px",
                  background:"rgba(239,68,68,0.15)",borderRadius:6,
                  fontSize:10,color:"#ef4444",fontFamily:"'Space Mono',monospace"}}>
                  ⚠️ Final overtime — draw declared if still tied
                </div>
              )}
            </div>
            {/* Start button */}
            <button onClick={startOvertimeRound} style={{
              width:"100%",padding:"16px",
              background:"linear-gradient(135deg,#ef4444,#dc2626)",
              color:"#fff",border:"none",borderRadius:14,
              fontFamily:"'Bebas Neue',sans-serif",fontSize:22,
              letterSpacing:3,cursor:"pointer",
              boxShadow:"0 0 24px rgba(239,68,68,0.4)"}}>
              ⚡ START OVERTIME ROUND {overtimeData.round}
            </button>
          </div>
        )}

        {/* REVEAL + RESULT PHASE */}
        {(phase==="reveal"||phase==="result")&&(
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {revealLog.slice(0,revealStep).map(function(entry,i){
              // ── OVERTIME INTRO CARD ──
              if (entry.isOvertimeIntro) {
                return (
                  <div key={i} className="si" style={{
                    background:"rgba(239,68,68,0.08)",
                    border:"2px solid rgba(239,68,68,0.5)",
                    borderRadius:14,padding:14,textAlign:"center",
                  }}>
                    <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:24,color:"#ef4444",
                      letterSpacing:4,marginBottom:6}}>
                      ⚡ OVERTIME STARTED
                    </div>
                    <div style={{fontSize:11,color:"#fca5a5",marginBottom:8,lineHeight:1.6}}>
                      The match is tied. Both fighters continue until one player wins fair and square.
                    </div>
                    {(entry.notes||[]).map(function(note,ni){return(
                      <div key={ni} style={{fontSize:11,color:"#ef4444",padding:"4px 10px",
                        borderRadius:6,background:"rgba(239,68,68,0.08)",marginBottom:4,
                        fontFamily:"'Space Mono',monospace"}}>
                        {note.text}
                      </div>
                    );})}
                    <div style={{marginTop:8,padding:"8px",background:"rgba(239,68,68,0.06)",
                      borderRadius:8,fontSize:10,color:"var(--t2)",lineHeight:1.5}}>
                      Each overtime round: both fighters get 1 life · No random tie-breakers · Match continues until one player wins cleanly
                    </div>
                  </div>
                );
              }
              // ── OVERTIME SUMMARY CARD ──
              if (entry.isOvertimeSummary) {
                return (
                  <div key={i} className="si" style={{
                    background:"rgba(239,68,68,0.06)",
                    border:"2px solid "+entry.color+"60",
                    borderRadius:14,padding:"14px 16px",textAlign:"center"}}>
                    <div style={{fontSize:13,fontWeight:700,color:entry.color,
                      marginBottom:6,lineHeight:1.5}}>
                      {entry.text}
                    </div>
                    <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.6}}>
                      {entry.subtext}
                    </div>
                  </div>
                );
              }
              // ── NORMAL CLASH CARD ──
              var moveMetaA = MOVE_META[entry.playerAMove] || {icon:"?",color:"var(--t3)",short:"?"};
              var moveMetaB = MOVE_META[entry.playerBMove] || {icon:"?",color:"var(--t3)",short:"?"};
              var isOTRound = entry.isOvertimeRound > 0 || overtimeCount > 0;
              var otRoundNum = entry.isOvertimeRound || overtimeCount;
              return (
              <div key={i} className="si" style={{
                background:"var(--s0)",
                border:"1px solid "+(isOTRound?"rgba(239,68,68,0.3)":"var(--s2)"),
                borderRadius:14,padding:14,overflow:"hidden",
                borderLeft:"3px solid "+(entry.aDealt>0&&entry.bDealt===0?"var(--g)":entry.bDealt>0&&entry.aDealt===0?"var(--r)":entry.aDealt>0&&entry.bDealt>0?"var(--y)":"var(--s2)"),
              }}>
                {isOTRound&&(
                  <div style={{fontSize:8,color:"#ef4444",fontFamily:"'Space Mono',monospace",
                    marginBottom:6,letterSpacing:"0.1em",fontWeight:700}}>
                    ⚡ OVERTIME ROUND {otRoundNum}
                  </div>
                )}
                {/* Clash header */}
                <div style={{display:"grid",gridTemplateColumns:"1fr auto 1fr",alignItems:"center",marginBottom:10}}>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-start",gap:4}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:20}}>{moveMetaA.icon}</span>
                      <span style={{fontSize:12,color:moveMetaA.color,fontWeight:700,fontFamily:"'Space Mono',monospace"}}>{entry.playerAMove}</span>
                    </div>
                    <div style={{fontSize:9,color:"var(--t3)"}}>YOU{entry.aSpecial?" ✨"+pCard.specialName:""}</div>
                    {entry.aDealt>0&&<div style={{fontSize:16,color:"var(--g)",fontWeight:900}}>+{entry.aDealt} dmg →</div>}
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:4,padding:"0 8px"}}>
                    <div style={{fontSize:9,color:"var(--t3)",letterSpacing:1,fontFamily:"'Space Mono',monospace"}}>S{entry.slotIndex+1}</div>
                    <div style={{width:1,height:24,background:"var(--s2)"}}/>
                  </div>
                  <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:12,color:moveMetaB.color,fontWeight:700,fontFamily:"'Space Mono',monospace"}}>{entry.playerBMove}</span>
                      <span style={{fontSize:20}}>{moveMetaB.icon}</span>
                    </div>
                    <div style={{fontSize:9,color:"var(--t3)"}}>OPP{entry.bSpecial?" ✨"+oCard.specialName:""}</div>
                    {entry.bDealt>0&&<div style={{fontSize:16,color:"var(--r)",fontWeight:900}}>← +{entry.bDealt} dmg</div>}
                  </div>
                </div>
                {/* Notes */}
                <div style={{display:"flex",flexDirection:"column",gap:4}}>
                  {(entry.notes||[]).map(function(note,ni){
                    var nc = NOTE_COLORS[note.type]||"#64748b";
                    return(
                    <div key={ni} style={{
                      fontSize:11,color:NOTE_COLORS[note.type]||"var(--t2)",
                      padding:"4px 10px",borderRadius:6,
                      background:nc+"12",
                      borderLeft:"2px solid "+nc+"50",
                    }}>{note.text}</div>
                  );})}
                </div>
                {/* Status chips */}
                {(entry.playerACC>0||entry.playerBCC>0||entry.playerAShield>0||entry.playerBShield>0)&&(
                  <div style={{display:"flex",gap:8,marginTop:8,flexWrap:"wrap"}}>
                    {entry.playerACC>0&&<span style={{fontSize:9,color:"#fb923c",background:"#fb923c18",border:"1px solid #fb923c40",padding:"2px 8px",borderRadius:20,fontFamily:"'Space Mono',monospace"}}>⚡ You {entry.playerACC} CC</span>}
                    {entry.playerAShield>0&&<span style={{fontSize:9,color:"#a78bfa",background:"#a78bfa18",border:"1px solid #a78bfa40",padding:"2px 8px",borderRadius:20,fontFamily:"'Space Mono',monospace"}}>🛡 You {entry.playerAShield} shield</span>}
                    {entry.playerBCC>0&&<span style={{fontSize:9,color:"#fb923c",background:"#fb923c18",border:"1px solid #fb923c40",padding:"2px 8px",borderRadius:20,fontFamily:"'Space Mono',monospace"}}>⚡ Opp {entry.playerBCC} CC</span>}
                    {entry.playerBShield>0&&<span style={{fontSize:9,color:"#a78bfa",background:"#a78bfa18",border:"1px solid #a78bfa40",padding:"2px 8px",borderRadius:20,fontFamily:"'Space Mono',monospace"}}>🛡 Opp {entry.playerBShield} shield</span>}
                  </div>
                )}
              </div>
            );})}
            {/* Result card */}
            {phase==="result"&&battleResult&&(
              <BattleResultCard result={battleResult} playerCard={playerCard} opponentCard={opponentCard} onRematch={onRematch} onViewRankings={onViewRankings} tierIdx={tierIdx} challenger={challenger} treasury={treasury} playerXP={playerXP} playerRank={playerRank} winStreak={winStreak} matchHistory={matchHistory} specialUsedName={playerSpecialUsed?pCard.specialName:null} matchMode={matchMode} dailyModeId={dailyModeId} isDemoPreview={isDemoPreview}/>
            )}
            <div style={{height:120}}/>
          </div>
        )}
        {phase==="plan"&&<div style={{height:160}}/>}
      </div>

      {/* ── BOTTOM ACTION BAR ── */}
      {phase==="plan"&&(
        <div style={{flexShrink:0,background:"rgba(8,12,20,0.98)",borderTop:"1px solid var(--s2)",
          padding:"10px 14px",paddingBottom:"calc(10px + 58px + env(safe-area-inset-bottom))",zIndex:150}}>
          <button onClick={submitRound} disabled={moves.some(m=>!m)} style={{
            width:"100%",
            background:moves.every(m=>m)?`linear-gradient(135deg,#facc15,#f59e0b)`:"var(--s1)",
            color:moves.every(m=>m)?"#000":"var(--t3)",
            border:"1px solid "+(moves.every(m=>m)?"transparent":"var(--s2)"),
            borderRadius:14,padding:"15px",
            fontSize:15,fontWeight:900,cursor:moves.every(m=>m)?"pointer":"not-allowed",
            letterSpacing:3,textTransform:"uppercase",fontFamily:"'Syne',sans-serif",
            boxShadow:moves.every(m=>m)?"0 0 24px #facc1540":"none",transition:"all 0.2s",
          }}>
            {moves.every(m=>m)?"⚔️ FIGHT ROUND "+(roundIndex+1):"Choose all 3 moves ("+moves.filter(Boolean).length+"/3)"}
          </button>
        </div>
      )}
      <style>{`@keyframes slideIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

function BattleResultCard({result,playerCard,opponentCard,onRematch,onViewRankings,tierIdx,challenger,treasury,playerXP,playerRank,winStreak,matchHistory,specialUsedName,matchMode,dailyModeId,isDemoPreview}){
  if(playerXP===undefined)playerXP=4200;
  if(playerRank===undefined)playerRank=6;
  if(winStreak===undefined)winStreak=0;
  if(matchHistory===undefined)matchHistory=[];
  if(specialUsedName===undefined)specialUsedName=null;
  if(matchMode===undefined)matchMode="ranked";
  if(dailyModeId===undefined)dailyModeId=null;
  if(isDemoPreview===undefined)isDemoPreview=false;
  var won=result.winner==="player";
  var pCard=CARDS[playerCard], oCard=CARDS[opponentCard];
  var accent=won?"#facc15":"#f87171";
  var tier=TIERS[tierIdx];
  // Two-sided pot
  var totalPot=parseFloat((tier.lemx*2).toFixed(4));
  var burnAmt=parseFloat((totalPot*0.10).toFixed(3));
  var prizeAmt=parseFloat((totalPot*0.70).toFixed(3));
  var seasonAmt=parseFloat((totalPot*0.10).toFixed(3));
  var treasAmt=parseFloat((totalPot*0.10).toFixed(3));
  var xpGained=won?120:40;
  var seasonPts=won?15:3;
  // ── DEMO PREVIEW banner (injected into any result type) ──
  var demoBanner = isDemoPreview ? (
    <div style={{marginBottom:12,padding:"8px 12px",
      background:"rgba(233,121,249,0.1)",border:"1px solid rgba(233,121,249,0.3)",
      borderRadius:8,fontSize:10,color:"#c084fc",textAlign:"center",
      fontFamily:"'Space Mono',monospace",lineHeight:1.5}}>
      🎬 DEMO PREVIEW · This result was not saved · No rewards · No streak progress
    </div>
  ) : null;

  // ── DRAW RESULT (overtime exhausted) ──
  if (result.isDraw) {
    return (
      <div className="si" style={{marginTop:16,background:"var(--s0)",
        border:"2px solid #94a3b8",borderRadius:16,padding:"20px 16px",textAlign:"center"}}>
        {demoBanner}
        <div style={{fontSize:52,marginBottom:6}}>🤝</div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,letterSpacing:4,
          color:"#94a3b8",marginBottom:8}}>DRAW</div>
        <div style={{fontSize:12,color:"var(--t2)",marginBottom:14,lineHeight:1.6}}>
          Tie round — both fighters held even through overtime.
        </div>
        <div style={{padding:"10px 14px",background:"rgba(148,163,184,0.08)",
          border:"1px solid rgba(148,163,184,0.2)",borderRadius:10,marginBottom:14,
          fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace",lineHeight:1.7}}>
          No random winner was chosen. Both fighters gave everything.<br/>
          Overtime ran {result.overtimeRounds||5} rounds without a clean winner.
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          <button onClick={onRematch} style={{width:"100%",
            background:"linear-gradient(135deg,#475569,#334155)",
            color:"#fff",border:"none",borderRadius:12,padding:"13px",
            fontSize:14,fontWeight:900,cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif"}}>
            ↺ Play Again
          </button>
          <button onClick={onViewRankings} style={{background:"var(--s1)",border:"1px solid var(--s2)",
            borderRadius:10,padding:"10px",color:"var(--t1)",cursor:"pointer",fontSize:11,
            fontWeight:600,fontFamily:"'Syne',sans-serif"}}>
            🏆 Rankings
          </button>
        </div>
      </div>
    );
  }

  // ── SUDDEN DEATH RESULT ──
  if (result.isSuddenDeath) {
    var sdWon = result.winner === "player";
    return (
      <div className={sdWon?"victory-pop":"defeat-drop"} style={{marginTop:16,background:"var(--s0)",
        border:"2px solid "+(sdWon?"#ef4444":"#94a3b8"),
        borderRadius:16,padding:"18px 16px",textAlign:"center",
        boxShadow:"0 0 40px "+(sdWon?"rgba(239,68,68,0.25)":"rgba(148,163,184,0.1)")}}>
        {demoBanner}
      <div style={{fontSize:sdWon?56:44,marginBottom:6,
          filter:sdWon?"drop-shadow(0 0 20px #ef4444)":"none"}}>
          {sdWon?"🗡️":"💀"}
        </div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,letterSpacing:4,
          color:sdWon?"#ef4444":"#94a3b8",marginBottom:6}}>
          {sdWon?"FIRST BLOOD":"ELIMINATED"}
        </div>
        <div style={{fontSize:9,color:"#ef4444",fontFamily:"'Space Mono',monospace",
          letterSpacing:"0.14em",marginBottom:12}}>💀 SUDDEN DEATH MODE</div>

        {/* SD verdict */}
        <div style={{padding:"12px 14px",
          background:sdWon?"rgba(239,68,68,0.08)":"rgba(148,163,184,0.06)",
          border:"1px solid "+(sdWon?"rgba(239,68,68,0.3)":"rgba(148,163,184,0.2)"),
          borderRadius:10,marginBottom:14,fontSize:13,color:sdWon?"#fca5a5":"#94a3b8",
          lineHeight:1.6,fontStyle:"italic"}}>
          "{result.sdReason}"
        </div>

        {/* Stats */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,marginBottom:14}}>
          {[
            ["Slots Played",result.totalSlotsResolved,"var(--t1)"],
            ["Dmg Dealt",result.finalScore.playerA,CARDS[playerCard].color],
            ["Dmg Taken",result.finalScore.playerB,CARDS[opponentCard].color],
          ].map(function(row){return(
            <div key={row[0]} style={{background:"var(--bg)",border:"1px solid var(--s2)",borderRadius:6,padding:"8px 4px",textAlign:"center"}}>
              <div style={{fontSize:8,color:"var(--t3)",marginBottom:2,fontFamily:"'Space Mono',monospace"}}>{row[0]}</div>
              <div style={{fontSize:18,fontWeight:900,color:row[2]}}>{row[1]}</div>
            </div>
          );})}
        </div>

        {/* SD rule reminder */}
        <div style={{marginBottom:14,padding:"10px 12px",background:"var(--bg)",borderRadius:8,
          fontSize:10,color:"var(--t2)",lineHeight:1.6,textAlign:"left"}}>
          <div style={{fontFamily:"'Space Mono',monospace",fontSize:8,color:"#ef4444",letterSpacing:"0.1em",marginBottom:5}}>SUDDEN DEATH RULES</div>
          <div>· First successful hit wins instantly</div>
          <div>· Both hit simultaneously → overtime begins</div>
          <div>· No damage? Next round begins</div>
        </div>

        {sdWon&&(
          <div style={{marginBottom:14,padding:"8px 12px",background:"rgba(245,230,66,0.06)",
            border:"1px solid rgba(245,230,66,0.2)",borderRadius:8,fontSize:11,color:"var(--y)"}}>
            +50 XP · Daily streak extended 🔥
          </div>
        )}

        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          <button onClick={onRematch} style={{width:"100%",
            background:sdWon?"linear-gradient(135deg,#ef4444,#b91c1c)":"linear-gradient(135deg,#475569,#334155)",
            color:"#fff",border:"none",borderRadius:12,padding:"13px",
            fontSize:14,fontWeight:900,cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif"}}>
            ↺ {sdWon?"FIGHT AGAIN":"TRY AGAIN"}
          </button>
          <button onClick={onViewRankings} style={{background:"var(--s1)",border:"1px solid var(--s2)",
            borderRadius:10,padding:"10px",color:"var(--y)",cursor:"pointer",fontSize:11,
            fontWeight:600,fontFamily:"'Syne',sans-serif"}}>
            🗓️ Back to Daily
          </button>
        </div>
        <div style={{marginTop:10,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
          Daily Challenge · Sudden Death Mode · No LEMX required
        </div>
      </div>
    );
  }

  var newXP = playerXP + (won?120:40);
  var newRank = won ? Math.max(1,playerRank-1) : playerRank;
  var xpInLevel = newXP % 600;
  var newStreak = won ? winStreak+1 : 0;
  var rankMsg = won
    ? (newRank<=3 ? "🏆 You're in the Top 3!" : `Rank #${newRank} — ${newRank-3} wins from Top 3`)
    : (newRank>=8 ? `⚠️ Rank #${newRank} — ${10-newRank+1} losses from falling Top 10` : `You're Rank #${newRank} — push for Top 3`);
  var streakMsg = newStreak>=3 ? ("🔥 "+newStreak+"-win streak!") : newStreak>=2 ? ("🔥 "+newStreak+" in a row") : "";
  var netEarnings = won ? parseFloat((prizeAmt - (tier?tier.lemx:0)).toFixed(3)) : -(tier?tier.lemx:0);

  // ── Helper: compact stats box ──
  function statsBox(accentColor) {
    return (
      <div className="box" style={{marginBottom:14,textAlign:"left"}}>
        {[
          ["Damage Dealt", result.finalScore.playerA, pCard.color],
          ["Damage Taken", result.finalScore.playerB, oCard.color],
          ["Rounds", Math.ceil((result.totalSlotsResolved||3)/3), "var(--t1)"],
        ].map(function(row){return(
          <div key={row[0]} style={{display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid var(--s2)"}}>
            <span style={{fontSize:12,color:"var(--t1)"}}>{row[0]}</span>
            <span style={{fontSize:12,color:row[2],fontWeight:700}}>{row[1]}</span>
          </div>
        );})}
        {specialUsedName&&<div style={{padding:"6px 0",fontSize:11,color:"var(--y)"}}>✨ Special Used: {specialUsedName}</div>}
      </div>
    );
  }

  // Determine match type for messaging
  var isDaily = !!dailyModeId && !isDemoPreview;
  var isDemo  = !!isDemoPreview;
  var isFree  = matchMode==="free" && !isDaily && !isDemo;

  // ── DEMO BATTLE result ──
  if(isDemo && matchMode==="free") return (
    <div className="si" style={{marginTop:16,background:"var(--s0)",
      border:"1px solid rgba(233,121,249,0.35)",
      borderRadius:16,padding:"20px 16px",textAlign:"center"}}>
      {demoBanner}
      <div style={{fontSize:40,marginBottom:6}}>🎬</div>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:"#c084fc",letterSpacing:3,marginBottom:6}}>
        DEMO BATTLE COMPLETE
      </div>
      <div style={{fontSize:12,color:"var(--t2)",marginBottom:14}}>
        {won?"You won the demo battle.":"You lost the demo battle."}
      </div>
      {statsBox("#c084fc")}
      <div style={{marginBottom:16,padding:"8px 12px",
        background:"rgba(233,121,249,0.08)",border:"1px solid rgba(233,121,249,0.2)",
        borderRadius:8,fontSize:11,color:"#c084fc",lineHeight:1.6}}>
        No rewards, streaks, leaderboard points, or burns were saved.
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        <button onClick={onRematch} style={{width:"100%",background:"rgba(233,121,249,0.15)",
          color:"#c084fc",border:"1px solid rgba(233,121,249,0.4)",borderRadius:12,padding:"13px",
          fontSize:14,fontWeight:900,cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif"}}>
          🎬 Run Again
        </button>
        <button onClick={onViewRankings} style={{background:"var(--s1)",border:"1px solid var(--s2)",
          borderRadius:10,padding:"10px",color:"var(--t1)",cursor:"pointer",fontSize:11,
          fontWeight:600,fontFamily:"'Syne',sans-serif"}}>
          🗓️ Back to Daily
        </button>
      </div>
    </div>
  );

  // ── DAILY CHALLENGE result ──
  if(isDaily) return (
    <div className={won?"victory-pop":"si"} style={{marginTop:16,background:"var(--s0)",
      border:"1px solid "+(won?"rgba(245,230,66,0.4)":"rgba(255,77,26,0.3)"),
      borderRadius:16,padding:"20px 16px",textAlign:"center",
      boxShadow:won?"0 0 30px rgba(245,230,66,0.12)":"none"}}>
      <div style={{fontSize:won?56:44,marginBottom:6,
        filter:won?"drop-shadow(0 0 18px rgba(245,230,66,0.7))":"none"}}>
        {won?"🏆":"💪"}
      </div>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,letterSpacing:3,marginBottom:6,
        color:won?"var(--y)":"var(--r)"}}>
        {won?"DAILY CHALLENGE COMPLETE":"DAILY CHALLENGE ATTEMPT"}
      </div>
      <div style={{fontSize:12,color:"var(--t2)",marginBottom:14,lineHeight:1.5}}>
        {won
          ? "You completed today's challenge. Streak extended 🔥"
          : "You gave it a shot. Try again to complete today's challenge."}
      </div>

      {won&&(
        <div style={{marginBottom:14,padding:"10px 14px",
          background:"rgba(245,230,66,0.08)",border:"1px solid rgba(245,230,66,0.2)",
          borderRadius:10}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8}}>
            {[
              ["+50 XP","XP Earned","var(--y)"],
              ["+1","Streak","var(--r)"],
              ["+1","Week Pts","#c084fc"],
            ].map(function(row){return(
              <div key={row[0]} style={{textAlign:"center"}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:row[2]}}>{row[0]}</div>
                <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{row[1]}</div>
              </div>
            );})}
          </div>
        </div>
      )}

      {statsBox(won?"var(--y)":"var(--r)")}

      <div style={{marginBottom:16,padding:"8px 12px",
        background:won?"rgba(168,255,62,0.07)":"rgba(255,77,26,0.07)",
        border:"1px solid "+(won?"rgba(168,255,62,0.2)":"rgba(255,77,26,0.2)"),
        borderRadius:8,fontSize:10,color:"var(--t2)",lineHeight:1.6}}>
        Daily Challenge · Free to play · No LEMX required<br/>
        <span style={{color:"var(--t3)"}}>Results saved to your daily progress only.</span>
      </div>

      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        <button onClick={onRematch} style={{width:"100%",
          background:won?"linear-gradient(135deg,var(--y),#f59e0b)":"linear-gradient(135deg,#ef4444,#b91c1c)",
          color:won?"#000":"#fff",border:"none",borderRadius:12,padding:"13px",
          fontSize:14,fontWeight:900,cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif"}}>
          {won?"🏆 Fight Again":"↺ Try Again"}
        </button>
        <button onClick={onViewRankings} style={{background:"var(--s1)",border:"1px solid var(--s2)",
          borderRadius:10,padding:"10px",color:"var(--y)",cursor:"pointer",fontSize:11,
          fontWeight:600,fontFamily:"'Syne',sans-serif"}}>
          🗓️ Back to Daily
        </button>
      </div>
    </div>
  );

  // ── FREE PLAY (true practice) result ──
  if(isFree) return (
    <div className="si" style={{marginTop:16,background:"var(--s0)",border:"1px solid rgba(168,255,62,0.3)",
      borderRadius:16,padding:"20px 16px",textAlign:"center"}}>
      <div style={{fontSize:40,marginBottom:6}}>🎮</div>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:"var(--g)",letterSpacing:3,marginBottom:6}}>
        PRACTICE COMPLETE
      </div>
      <div style={{fontSize:12,color:"var(--t2)",marginBottom:16}}>
        {won?"Well played! This was a practice match.":"Good effort! Practice makes perfect."}
      </div>
      {statsBox("var(--g)")}
      <div style={{marginBottom:16,padding:"8px 12px",background:"rgba(168,255,62,0.08)",
        border:"1px solid rgba(168,255,62,0.2)",borderRadius:8,fontSize:11,color:"var(--g)",lineHeight:1.6}}>
        No LEMX spent · No rewards · No burn · No XP · No rank change<br/>
        <span style={{color:"var(--t2)",fontSize:10}}>Play ranked matches to earn XP, season points, and early-access rewards.</span>
      </div>
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        <button onClick={onRematch} style={{width:"100%",background:"linear-gradient(135deg,#4ade80,#22c55e)",
          color:"#000",border:"none",borderRadius:12,padding:"13px",fontSize:14,fontWeight:900,
          cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif"}}>🎮 Play Again</button>
        <div style={{display:"flex",gap:8}}>
          <button onClick={onRematch} style={{flex:1,background:"var(--s1)",border:"1px solid var(--s2)",
            borderRadius:10,padding:"10px",color:"var(--y)",cursor:"pointer",fontSize:11,
            fontWeight:700,fontFamily:"'Syne',sans-serif"}}>⚔️ Enter Ranked Arena</button>
          <button onClick={onViewRankings} style={{flex:1,background:"var(--s1)",border:"1px solid var(--s2)",
            borderRadius:10,padding:"10px",color:"var(--t1)",cursor:"pointer",fontSize:11,
            fontWeight:600,fontFamily:"'Syne',sans-serif"}}>🃏 View Cards</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={won?"victory-pop":"defeat-drop"} style={{marginTop:16,background:"var(--s0)",
      border:`2px solid ${accent}`,
      borderRadius:16,padding:"18px 16px",textAlign:"center",boxShadow:`0 0 40px ${accent}20`}}>
      {demoBanner}
      <div style={{fontSize:won?60:44,marginBottom:4,
        filter:won?"drop-shadow(0 0 24px "+accent+")":"none",
        animation:won?"float 2s ease-in-out infinite":"none"}}>{won?"🏆":"💀"}</div>
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:won?40:30,letterSpacing:4,
        color:accent,marginBottom:3,textShadow:won?"0 0 24px "+accent+"50":"none"}}>
        {won?"VICTORY":"DEFEAT"}
      </div>
      {won&&newStreak>=2&&(
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:"var(--r)",marginBottom:4,letterSpacing:2}}>
          {streakMsg}
        </div>
      )}
      <div style={{fontSize:12,color:won?"var(--g)":"var(--t2)",marginBottom:4,fontWeight:won?700:400}}>
        {rankMsg}
      </div>
      <div style={{fontSize:11,color:"var(--t2)",marginBottom:10}}>
        {won?"You outplayed the Arena Challenger — every burn grows the ecosystem.":"Your burn contributed to LEMX supply reduction. The loop continues."}
      </div>

      {/* LQ identity row on result */}
      {(function(){
        var myLQ = LQ_PLAYER_FEATURED["You"];
        var oppLQ = challenger ? (LQ_PLAYER_FEATURED[challenger.name]||null) : null;
        if (!myLQ && !oppLQ) return null;
        return (
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            {myLQ&&(
              <div style={{flex:1,padding:"6px 10px",
                background:"rgba(168,100,255,0.08)",border:"1px solid rgba(168,100,255,0.2)",
                borderRadius:8,display:"flex",alignItems:"center",gap:6}}>
                <span style={{fontSize:16}}>{myLQ.emoji}</span>
                <div>
                  <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>YOUR NFT</div>
                  <div style={{fontSize:9,color:"#c084fc",fontWeight:700}}>{myLQ.name}</div>
                </div>
              </div>
            )}
            {oppLQ&&(
              <div style={{flex:1,padding:"6px 10px",
                background:"rgba(168,100,255,0.06)",border:"1px solid rgba(168,100,255,0.15)",
                borderRadius:8,display:"flex",alignItems:"center",gap:6}}>
                <span style={{fontSize:16}}>{oppLQ.emoji}</span>
                <div>
                  <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>OPP NFT</div>
                  <div style={{fontSize:9,color:"#c084fc",fontWeight:700}}>{oppLQ.name}</div>
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* Win reward block */}
      {won&&(
        <div style={{marginBottom:12,padding:"12px 14px",background:"rgba(245,230,66,0.08)",
          border:"1px solid rgba(245,230,66,0.25)",borderRadius:10,textAlign:"left"}}>
          <div style={{fontSize:9,color:"var(--y)",fontFamily:"'Space Mono',monospace",marginBottom:3,letterSpacing:"0.1em"}}>
            🏆 SKILL REWARD — PAID FROM ARENA TREASURY
          </div>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:"var(--y)",marginBottom:2}}>
            +{prizeAmt.toFixed(3)} testnet LEMX
          </div>
          <div style={{display:"flex",gap:10,marginTop:4,flexWrap:"wrap"}}>
            <span style={{fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace"}}>≈ ${(prizeAmt*LEMX_PRICE).toFixed(2)} demo</span>
            <span style={{fontSize:9,color:"var(--g)",fontFamily:"'Space Mono',monospace"}}>+{won?120:40} XP</span>
            <span style={{fontSize:9,color:"var(--y)",fontFamily:"'Space Mono',monospace"}}>+18 season pts</span>
          </div>
          <div style={{fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace",marginTop:4}}>
            🏦 Paid from Arena Treasury
          </div>
        </div>
      )}

      {/* Lose contribution block */}
      {!won&&(
        <div style={{marginBottom:12,padding:"12px 14px",background:"rgba(255,77,26,0.06)",
          border:"1px solid rgba(255,77,26,0.2)",borderRadius:10,textAlign:"left"}}>
          <div style={{display:"flex",flexDirection:"column",gap:6}}>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <span style={{fontSize:11,color:"var(--t1)"}}>🔥 Testnet Burn</span>
              <span style={{fontSize:11,color:"var(--r)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>{burnAmt.toFixed(3)} LEMX</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <span style={{fontSize:11,color:"var(--t1)"}}>📊 Season Pool</span>
              <span style={{fontSize:11,color:"var(--y)",fontFamily:"'Space Mono',monospace"}}>contributed</span>
            </div>
            <div style={{display:"flex",justifyContent:"space-between"}}>
              <span style={{fontSize:11,color:"var(--t1)"}}>⭐ XP Gained</span>
              <span style={{fontSize:11,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>+{xpGained}</span>
            </div>
          </div>
          <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",lineHeight:1.5}}>
            Your match still contributed to the Lemon Arena economy.
          </div>
        </div>
      )}

      {/* Pot breakdown */}
      <div style={{background:"var(--bg)",borderRadius:8,padding:"10px 12px",marginBottom:12,textAlign:"left"}}>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:8,letterSpacing:"0.1em"}}>
          MATCH POT BREAKDOWN · {totalPot} testnet LEMX total
        </div>
        {[
          ["🔥 Testnet Burn (10%)",  burnAmt,   "var(--r)"],
          ["🏆 Prize Pool (70%)",      prizeAmt,  "var(--g)"],
          ["🌊 Sim. Season (10%)",     seasonAmt, "var(--y)"],
          ["🏦 Arena Treasury (10%)",  treasAmt,  "var(--t1)"],
        ].map(([l,v,col])=>(
          <div key={l} style={{display:"flex",justifyContent:"space-between",padding:"4px 0",
            borderBottom:"1px solid var(--s2)"}}>
            <span style={{fontSize:11,color:"var(--t1)"}}>{l}</span>
            <span style={{fontSize:11,color:col,fontFamily:"'Space Mono',monospace",fontWeight:700}}>{v} LEMX</span>
          </div>
        ))}
      </div>

      {/* XP / season / rank */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7,marginBottom:12}}>
        {[
          ["⚡ XP",        `+${xpGained}`,  "var(--y)"],
          ["🌊 Season",    `+${seasonPts}`,  "var(--g)"],
          ["📈 Rank",      won?"+1 ↑":"−0",  won?"var(--g)":"var(--t2)"],
        ].map(([l,v,col])=>(
          <div key={l} style={{padding:"8px 6px",background:"var(--s1)",border:"1px solid var(--s2)",borderRadius:8,textAlign:"center"}}>
            <div style={{fontSize:9,color:"var(--t3)",marginBottom:2}}>{l}</div>
            <div style={{fontSize:14,fontWeight:700,color:col}}>{v}</div>
          </div>
        ))}
      </div>

      {/* Battle stats */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:6,marginBottom:14}}>
        {[{l:"Dmg Out",v:result.finalScore.playerA,c:pCard.color},
          {l:"Dmg In",v:result.finalScore.playerB,c:oCard.color},
          {l:"Rounds",v:Math.ceil(result.totalSlotsResolved/3),c:"#60a5fa"},
          {l:"Slots",v:result.totalSlotsResolved,c:"var(--t2)"}
        ].map(function(row){return(
          <div key={row.l} style={{background:"var(--bg)",border:"1px solid var(--s2)",borderRadius:6,padding:"7px 4px",textAlign:"center"}}>
            <div style={{fontSize:8,color:"var(--t3)",marginBottom:2,fontFamily:"'Space Mono',monospace"}}>{row.l}</div>
            <div style={{fontSize:16,fontWeight:900,color:row.c}}>{row.v}</div>
          </div>
        );})}
      </div>

      {/* XP + Rank update */}
      <div className="box" style={{marginBottom:12,textAlign:"left",padding:"12px 14px"}}>
        <div className="lbl">PROGRESSION UPDATE</div>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:6,fontSize:11}}>
          <span style={{color:"var(--t1)"}}>⚡ XP</span>
          <span style={{color:"var(--y)",fontFamily:"'Space Mono',monospace"}}>{newXP.toLocaleString()}</span>
        </div>
        <div style={{height:8,background:"var(--s2)",borderRadius:4,overflow:"hidden",marginBottom:8,position:"relative"}}>
          <div style={{
            height:"100%",background:"linear-gradient(90deg,var(--y),var(--g))",borderRadius:4,
            width:`${(xpInLevel/600)*100}%`,
            transition:"width 1s cubic-bezier(0.4,0,0.2,1)",
          }}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:10}}>
          <span style={{color:"var(--t2)"}}>📈 Rank</span>
          <span style={{color:won?"var(--g)":"var(--t2)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>
            #{newRank} {won?"↑":""}</span>
        </div>
        {specialUsedName&&(
          <div style={{marginTop:6,fontSize:10,color:"var(--y)"}}>
            ✨ Special Used: {specialUsedName}
          </div>
        )}
      </div>
      {/* Burn impact moment — FIX 3 */}
      <div style={{
        padding:"10px 14px",marginBottom:10,
        background:"rgba(255,77,26,0.08)",
        border:"1px solid rgba(255,77,26,0.25)",
        borderRadius:10,textAlign:"center",
      }}>
        <div style={{fontSize:16,marginBottom:4}}>🔥</div>
        <div style={{fontSize:13,fontWeight:700,color:"var(--r)",fontFamily:"'Bebas Neue',sans-serif",letterSpacing:"0.05em"}}>
          This match burned {burnAmt.toFixed(3)} LEMX permanently
        </div>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginTop:3}}>
          Testnet burn preview · Your match contributed to the Lemon Arena economy
        </div>
      </div>
      {/* ── MATCH HIGHLIGHT ── */}
      {(function(){
        var log = result.log||[];
        var bigHitDmg = 0; var bigHit = null; var bestBlock = null; var clutchMoment = null;
        for (var li=0; li<log.length; li++) {
          var entry = log[li];
          if (!entry||entry.isOvertimeSummary||entry.isOvertimeIntro) continue;
          if ((entry.aDealt||0) > bigHitDmg) { bigHitDmg=entry.aDealt; bigHit=entry; }
          if (entry.notes) {
            for (var ni=0; ni<entry.notes.length; ni++) {
              var note=entry.notes[ni];
              if (note.type==="shield"&&!bestBlock) bestBlock=note;
              if ((note.type==="special"||note.type==="cc")&&!clutchMoment) clutchMoment=note;
            }
          }
        }
        var hl = [];
        if (bigHit&&bigHitDmg>=2) hl.push("🔥 Biggest Hit: "+pCard.name+" dealt "+bigHitDmg+" damage.");
        if (bestBlock) hl.push("🛡 "+bestBlock.text);
        if (clutchMoment) hl.push("✨ "+clutchMoment.text);
        if (won&&result.overtimeRounds>0) hl.push("⚡ Overtime Victory — "+result.overtimeRounds+" overtime round"+(result.overtimeRounds>1?"s":"")+".");
        if (hl.length===0) hl.push(won?"🏆 Clean victory — well played.":"💪 Good fight — study the log.");
        var tier = TIERS[tierIdx]||TIERS[0];
        var burnAmt = (parseFloat((tier.entry||"0").replace(/[^0-9.]/g,""))*0.1||0.005).toFixed(3);
        var shareText = (won?"Won in Lemon Arena! Rank #"+playerRank+" "+hl[0]+" Burned "+burnAmt+" LEMX. Built for LemonChain.":"Fought in Lemon Arena! Rank #"+playerRank+" "+hl[0]+" Burned "+burnAmt+" LEMX. Built for LemonChain.");
        return (
          <div className="box" style={{marginBottom:10,background:"rgba(245,230,66,0.05)",borderColor:"rgba(245,230,66,0.2)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div className="lbl" style={{marginBottom:0}}>⚡ MATCH HIGHLIGHTS</div>
              <button onClick={function(){
                if(navigator.share){navigator.share({text:shareText}).catch(function(){});}
                else{try{navigator.clipboard.writeText(shareText);}catch(e){} alert("Copied!");}
              }} style={{fontSize:9,padding:"3px 10px",background:"var(--y)",color:"#000",
                border:"none",borderRadius:6,cursor:"pointer",fontWeight:700,fontFamily:"'Syne',sans-serif"}}>
                📤 Share
              </button>
            </div>
            {hl.map(function(h,hi){return(
              <div key={hi} style={{fontSize:11,color:"var(--t1)",padding:"4px 0",
                borderBottom:hi<hl.length-1?"1px solid var(--s2)":"none"}}>{h}</div>
            );})}
          </div>
        );
      })()}

      {/* ── ECOSYSTEM IMPACT (ranked only) ── */}
      {matchMode==="ranked"&&(function(){
        var tier = TIERS[tierIdx]||TIERS[0];
        var entry = parseFloat((tier.entry||"0").replace(/[^0-9.]/g,""))||0.05;
        var burned = (entry*0.1).toFixed(3);
        var season = (entry*0.1).toFixed(3);
        return (
          <div className="box" style={{marginBottom:10,background:"rgba(255,77,26,0.05)",borderColor:"rgba(255,77,26,0.2)"}}>
            <div className="lbl" style={{color:"var(--r)",marginBottom:6}}>🔥 ECOSYSTEM IMPACT</div>
            <div style={{fontSize:11,color:"var(--t1)",marginBottom:8}}>
              This match burned <strong style={{color:"var(--r)"}}>{burned} LEMX</strong> permanently.
            </div>
            {[["🔥 Burned",burned+" LEMX"],["🌊 Season Pool +",season+" LEMX"],["🏦 Treasury +",season+" LEMX"],["📊 Platform",">840 LEMX this season"]].map(function(row){return(
              <div key={row[0]} style={{display:"flex",justifyContent:"space-between",padding:"2px 0",fontSize:10,color:"var(--t2)"}}>
                <span>{row[0]}</span><span style={{color:"var(--r)",fontFamily:"'Space Mono',monospace"}}>{row[1]}</span>
              </div>
            );})}
          </div>
        );
      })()}

      {/* ── KING SLAYER ── */}
      {won&&matchMode==="ranked"&&challenger&&(challenger.rank===1||challenger.isKing)&&(
        <div style={{marginBottom:10,padding:"12px",
          background:"linear-gradient(135deg,rgba(251,191,36,0.12),var(--s0))",
          border:"2px solid #fbbf24",borderRadius:12,textAlign:"center"}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,color:"#fbbf24",letterSpacing:3,marginBottom:4}}>👑 KING SLAYER</div>
          <div style={{fontSize:11,color:"var(--t1)",marginBottom:8}}>You defeated the King of the Arena.</div>
          <div style={{display:"flex",justifyContent:"center",gap:20}}>
            {[["50","BONUS XP"],["10","SEASON PTS"]].map(function(row){return(
              <div key={row[0]} style={{textAlign:"center"}}>
                <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"#fbbf24"}}>+{row[0]}</div>
                <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{row[1]}</div>
              </div>
            );})}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{display:"flex",flexDirection:"column",gap:8}}>
        <button onClick={onRematch} style={{
          width:"100%",background:"linear-gradient(135deg,#facc15,#f59e0b)",
          color:"#000",border:"none",borderRadius:12,padding:"13px",
          fontSize:14,fontWeight:900,cursor:"pointer",letterSpacing:2,fontFamily:"'Syne',sans-serif",
          boxShadow:"0 0 20px rgba(250,204,21,0.25)",
        }}>↺ Rematch</button>
        <div style={{display:"flex",gap:8}}>
          <button onClick={onRematch} style={{flex:1,background:"var(--s1)",border:"1px solid var(--s2)",
            borderRadius:10,padding:"10px",color:"var(--t1)",cursor:"pointer",fontSize:11,
            fontWeight:600,fontFamily:"'Syne',sans-serif"}}>🎲 New Opponent</button>
          <button onClick={onViewRankings} style={{flex:1,background:"var(--s1)",border:"1px solid var(--s2)",
            borderRadius:10,padding:"10px",color:"var(--y)",cursor:"pointer",fontSize:11,
            fontWeight:600,fontFamily:"'Syne',sans-serif"}}>🏆 Rankings</button>
        </div>
      </div>
      <div style={{marginTop:10,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",lineHeight:1.5}}>
        Early-access rewards · Testnet burns · Testnet balances<br/>
        Pre-mainnet testnet transactions
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// CARDS SCREEN
// ═══════════════════════════════════════════════════════════
function CardsScreen({ balance, setBalance }) {
  var [coll]=useState(()=>{var c={};Object.keys(CARDS).forEach(id=>{c[id]=Math.floor(Math.random()*3)});c["CITRUS_SNIPER"]=3;c["ZEST_BERSERKER"]=2;return c});
  var [credits,setCredits]=useState(3);
  var [burn,setBurn]=useState(0.06);
  var [opening,setOpening]=useState(false);
  var [newCard,setNewCard]=useState(null);
  var [sub,setSub]=useState("collection");
  var [detail,setDetail]=useState(null);

  var [shards,setShards]=useState(65);
  var openPack=(useBurn)=>{
    if(useBurn&&balance<burn)return;
    if(!useBurn&&credits<1)return;
    if(useBurn)setBalance(b=>b-burn);else setCredits(c=>c-1);
    setOpening(true);
    setTimeout(()=>{
      var ids=Object.keys(CARDS);
      var id=ids[Math.floor(Math.random()*ids.length)];
      var isDupe=(coll[id]||0)>0;
      if(isDupe) setShards(s=>s+10);
      setNewCard({id,isDupe});
      setOpening(false);
    },1400);
  };

  return (
    <div className="page">
      <div style={{marginBottom:18}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,color:"var(--y)"}}>COLLECTION</div>
        <p style={{fontSize:12,color:"var(--t1)",marginTop:2}}>{Object.values(coll).filter(v=>v>0).length}/{Object.keys(CARDS).length} cards owned</p>
      </div>
      <div style={{display:"flex",gap:6,marginBottom:18,overflowX:"auto",paddingBottom:2}}>
        {["collection","packs","mastery"].map(t=>(
          <button key={t} onClick={()=>{setSub(t);setDetail(null)}} style={{
            flexShrink:0,padding:"8px 14px",borderRadius:8,border:"none",cursor:"pointer",
            background:sub===t?"var(--y)":"var(--s0)",color:sub===t?"#000":"var(--t2)",
            fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:12,textTransform:"capitalize",minHeight:42}}>
            {t}
          </button>
        ))}
      </div>

      {sub==="collection"&&(
        <div>
          <div className="g2">
            {Object.keys(CARDS).map(id=>(
              <div key={id} style={{position:"relative"}}>
                <CardMini cardId={id} selected={detail===id} onClick={()=>setDetail(detail===id?null:id)}/>
                <div style={{position:"absolute",top:6,right:6,
                  background:coll[id]>0?"var(--y)":"var(--s2)",
                  color:coll[id]>0?"#000":"var(--t2)",
                  fontFamily:"'Space Mono',monospace",fontSize:9,fontWeight:700,padding:"2px 5px",borderRadius:3}}>×{coll[id]}</div>
              </div>
            ))}
          </div>
          {detail&&CARDS[detail]&&(
              <div className="fu" style={{marginTop:14,
                background:"linear-gradient(135deg,"+CARDS[detail].color+"12,var(--s0))",
                border:"1px solid "+CARDS[detail].color+"60",borderRadius:12,overflow:"hidden"}}>
                <div style={{height:2,background:({common:"#475569",rare:"#60a5fa",epic:"#a78bfa",legendary:"#F5E642"})[CARDS[detail].rarity]||"#475569"}}/>
                <div style={{padding:"14px"}}>
                  <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:10}}>
                    <span style={{fontSize:32}}>{CARDS[detail].emoji}</span>
                    <div>
                      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:CARDS[detail].color}}>{CARDS[detail].name}</div>
                      <div style={{display:"flex",alignItems:"center",gap:8,flexWrap:"wrap"}}>
                    <span style={{fontSize:9,color:"var(--t2)",fontFamily:"'Space Mono',monospace"}}>{CARDS[detail].style} · {CARDS[detail].rarity}</span>
  
                  </div>
                    </div>
                  </div>
                  <div style={{background:"var(--bg)",borderRadius:8,padding:"9px 11px",marginBottom:8}}>
                    <div style={{fontSize:9,color:"var(--t3)",letterSpacing:1.5,marginBottom:3,fontFamily:"'Space Mono',monospace"}}>PASSIVE</div>
                    <div style={{fontSize:12,color:"var(--t1)",lineHeight:1.5}}>{CARDS[detail].passive}</div>
                  </div>
                  <div style={{background:"var(--bg)",borderRadius:8,padding:"9px 11px",border:"1px solid "+CARDS[detail].color+"30"}}>
                    <div style={{fontSize:9,color:CARDS[detail].color,letterSpacing:1.5,marginBottom:3,fontFamily:"'Space Mono',monospace"}}>✨ {CARDS[detail].special.name}</div>
                    <div style={{fontSize:12,color:"var(--t0)",lineHeight:1.5}}>{CARDS[detail].special.desc}</div>
                  </div>
                </div>
              </div>
            )}
        </div>
      )}

      {sub==="packs"&&(
        <div style={{display:"flex",flexDirection:"column",gap:14}}>
          {/* How to earn cards */}
          <div className="box" style={{background:"linear-gradient(135deg,rgba(245,230,66,0.05),var(--s0))"}}>
            <div className="lbl">HOW TO EARN CARDS</div>
            {[
              ["🔐","LEMX Vault","Lock LEMX → earn pack credits → open packs"],
              ["🔥","Burn to Open","Burn LEMX directly for an instant cosmetic pack"],
              ["💎","Duplicate Shards","Duplicates → +10 shards · 30 shards = 1 mastery upgrade · cosmetic only"],
              ["🔮","LemQuest NFTs","Future: LemQuest NFTs unlock card skins, arena badges, and cosmetic access"],
            ].map(function(row){return(
              <div key={row[0]} style={{display:"flex",gap:10,padding:"7px 0",borderBottom:"1px solid var(--s2)",alignItems:"flex-start"}}>
                <span style={{fontSize:18,flexShrink:0,width:24,textAlign:"center"}}>{row[0]}</span>
                <div>
                  <div style={{fontSize:11,fontWeight:700,color:"var(--t0)",marginBottom:1}}>{row[1]}</div>
                  <div style={{fontSize:10,color:"var(--t2)"}}>{row[2]}</div>
                </div>
              </div>
            );})}
          </div>
          <div className="box" style={{background:"linear-gradient(135deg,rgba(245,230,66,0.08),var(--s0))",borderColor:"var(--yd)"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:"var(--y)",marginBottom:4}}>🃏 PACK CREDITS</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:38,color:"var(--y)",marginBottom:8}}>{credits}</div>
            <p style={{fontSize:12,color:"var(--t1)",marginBottom:6}}>Earned from the LEMX Vault. Each pack contains cosmetic cards only.</p>
            <p style={{fontSize:10,color:"var(--t3)",marginBottom:6}}>
              Duplicate cards → +10 Card Shards · 30 shards = +1 mastery upgrade · Mastery is cosmetic only.
            </p>
            <p style={{fontSize:10,color:"var(--t3)",marginBottom:12}}>
              Arena packs are gameplay cosmetics only. LemQuest Mystery Boxes are the premium NFT path.
            </p>
            <button className="btn by bfw" onClick={()=>openPack(false)} disabled={credits<1}>Open Arena Pack (Credit)</button>
          </div>
          <div className="box" style={{background:"linear-gradient(135deg,rgba(255,77,26,0.08),var(--s0))",borderColor:"var(--rd)"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:"var(--r)",marginBottom:4}}>🔥 BURN TO OPEN</div>
            <p style={{fontSize:12,color:"var(--t1)",marginBottom:4}}>Use a testnet burn to open a cosmetic arena pack.</p>
            <p style={{fontSize:10,color:"var(--t3)",marginBottom:6}}>Card mastery is cosmetic only. Does not affect battle stats.</p>
            <p style={{fontSize:10,color:"var(--t3)",marginBottom:10}}>
              Lemon Arena packs are gameplay cosmetics. LemonQuest Mystery Boxes remain the premium NFT collection path. Does not mint LemonQuest NFTs.
            </p>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
              <span style={{fontSize:12,color:"var(--t1)"}}>Testnet Burn</span>
              <span style={{fontSize:12,color:"var(--r)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>{burn.toFixed(2)} LEMX</span>
            </div>
            <input type="range" min={0.06} max={0.61} step={0.01} value={burn} onChange={e=>setBurn(parseFloat(e.target.value))}
              style={{width:"100%",accentColor:"var(--r)",marginBottom:12}}/>
            <button className="btn br bfw" onClick={()=>openPack(true)} disabled={balance<burn}>
              🔥 Testnet Burn {burn.toFixed(2)} testnet LEMX
            </button>
          </div>
          <div className="box" style={{minHeight:180,display:"flex",alignItems:"center",justifyContent:"center"}}>
            {opening
              ?<div style={{textAlign:"center"}}><div className="spin" style={{fontSize:44,display:"inline-block"}}>🃏</div><div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:"var(--y)",marginTop:8}}>OPENING...</div></div>
              :newCard
                ?<div className="fu" style={{width:"100%"}}>
                   <div style={{fontSize:10,color:newCard.isDupe?"var(--y)":"var(--g)",fontFamily:"'Space Mono',monospace",marginBottom:8,textAlign:"center"}}>
                     {newCard.isDupe?"🔄 DUPLICATE":"✨ NEW COSMETIC CARD"}
                   </div>
                   <CardMini cardId={newCard.id}/>
                   <div style={{marginTop:10,padding:"8px 10px",
                     background:newCard.isDupe?"rgba(245,230,66,0.08)":"rgba(168,255,62,0.08)",
                     borderRadius:8,textAlign:"center",fontSize:12,
                     color:newCard.isDupe?"var(--y)":"var(--g)"}}>
                     {newCard.isDupe
                       ?"Duplicate converted into +10 Card Shards · cosmetic only"
                       :`New cosmetic card unlocked: ${CARDS[newCard.id].name}`}
                   </div>
                   <button className="btn bg-btn bfw" style={{marginTop:10}} onClick={()=>setNewCard(null)}>Open Another Demo Pack</button>
                 </div>
                :<div style={{textAlign:"center",color:"var(--t3)"}}><div style={{fontSize:38,marginBottom:8}}>🎴</div><div style={{fontSize:11,fontFamily:"'Space Mono',monospace"}}>Open a pack to see your card</div></div>
            }
          </div>
        </div>
      )}

      {sub==="mastery"&&(
        <div style={{display:"flex",flexDirection:"column",gap:9}}>
          {Object.values(CARDS).map(c=>{
            var w=Math.floor(Math.random()*30),m=Math.min(5,Math.floor(w/5));
            return(
              <div key={c.id} className="box" style={{display:"flex",alignItems:"center",gap:12}}>
                <span style={{fontSize:26}}>{c.emoji}</span>
                <div style={{flex:1}}>
                  <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:c.color}}>{c.name}</div>
                  <div style={{display:"flex",gap:2,margin:"3px 0"}}>{[1,2,3,4,5].map(i=><span key={i} style={{fontSize:10,opacity:i<=m?1:0.2}}>⭐</span>)}</div>
                  <div style={{height:3,background:"var(--s2)",borderRadius:2,marginBottom:2}}>
                    <div style={{width:`${(m/5)*100}%`,height:"100%",background:c.color,borderRadius:2}}/>
                  </div>
                  <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{w} wins · Mastery {m}/5 · cosmetic only</div>
                </div>
                <span style={{padding:"3px 8px",background:c.color+"18",color:c.color,borderRadius:4,fontSize:9,fontFamily:"'Space Mono',monospace",fontWeight:700}}>
                  {["NOVICE","INITIATE","ADEPT","EXPERT","MASTER","LEGEND"][m]}
                </span>
              </div>
            );
          })}
        {/* LemQuest future integration */}
        {sub==="mastery"&&(
          <div style={{marginTop:14,padding:"12px 14px",background:"rgba(168,100,255,0.07)",
            border:"1px solid rgba(168,100,255,0.25)",borderRadius:10}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:"#c084fc",marginBottom:6}}>
              🔮 FUTURE LEMQUEST INTEGRATION
            </div>
            <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.7}}>
              LemQuest NFT holders could use owned characters as playable card skins, arena badges, profile cosmetics, or special tournament access. Full LemQuest sets could unlock exclusive cosmetics or reward events, creating more utility for LemonChain NFTs.
            </div>
            <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              Planned for mainnet launch · Cosmetic only · No combat stat advantages
            </div>
          </div>
        )}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// STAKING SCREEN
// ═══════════════════════════════════════════════════════════
function StakingScreen({ balance, setBalance }) {
  var [locked,setLocked]=useState(2.50);
  var [sIn,setSIn]=useState(0.50);
  var [uIn,setUIn]=useState(0.25);
  var [mode,setMode]=useState("lock");
  var poolLEMX=18.50;
  var poolUSD=(poolLEMX*LEMX_PRICE).toFixed(2);
  var dist=[
    ["🥇 1st Place","30%","5.55"],
    ["🥈 2nd Place","20%","3.70"],
    ["🥉 3rd Place","15%","2.78"],
    ["4th Place",   "10%","1.85"],
    ["5th Place",   "8%", "1.48"],
    ["6th Place",   "6%", "1.11"],
    ["7th Place",   "4%", "0.74"],
    ["8th Place",   "3%", "0.56"],
    ["9th Place",   "2%", "0.37"],
    ["10th Place",  "2%", "0.37"],
  ];

  var getSupportTier = function(amt) {
    if(amt>=10) return {name:"Legend Locker",  emoji:"👑",color:"#e879f9",reward:"2 pack credits/day + exclusive arena theme"};
    if(amt>=5)  return {name:"Season Sponsor", emoji:"🌟",color:"var(--y)",reward:"2 pack credits/day + animated badge"};
    if(amt>=2.5)return {name:"Arena Backer",   emoji:"🔥",color:"#f87171",reward:"1 pack credit/day + profile glow"};
    if(amt>=0.5)return {name:"Vault Member",   emoji:"🔐",color:"var(--g)",reward:"1 pack credit/day"};
    return null;
  };
  var tier = getSupportTier(locked);

  var TOP_LOCKERS = [
    {rank:1,name:"CitrusKing",   amt:"10.00",tier:"Legend Locker",  emoji:"👑"},
    {rank:2,name:"ZestGod",      amt:"5.00", tier:"Season Sponsor",  emoji:"🌟"},
    {rank:3,name:"YOU",          amt:"2.50", tier:"Arena Backer",    emoji:"🔥",isPlayer:true},
    {rank:4,name:"PeelMaster",   amt:"1.20", tier:"Arena Backer",    emoji:"🔥"},
    {rank:5,name:"SourPhantom",  amt:"0.60", tier:"Vault Member",    emoji:"🔐"},
  ];

  return (
    <div className="page">
      {/* Header */}
      <div style={{marginBottom:14}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,color:"var(--y)"}}>LEMX VAULT</div>
        <p style={{fontSize:12,color:"var(--t1)",marginTop:2,marginBottom:8}}>
          Commit LEMX → Earn daily pack credits → Unlock cosmetic cards.
No passive yield • No gameplay advantage
        </p>
        <div style={{display:"inline-flex",gap:8,alignItems:"center",padding:"3px 10px",
          background:"rgba(255,77,26,0.1)",border:"1px solid rgba(255,77,26,0.2)",borderRadius:20}}>
          <span style={{fontSize:9,color:"var(--r)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>
            PROTOTYPE DEMO
          </span>
          <span style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
            1 LEMX = $16.50 early-access price
          </span>
        </div>
      </div>

      {/* Core value prop */}
      <div style={{padding:"10px 12px",background:"rgba(168,255,62,0.06)",
        border:"1px solid rgba(168,255,62,0.18)",borderRadius:8,marginBottom:10,
        fontSize:11,color:"var(--t2)",lineHeight:1.7}}>
        Commit LEMX → Earn daily pack credits → Unlock cosmetic cards.<br/>
        <span style={{color:"var(--g)",fontSize:10}}>No passive yield • No gameplay advantage • Non-custodial • Withdraw anytime</span>
      </div>

      {/* Stats grid */}
      <div className="g2" style={{marginBottom:14}}>
        {[
          ["Locked",`${locked.toFixed(2)} LEMX`,`≈ $${(locked*LEMX_PRICE).toFixed(2)}`,"var(--y)"],
          ["Pack Credits","1 / day","earned from locking","var(--g)"],
          ["XP Boost","+5% XP","ranked only · not matchmaking","var(--t0)"],
          ["Season Pool",`${poolLEMX} LEMX`,`≈ $${poolUSD}`,"var(--r)"],
        ].map(function(row){return(
          <div key={row[0]} className="box">
            <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:3}}>{row[0]}</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:row[3],lineHeight:1.2}}>{row[1]}</div>
            <div style={{fontSize:9,color:"var(--t3)",marginTop:2}}>{row[2]}</div>
          </div>
        );})}
      </div>

      {/* Current tier */}
      {tier&&(
        <div className="box" style={{marginBottom:14,
          background:"linear-gradient(135deg,"+tier.color+"10,var(--s0))",
          borderColor:tier.color+"50"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:4}}>
            <span style={{fontSize:22}}>{tier.emoji}</span>
            <div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:tier.color}}>{tier.name}</div>
              <div style={{fontSize:10,color:"var(--t2)"}}>{tier.reward}</div>
            </div>
          </div>
          <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
            Cosmetic + progression only · Does not affect battle stats
          </div>
        </div>
      )}

      {/* Vault Tiers */}
      <div className="box" style={{marginBottom:14}}>
        <div className="lbl">VAULT TIERS</div>
        {[
          ["🔐 Vault Member",    "0.50 LEMX","1 pack credit/day","var(--g)"],
          ["🔥 Arena Backer",    "2.50 LEMX","1 credit/day + profile glow","#f87171"],
          ["🌟 Season Sponsor",  "5.00 LEMX","2 credits/day + animated badge","var(--y)"],
          ["👑 Legend Locker",   "10.00 LEMX","2 credits/day + exclusive theme","#e879f9"],
        ].map(function(row){return(
          <div key={row[0]} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",
            padding:"7px 0",borderBottom:"1px solid var(--s2)"}}>
            <div>
              <div style={{fontSize:12,fontWeight:700,color:row[3]}}>{row[0]}</div>
              <div style={{fontSize:10,color:"var(--t2)",marginTop:1}}>{row[2]}</div>
            </div>
            <span style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace",flexShrink:0,marginLeft:8}}>{row[1]}</span>
          </div>
        );})}
        <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
          All perks are cosmetic or progression-based only.
        </div>
      </div>

      {/* Lock / Unlock */}
      <div className="box" style={{marginBottom:14}}>
        <div style={{display:"flex",gap:6,marginBottom:14}}>
          <button onClick={function(){setMode("lock");}} style={{flex:1,padding:"9px",borderRadius:8,border:"none",
            cursor:"pointer",background:mode==="lock"?"var(--y)":"var(--s1)",
            color:mode==="lock"?"#000":"var(--t2)",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,minHeight:44}}>
            Lock
          </button>
          <button onClick={function(){setMode("unlock");}} style={{flex:1,padding:"9px",borderRadius:8,border:"none",
            cursor:"pointer",background:mode==="unlock"?"var(--y)":"var(--s1)",
            color:mode==="unlock"?"#000":"var(--t2)",fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:13,minHeight:44}}>
            Unlock
          </button>
        </div>
        {mode==="lock"?(
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:12,color:"var(--t1)"}}>Amount (LEMX)</span>
              <span style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
                Balance: {typeof balance==="number"?balance.toFixed(2):balance} LEMX
              </span>
            </div>
            <div style={{display:"flex",gap:7,marginBottom:10}}>
              <input className="inp" type="number" step="0.01" value={sIn} onChange={function(e){setSIn(parseFloat(e.target.value)||0);}}/>
              <button className="btn bg-btn" style={{padding:"10px 12px",fontSize:11,flexShrink:0}}
                onClick={function(){setSIn(parseFloat(parseFloat(balance).toFixed(2)));}}>MAX</button>
            </div>
            {sIn>0&&getSupportTier(locked+sIn)&&(
              <div style={{fontSize:10,color:getSupportTier(locked+sIn).color,marginBottom:10,padding:"6px 9px",
                background:getSupportTier(locked+sIn).color+"12",borderRadius:6}}>
                {getSupportTier(locked+sIn).emoji} You will reach <strong>{getSupportTier(locked+sIn).name}</strong> at {(locked+sIn).toFixed(2)} LEMX
              </div>
            )}
            <button className="btn by bfw" disabled={sIn>balance||sIn<=0}
              onClick={function(){setBalance(function(b){return parseFloat((b-sIn).toFixed(4));});setLocked(function(s){return parseFloat((s+sIn).toFixed(4));});}}>
              Commit {parseFloat(sIn).toFixed(2)} LEMX
            </button>
          </div>
        ):(
          <div>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
              <span style={{fontSize:12,color:"var(--t1)"}}>Amount (LEMX)</span>
              <span style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
                Locked: {locked.toFixed(2)}
              </span>
            </div>
            <div style={{display:"flex",gap:7,marginBottom:10}}>
              <input className="inp" type="number" step="0.01" value={uIn} onChange={function(e){setUIn(parseFloat(e.target.value)||0);}}/>
              <button className="btn bg-btn" style={{padding:"10px 12px",fontSize:11,flexShrink:0}}
                onClick={function(){setUIn(locked);}}>MAX</button>
            </div>
            <div style={{fontSize:11,color:"var(--r)",marginBottom:12,padding:"7px 9px",
              background:"rgba(255,77,26,0.07)",borderRadius:6}}>
              ⚠️ 7-day cooldown on unlock
            </div>
            <button className="btn br bfw" disabled={uIn>locked||uIn<=0}
              onClick={function(){setLocked(function(s){return parseFloat((s-uIn).toFixed(4));});setBalance(function(b){return parseFloat((b+uIn).toFixed(4));});}}>
              Withdraw {uIn.toFixed(2)} LEMX
            </button>
          </div>
        )}
      </div>

      {/* Top Lockers */}
      <div className="box" style={{marginBottom:14}}>
        <div className="lbl">TOP VAULT LOCKERS</div>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:10}}>
          Early supporter rankings
        </div>
        {TOP_LOCKERS.map(function(s){return(
          <div key={s.rank} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",
            borderBottom:"1px solid var(--s2)",
            background:s.isPlayer?"rgba(245,230,66,0.04)":"transparent"}}>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:"var(--t3)",width:22,flexShrink:0}}>#{s.rank}</span>
            <span style={{fontSize:15,flexShrink:0}}>{s.emoji}</span>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontSize:12,fontWeight:700,display:"flex",alignItems:"center",gap:4}}>
                <span style={{color:s.isPlayer?"var(--y)":"var(--t0)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.name}</span>
                {s.isPlayer&&<span style={{fontSize:7,padding:"1px 4px",background:"rgba(245,230,66,0.15)",color:"var(--y)",borderRadius:3,flexShrink:0,fontFamily:"'Space Mono',monospace"}}>YOU</span>}
              </div>
              <div style={{fontSize:9,color:"var(--t3)"}}>{s.tier}</div>
            </div>
            <span style={{fontSize:10,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700,flexShrink:0}}>{s.amt} LEMX</span>
          </div>
        );})}
      </div>

      {/* Season Pool */}
      <div className="box" style={{background:"linear-gradient(135deg,rgba(245,230,66,0.06),var(--s0))",borderColor:"var(--yd)",marginBottom:14}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:"var(--y)",marginBottom:3}}>💰 SEASON POOL</div>
        <div style={{fontSize:11,color:"var(--t1)",marginBottom:6,lineHeight:1.5}}>
          Compete for a shared reward pool · Top players earn LEMX every season
        </div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:"var(--y)",marginBottom:2}}>{poolLEMX} LEMX</div>
        <div style={{fontSize:11,color:"var(--t2)",marginBottom:8}}>≈ ${poolUSD} · Only paid Arena Matches count toward rankings.</div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:7}}>
          <span style={{color:"var(--t3)"}}>Season 3 ends</span>
          <span style={{color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>14d 6h 22m</span>
        </div>
        <div style={{height:6,background:"var(--s2)",borderRadius:3,marginBottom:14}}>
          <div style={{width:"52%",height:"100%",background:"linear-gradient(90deg,var(--y),var(--g))",borderRadius:3}}/>
        </div>
        {dist.map(function(row){return(
          <div key={row[0]} style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
            <span style={{fontSize:11,color:"var(--t1)"}}>{row[0]}</span>
            <div style={{display:"flex",gap:9}}>
              <span style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{row[1]}</span>
              <span style={{fontSize:10,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>{row[2]} LEMX</span>
            </div>
          </div>
        );})}
        <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center",lineHeight:1.6}}>
          Testnet • Pre-mainnet testnet yet
        </div>
      </div>

      {/* LemonQuest future */}
      <div style={{padding:"10px 12px",background:"rgba(168,100,255,0.06)",border:"1px solid rgba(168,100,255,0.2)",
        borderRadius:8,marginBottom:14,fontSize:10,color:"var(--t2)",lineHeight:1.6}}>
        🔮 <strong style={{color:"#c084fc"}}>Future LemQuest Integration:</strong> Support tiers will unlock NFT-based profile frames, arena skins, collector badges, and cosmetic identity features. Planned for mainnet launch.
      </div>

      <div style={{padding:"6px 10px",background:"rgba(168,255,62,0.04)",border:"1px solid rgba(168,255,62,0.1)",
        borderRadius:6,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
        Testnet • Pre-mainnet testnet yet
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════
// ARENA RANKINGS SCREEN (LeaderboardScreen)
// ═══════════════════════════════════════════════════════════
function LeaderboardScreen() {
  var RANK_MOVES = ["+2","+1","+1","-1","+2",null,"-1",null];
  return (
    <div className="page">
      <div style={{marginBottom:14}}>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,color:"var(--y)"}}>ARENA RANKINGS</div>
        <p style={{fontSize:12,color:"var(--t1)",marginTop:2}}>Season 3 · Early-Access Pool: 18.50 LEMX ≈ $305.25</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6,marginTop:8}}>
          {[["💰 Top 10","Earn LEMX every season"],["🔥 840 LEMX","Burned this season"],["👤 Your Rank","#6 · Play to climb"]].map(function(row){return(
            <div key={row[0]} style={{padding:"6px 8px",background:"rgba(245,230,66,0.05)",
              border:"1px solid rgba(245,230,66,0.1)",borderRadius:6,textAlign:"center"}}>
              <div style={{fontSize:11,fontWeight:700,color:"var(--y)"}}>{row[0]}</div>
              <div style={{fontSize:8,color:"var(--t3)"}}>{row[1]}</div>
            </div>
          );})}
        </div>
        <div style={{marginTop:6,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
          textAlign:"center",padding:"4px 0"}}>
          Ranked matches only · Free Play does not affect leaderboard position
        </div>
        {/* Live Arena Feed */}
        <div style={{marginTop:12}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
            <div className="lbl" style={{marginBottom:0,color:"var(--r)"}}>🔴 LIVE ARENA FEED</div>
            <span style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>testnet preview</span>
          </div>
          {ARENA_FEED.map(function(item,i){return(
            <div key={i} style={{padding:"6px 10px",marginBottom:4,
              background:"var(--bg)",borderRadius:6,
              borderLeft:"2px solid "+item.color}}>
              <div style={{fontSize:10,color:"var(--t1)"}}>{item.text}</div>
              <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginTop:1}}>{item.time}</div>
            </div>
          );})}
        </div>
      </div>

      {/* Season pool card */}
      <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(245,230,66,0.06),var(--s0))",borderColor:"var(--yd)"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:8,textAlign:"center",marginBottom:12}}>
          {[["🌊 Season Pool","18.50 LEMX","≈ $305.25"],["⏰ Season Ends","14d 6h","remaining"],["🏆 Top 10","share pool","by XP rank"]].map(function(row){return(
            <div key={row[0]}>
              <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>{row[0]}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:13,color:"var(--y)"}}>{row[1]}</div>
              <div style={{fontSize:8,color:"var(--t3)"}}>{row[2]}</div>
            </div>
          );})}
        </div>
        {/* Top 10 reward breakdown */}
        <div className="lbl">TOP 10 REWARD BREAKDOWN</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
          {[["1st","30%","5.55"],["2nd","20%","3.70"],["3rd","15%","2.78"],["4th","10%","1.85"],
            ["5th","8%","1.48"],["6th","6%","1.11"],["7th","4%","0.74"],["8th","3%","0.56"],
            ["9th","2%","0.37"],["10th","2%","0.37"]
          ].map(function(row){return(
            <div key={row[0]} style={{display:"flex",justifyContent:"space-between",padding:"4px 6px",
              background:"var(--bg)",borderRadius:4}}>
              <span style={{fontSize:10,color:"var(--t1)",fontWeight:700}}>{row[0]}</span>
              <span style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{row[1]}</span>
              <span style={{fontSize:10,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>{row[2]}</span>
            </div>
          );})}
        </div>
        <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
          Only paid Arena Matches count toward rankings · Free Play does not affect leaderboard position
        </div>
      </div>

      {/* Podium */}
      <div className="g3" style={{marginBottom:16}}>
        {[LB[1],LB[0],LB[2]].map(function(p,i){
          var cols=["#94a3b8","#facc15","#cd7c32"];
          return(
            <div key={p.rank} className="box" style={{textAlign:"center",borderColor:cols[i]+"70",
              boxShadow:i===1?"0 0 16px "+cols[i]+"22":"none",
              background:p.isPlayer?"rgba(245,230,66,0.06)":"var(--s0)"}}>
              <div style={{fontSize:20,marginBottom:3}}>{p.badge||"#"+p.rank}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(10px,3vw,13px)",color:cols[i],marginBottom:2}}>{p.name}</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:cols[i]}}>{p.xp.toLocaleString()}</div>
              <div style={{fontSize:7,color:"var(--t3)",marginBottom:2}}>XP</div>
              <div style={{fontSize:9,color:"var(--g)",fontFamily:"'Space Mono',monospace"}}>{p.wins}W/{p.losses}L</div>
            </div>
          );
        })}
      </div>

      {/* Full table */}
      <div className="box" style={{padding:0,overflow:"hidden",marginBottom:14}}>
        <div style={{display:"grid",gridTemplateColumns:"28px 1fr 36px 46px 38px",
          padding:"7px 13px",borderBottom:"1px solid var(--s1)",
          fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace",letterSpacing:"0.08em"}}>
          <span>#</span><span>PLAYER</span><span style={{textAlign:"center"}}>NFT</span>
          <span style={{textAlign:"right"}}>XP</span><span style={{textAlign:"right"}}>Δ</span>
        </div>
        {LB.map(function(p,i){
          var mv=RANK_MOVES[i];
          var mvUp=mv&&mv[0]==="+";
          var mvDown=mv&&mv[0]==="-";
          var lqNft=LQ_PLAYER_FEATURED[p.name]||null;
          var cardEmoji=CARDS[p.card]?CARDS[p.card].emoji:"🃏";
          var cardName=CARDS[p.card]?CARDS[p.card].name:"";
          var lqColor=lqNft?(lqNft.rarity==="Legendary"?"var(--y)":lqNft.rarity==="Ultra Rare"?"#e879f9":"var(--t3)"):"var(--t3)";
          var rankColor=p.rank<=3?["var(--y)","#94a3b8","#cd7c32"][p.rank-1]:"var(--t3)";
          return(
          <div key={p.rank} style={{display:"grid",gridTemplateColumns:"28px 1fr 36px 46px 38px",
            padding:"10px 13px",borderBottom:"1px solid var(--s2)",
            background:p.isPlayer?"rgba(245,230,66,0.08)":"transparent",
            borderLeft:p.isPlayer?"4px solid var(--y)":"3px solid transparent",alignItems:"center"}}>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:rankColor}}>{p.rank}</span>
            <div style={{display:"flex",alignItems:"center",gap:7,minWidth:0}}>
              <span style={{fontSize:14,flexShrink:0}}>{cardEmoji}</span>
              <div style={{minWidth:0}}>
                <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"nowrap"}}>
                 {/* king + name row */}
                  {p.isKing&&<span style={{marginRight:2,fontSize:11}}>👑</span>}
                  <span style={{fontWeight:700,fontSize:12,
                    color:p.isKing?"#fbbf24":p.isPlayer?"var(--y)":"var(--t0)",
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",maxWidth:60}}>{p.name}</span>
                  {p.isPlayer&&<span style={{fontSize:7,padding:"1px 4px",background:"rgba(245,230,66,0.15)",
                    color:"var(--y)",borderRadius:3,flexShrink:0,fontFamily:"'Space Mono',monospace"}}>YOU</span>}
                {!p.isPlayer&&mvUp&&<span style={{fontSize:9,flexShrink:0}}>🔥</span>}
                </div>
                <div style={{fontSize:8,color:"var(--t3)"}}>{cardName}</div>
              </div>
            </div>
            <div style={{textAlign:"center"}}>
              {lqNft
                ? <div style={{cursor:"default"}}>
                    <div style={{fontSize:14}}>{lqNft.emoji}</div>
                    <div style={{fontSize:7,color:lqColor,fontFamily:"'Space Mono',monospace",lineHeight:1.2}}>LQ</div>
                  </div>
                : <span style={{fontSize:9,color:"var(--t3)"}}>—</span>}
            </div>
            <div style={{textAlign:"right",fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:"var(--y)"}}>{p.xp.toLocaleString()}</div>
            <div style={{textAlign:"right",fontSize:10,fontWeight:700,fontFamily:"'Space Mono',monospace",
              color:mvUp?"var(--g)":mvDown?"var(--r)":"var(--t3)"}}>
              {mvUp?"↑ "+mv:mvDown?"↓ "+mv:"—"}
            </div>
          </div>
          );})}
      </div>
      <div style={{padding:"6px 10px",background:"rgba(233,121,249,0.05)",border:"1px solid rgba(233,121,249,0.15)",
        borderRadius:6,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:8,lineHeight:1.5}}>
        🍋 <strong style={{color:"#e879f9"}}>LQ</strong> = Featured LemonQuest NFT · cosmetic identity only · early preview
      </div>
      <div style={{padding:"8px 12px",background:"rgba(255,77,26,0.05)",border:"1px solid rgba(255,77,26,0.12)",
        borderRadius:8,fontSize:9,color:"var(--t3)",textAlign:"center",fontFamily:"'Space Mono',monospace",lineHeight:1.6}}>
        Early-access rankings · Season 3 · Testnet burns · 1 LEMX = $16.50 early-access price pinned
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════
// PROFILE SCREEN  (with progression)
// ═══════════════════════════════════════════════════════════
var LEVEL_TITLES = [
  "","Fresh Squeeze","Fresh Squeeze","Citrus Rookie","Citrus Rookie","Arena Challenger",
  "Arena Challenger","Arena Challenger","Arena Challenger","Arena Challenger","Zest Warrior"
];
function getLevelTitle(lvl) { return LEVEL_TITLES[Math.min(lvl,10)] || "Lemon Legend"; }

function ProfileScreen({ balance }) {
  var wins=34,losses=18,practiceMatched=12,xp=4200;
  var level=Math.floor(xp/600)+1;
  var xpInLevel=xp%600;
  var xpToNext=600-xpInLevel;
  var wr=Math.round(wins/(wins+losses)*100);
  var shards=65;
  var seasonPts=420;
  var totalBurned=1.40;
  var favoriteCard="CITRUS_SNIPER";
  var fc=CARDS[favoriteCard];

  var LEVEL_TITLES=["","Fresh Squeeze","Fresh Squeeze","Citrus Rookie","Citrus Rookie",
    "Arena Challenger","Arena Challenger","Arena Challenger","Arena Challenger","Arena Challenger","Zest Warrior"];
  function getLvlTitle(l){return LEVEL_TITLES[Math.min(l,10)]||"Lemon Legend";}

  return (
    <div className="page">
      <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,color:"var(--y)",marginBottom:6}}>PROFILE</div>
      <div style={{marginBottom:8,padding:"6px 12px",background:"rgba(245,230,66,0.05)",
        border:"1px solid rgba(245,230,66,0.1)",borderRadius:6,fontSize:9,
        color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
        Demo stats shown for submission preview · Connect wallet to see real rank
      </div>
      {/* Identity tag */}
      <div style={{marginBottom:10,padding:"8px 12px",
        background:"rgba(245,230,66,0.06)",border:"1px solid rgba(245,230,66,0.15)",
        borderRadius:8,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <div>
          <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>YOUR IDENTITY</div>
          <div style={{fontSize:13,fontWeight:700,color:"var(--y)"}}>
            {IDENTITY_TAGS["LEMON_DUELIST"]?IDENTITY_TAGS["LEMON_DUELIST"].tag:"⚔️ Duelist"}
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>FAVOURITE CARD</div>
          <div style={{fontSize:12,color:"var(--t1)"}}>
            {CARDS["LEMON_DUELIST"]?CARDS["LEMON_DUELIST"].emoji:""} {CARDS["LEMON_DUELIST"]?CARDS["LEMON_DUELIST"].name:"Lemon Duelist"}
          </div>
        </div>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:14}}>
        <span style={{fontSize:11,padding:"4px 10px",background:"rgba(255,77,26,0.1)",
          border:"1px solid rgba(255,77,26,0.25)",borderRadius:20,color:"var(--r)",fontWeight:700}}>
          🔥 On a 3-win streak
        </span>
        <span style={{fontSize:11,padding:"4px 10px",background:"rgba(245,230,66,0.08)",
          border:"1px solid rgba(245,230,66,0.2)",borderRadius:20,color:"var(--y)",fontWeight:700}}>
          🎯 1 win from Top 5 rewards
        </span>
        <span style={{fontSize:11,padding:"4px 10px",background:"rgba(168,255,62,0.07)",
          border:"1px solid rgba(168,255,62,0.2)",borderRadius:20,color:"var(--g)",fontWeight:700}}>
          🏆 Top 10 earns LEMX this season
        </span>
      </div>

      {/* Player card */}
      <div className="box" style={{textAlign:"center",marginBottom:14,
        background:"linear-gradient(135deg,rgba(245,230,66,0.08),var(--s0))",borderColor:"var(--yd)"}}>
        <div style={{width:60,height:60,borderRadius:"50%",margin:"0 auto 10px",
          background:"linear-gradient(135deg,var(--y),var(--r))",
          display:"flex",alignItems:"center",justifyContent:"center",
          fontSize:26,boxShadow:"0 0 20px rgba(245,230,66,0.3)"}}>👤</div>
        <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"var(--y)"}}>LemonPlayer</div>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:4}}>Season 3 · Early-Access</div>
        <div style={{display:"inline-block",padding:"4px 12px",background:"rgba(245,230,66,0.1)",
          border:"1px solid rgba(245,230,66,0.3)",borderRadius:20,
          fontSize:11,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700,marginBottom:14}}>
          ⭐ Level {level} — {getLvlTitle(level)}
        </div>
        <div style={{marginBottom:6}}>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:9,marginBottom:4}}>
            <span style={{color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>XP: {xp.toLocaleString()} / {level*600}</span>
            <span style={{color:"var(--y)",fontFamily:"'Space Mono',monospace"}}>{xpToNext} to next level</span>
          </div>
          <div style={{height:8,background:"var(--s2)",borderRadius:4,overflow:"hidden"}}>
            <div style={{width:((xpInLevel/600)*100)+"%",height:"100%",
              background:"linear-gradient(90deg,var(--y),var(--g))",borderRadius:4,transition:"width 0.5s"}}/>
          </div>
        </div>
        <div style={{fontSize:10,color:"var(--t2)"}}>Next unlock: <span style={{color:"var(--g)"}}>{getLvlTitle(level+1)}</span> at Level {level+1}</div>
      </div>

      {/* Daily fight streak card */}
      <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(255,77,26,0.08),var(--s0))",
        border:"1px solid rgba(255,77,26,0.25)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div className="lbl" style={{marginBottom:0,color:"var(--r)"}}>DAILY FIGHT STREAK</div>
          <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:"var(--r)"}}>3 🔥</span>
        </div>
        <div style={{height:5,background:"var(--s2)",borderRadius:3,marginBottom:6}}>
          <div style={{width:"42%",height:"100%",background:"linear-gradient(90deg,var(--r),var(--y))",borderRadius:3}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:10}}>
          <span style={{color:"var(--t2)"}}>Longest: <strong style={{color:"var(--y)"}}>7 days</strong></span>
          <span style={{color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>→ Day 5: Pack Fragment</span>
        </div>
      </div>

      {/* Next rank goal */}
      <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(245,230,66,0.06),var(--s0))"}}>
        <div className="lbl">NEXT RANK GOAL</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
          <span style={{fontSize:13,color:"var(--t1)"}}>Current: <strong style={{color:"var(--y)"}}>Rank #6</strong></span>
          <span style={{fontSize:13,color:"var(--t1)"}}>Target: <strong style={{color:"var(--g)"}}>Rank #5</strong></span>
        </div>
        <div style={{height:6,background:"var(--s2)",borderRadius:3,marginBottom:4}}>
          <div style={{width:"60%",height:"100%",background:"linear-gradient(90deg,var(--y),var(--g))",borderRadius:3}}/>
        </div>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>1 ranked win needed · Top 5 earns from season pool</div>
      </div>

      {/* Daily challenge */}
      <div className="box" style={{marginBottom:14,borderColor:"rgba(168,255,62,0.3)",
        background:"linear-gradient(135deg,rgba(168,255,62,0.05),var(--s0))"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:9,color:"var(--g)",fontFamily:"'Space Mono',monospace",marginBottom:4,letterSpacing:"0.1em"}}>
              DAILY CHALLENGE
            </div>
            <div style={{fontSize:13,color:"var(--t0)",fontWeight:700,marginBottom:2}}>Win 2 ranked matches</div>
            <div style={{fontSize:10,color:"var(--t2)"}}>Reward: +1 pack credit</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,color:"var(--g)",lineHeight:1}}>1/2</div>
            <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>progress</div>
          </div>
        </div>
        <div style={{marginTop:10,height:4,background:"var(--s2)",borderRadius:2}}>
          <div style={{width:"50%",height:"100%",background:"var(--g)",borderRadius:2}}/>
        </div>
      </div>

      {/* Ranked vs practice */}
      <div className="g3" style={{marginBottom:8}}>
        {[["⚔️ Ranked Wins",wins,"var(--g)"],["💀 Ranked Loss",losses,"var(--r)"],["Win Rate",wr+"%","var(--y)"]].map(function(row){return(
          <div key={row[0]} className="box" style={{textAlign:"center"}}>
            <div style={{fontSize:9,color:"var(--t3)",marginBottom:3}}>{row[0]}</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:row[2]}}>{row[1]}</div>
          </div>
        );})}
      </div>

      {/* Match records */}
      <div className="box" style={{marginBottom:14,padding:"10px 14px"}}>
        <div className="lbl">MATCH RECORDS</div>
        <div style={{display:"flex",gap:0}}>
          {[["⚔️ Ranked XP","4,200 XP","var(--y)"],["🎮 Practice",practiceMatched+" played","var(--g)"],["🌊 Season Rank","#6 Top 10","var(--t1)"]].map(function(row){return(
            <div key={row[0]} style={{flex:1,textAlign:"center",padding:"6px 4px",borderRight:"1px solid var(--s2)"}}>
              <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginBottom:2}}>{row[0]}</div>
              <div style={{fontSize:11,fontWeight:700,color:row[2]}}>{row[1]}</div>
            </div>
          );})}
        </div>
        <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
          Only ranked matches affect XP, season points, and leaderboard rank.
        </div>
      </div>

      {/* Season stats */}
      <div className="box" style={{marginBottom:14}}>
        <div className="lbl">SEASON STATS</div>
        {[
          ["🌊 Season Points",    seasonPts+" pts",             "var(--y)"],
          ["🔥 Personal Burned",  totalBurned+" LEMX",          "var(--r)"],
          ["🔥 Platform Burned",  "840 LEMX total",             "var(--r)"],
          ["⭐ Favourite Card",   fc?fc.emoji+" "+fc.name:"—",  "var(--t0)"],
          ["💎 Card Shards",      shards+" shards",             "var(--g)"],
          ["💰 Balance",          (typeof balance==="number"?parseFloat(balance).toFixed(2):balance)+" LEMX","var(--y)"],
        ].map(function(row){return(
          <div key={row[0]} style={{display:"flex",justifyContent:"space-between",alignItems:"center",
            padding:"7px 0",borderBottom:"1px solid var(--s2)"}}>
            <span style={{fontSize:11,color:"var(--t1)"}}>{row[0]}</span>
            <span style={{fontSize:11,color:row[2],fontFamily:"'Space Mono',monospace",fontWeight:700}}>{row[1]}</span>
          </div>
        );})}
      </div>

      {/* LemQuest NFT */}
      <LQFeaturedMini/>

      {/* Badges */}
      <div className="box" style={{marginBottom:14}}>
        <div className="lbl">BADGES</div>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {[
            ["🏆 First Win",      "Earned",   null,    "var(--y)"],
            ["🔥 Burn Streak",    "8/10",     80,      "var(--r)"],
            ["⚡ Win Streak",     "2/3",      67,      "var(--r)"],
            ["🃏 Pack Opener",    "Earned",   null,    "var(--g)"],
            ["⭐ Season 2",       "Earned",   null,    "var(--t1)"],
          ].map(function(row){return(
            <div key={row[0]} style={{padding:"7px 9px",background:"var(--s1)",
              border:"1px solid var(--s2)",borderRadius:8,marginBottom:0}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:row[2]?3:0}}>
                <span style={{fontSize:11,color:"var(--t0)",fontWeight:700}}>{row[0]}</span>
                <span style={{fontSize:10,color:row[3],fontFamily:"'Space Mono',monospace",fontWeight:700}}>{row[1]}</span>
              </div>
              {row[2]&&(
                <div style={{height:3,background:"var(--s2)",borderRadius:2}}>
                  <div style={{width:row[2]+"%",height:"100%",background:row[3],borderRadius:2}}/>
                </div>
              )}
            </div>
          );})}
        </div>
      </div>

      {/* Recent matches */}
      <div className="box">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <div className="lbl" style={{marginBottom:0}}>RECENT RANKED MATCHES</div>
          <div style={{display:"flex",gap:4,alignItems:"center"}}>
            <span style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>streak</span>
            <span style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:"var(--r)"}}>🔥3</span>
          </div>
        </div>
        {[
          {opp:"CitrusKing",r:"WIN", t:"$5",  lemx:"0.30",xp:"+120"},
          {opp:"ZestGod",   r:"LOSS",t:"$1",  lemx:"0.06",xp:"+30"},
          {opp:"AcidRain99",r:"WIN", t:"$5",  lemx:"0.30",xp:"+120"},
          {opp:"BerserkerX",r:"WIN", t:"$10", lemx:"0.61",xp:"+250"},
        ].map(function(b,i){return(
          <div key={i} style={{padding:"8px 0",borderBottom:"1px solid var(--s2)"}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:2}}>
              <div style={{display:"flex",alignItems:"center",gap:7}}>
                <span style={{padding:"3px 7px",borderRadius:3,fontSize:9,
                  background:b.r==="WIN"?"rgba(168,255,62,0.1)":"rgba(255,77,26,0.1)",
                  color:b.r==="WIN"?"var(--g)":"var(--r)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>{b.r}</span>
                <span style={{fontSize:12,fontWeight:700}}>vs {b.opp}</span>
              </div>
              <span style={{fontSize:10,color:"var(--g)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>{b.xp} XP</span>
            </div>
            <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              {b.t} Tier · {b.lemx} LEMX entry
            </div>
          </div>
        );})}
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════
// LEMONQUEST COMPONENTS
// ═══════════════════════════════════════════════════════════

// Mock LemonQuest NFT data for early preview
var LQ_DEMO_NFTS = [
  { name:"Sour Kurosawa",  rarity:"Legendary",   emoji:"🍋", set:"#001", color:"#facc15" },
  { name:"Lemmy Mays",     rarity:"Uncommon",     emoji:"🎭", set:"#001", color:"#60a5fa" },
  { name:"Daigoro Lem",    rarity:"Legendary",    emoji:"⚔️", set:"#002", color:"#facc15" },
  { name:"Chosen Lemon",   rarity:"Ultra Rare",   emoji:"👑", set:"#003", color:"#e879f9" },
];

var LQ_RARITY_COLORS = {
  "Legendary":"#facc15","Ultra Rare":"#e879f9","Rare":"#f87171",
  "Uncommon":"#60a5fa","Common":"#94a3b8"
};

// LemonQuest Wallet Preview Panel
function LQWalletPanel({compact}) {
  if(compact===undefined)compact=false;
  var [featured,setFeatured]=useState(0);
  var nft=LQ_DEMO_NFTS[featured];
  var rc=LQ_RARITY_COLORS[nft.rarity]||"#94a3b8";
  var sp = LQ_SET_PROGRESS;
  return (
    <div className="box" style={{background:"linear-gradient(135deg,rgba(168,100,255,0.08),var(--s0))",
      border:"1px solid rgba(168,100,255,0.25)",marginBottom:compact?0:14}}>
      {!compact&&(
        <div style={{marginBottom:10,padding:"8px 10px",
          background:"rgba(168,100,255,0.07)",border:"1px solid rgba(168,100,255,0.18)",
          borderRadius:8}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:5}}>
            <div style={{fontSize:10,color:"#c084fc",fontWeight:700}}>📦 {sp.set} Progress</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:16,color:"#c084fc"}}>{sp.owned}/{sp.total}</div>
          </div>
          <div style={{height:5,background:"var(--s2)",borderRadius:3,marginBottom:4}}>
            <div style={{width:Math.round(sp.owned/sp.total*100)+"%",height:"100%",
              background:"linear-gradient(90deg,#c084fc,#a855f7)",borderRadius:3}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
            <span>Missing: {sp.total-sp.owned} NFTs</span>
            <span>Completion unlocks cosmetic rewards</span>
          </div>
        </div>
      )}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
        <div>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:compact?16:18,color:"#c084fc",letterSpacing:"0.04em"}}>
            🔮 LEMONQUEST WALLET PREVIEW
          </div>
          <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",marginTop:1}}>
            Early preview · future wallet verification required
          </div>
        </div>
      </div>

      {/* Featured NFT */}
      <div style={{display:"flex",alignItems:"center",gap:12,padding:"10px 12px",
        background:`linear-gradient(135deg,${rc}12,var(--bg))`,
        border:`1px solid ${rc}40`,borderRadius:10,marginBottom:10}}>
        <span style={{fontSize:32,filter:`drop-shadow(0 0 8px ${rc})`}}>{nft.emoji}</span>
        <div style={{flex:1}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:rc,lineHeight:1}}>{nft.name}</div>
          <div style={{display:"flex",gap:6,marginTop:2,flexWrap:"wrap"}}>
            <span style={{fontSize:9,padding:"1px 6px",background:rc+"20",color:rc,borderRadius:3,fontFamily:"'Space Mono',monospace"}}>{nft.rarity}</span>
            <span style={{fontSize:9,padding:"1px 6px",background:"rgba(168,100,255,0.1)",color:"#c084fc",borderRadius:3,fontFamily:"'Space Mono',monospace"}}>Set {nft.set}</span>
          </div>
        </div>
        <div style={{textAlign:"right"}}>
          <div style={{fontSize:9,color:"var(--t3)",marginBottom:3}}>Featured</div>
          <div style={{fontSize:9,color:rc,fontFamily:"'Space Mono',monospace",fontWeight:700}}>Arena Avatar</div>
        </div>
      </div>

      {/* NFT grid */}
      {!compact&&(
        <div>
          <div className="lbl">OWNED NFTs (DEMO)</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:10}}>
            {LQ_DEMO_NFTS.map((n,i)=>{
              var col=LQ_RARITY_COLORS[n.rarity]||"#94a3b8";
              return(
                <button key={i} onClick={()=>setFeatured(i)}
                  style={{background:featured===i?col+"12":"var(--bg)",
                    border:"1px solid "+(featured===i?col+"60":"var(--s2)"),
                    borderRadius:8,padding:"8px 10px",cursor:"pointer",textAlign:"left"}}>
                  <div style={{display:"flex",alignItems:"center",gap:6}}>
                    <span style={{fontSize:16}}>{n.emoji}</span>
                    <div>
                      <div style={{fontSize:10,fontWeight:700,color:col}}>{n.name}</div>
                      <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{n.rarity} · Set {n.set}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Set progress */}
          <div style={{padding:"10px 12px",background:"var(--bg)",borderRadius:8,marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontSize:11,color:"var(--t1)",fontWeight:700}}>Set #001 Progress</span>
              <span style={{fontSize:11,color:"#c084fc",fontFamily:"'Space Mono',monospace",fontWeight:700}}>18 / 25</span>
            </div>
            <div style={{height:6,background:"var(--s2)",borderRadius:3,marginBottom:4}}>
              <div style={{width:"72%",height:"100%",background:"linear-gradient(90deg,#c084fc,#e879f9)",borderRadius:3}}/>
            </div>
            <div style={{fontSize:9,color:"var(--t3)"}}>Missing: 7 NFTs · Reward Target: Mint Credits + Arena Badge</div>
          </div>

          <button style={{width:"100%",background:"rgba(168,100,255,0.1)",
            border:"1px solid rgba(168,100,255,0.3)",borderRadius:10,
            padding:"10px",cursor:"pointer",color:"#c084fc",
            fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:12}}>
            Use {nft.name} as Arena Avatar
          </button>
          <div style={{marginTop:6,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>
            Demo only · Future wallet verification required · No battle stat effects
          </div>
        </div>
      )}
    </div>
  );
}

// LemonQuest Featured NFT mini card (for profile)
function LQFeaturedMini() {
  var nft=LQ_DEMO_NFTS[0]; // Sour Kurosawa
  var rc=LQ_RARITY_COLORS[nft.rarity];
  return (
    <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(168,100,255,0.07),var(--s0))",
      borderColor:"rgba(168,100,255,0.25)"}}>
      <div className="lbl" style={{color:"#c084fc"}}>FEATURED LEMONQUEST NFT</div>
      <div style={{display:"flex",alignItems:"center",gap:12}}>
        <span style={{fontSize:30,filter:`drop-shadow(0 0 8px ${rc})`}}>{nft.emoji}</span>
        <div style={{flex:1}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:18,color:rc}}>{nft.name}</div>
          <div style={{display:"flex",gap:6,marginTop:2}}>
            <span style={{fontSize:9,padding:"1px 6px",background:rc+"20",color:rc,borderRadius:3,fontFamily:"'Space Mono',monospace"}}>{nft.rarity}</span>
            <span style={{fontSize:9,padding:"1px 6px",background:"rgba(168,100,255,0.1)",color:"#c084fc",borderRadius:3,fontFamily:"'Space Mono',monospace"}}>Set {nft.set}</span>
          </div>
          <div style={{fontSize:10,color:"var(--t2)",marginTop:4}}>Used as Arena identity</div>
        </div>
      </div>
      <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
        Cosmetic identity only · No battle stat effects · Early preview
      </div>
    </div>
  );
}


// ═══════════════════════════════════════════════════════════
// UTILITY SCREEN  (Why Lemon Arena + LemonQuest Integration)
// ═══════════════════════════════════════════════════════════
function UtilityScreen() {
  var [lqTab,setLqTab]=useState("why");

  var coreFeatures=[
    "Playable demo battles (Free Play + Ranked)",
    "Testnet LEMX entry · burn · prize · season split",
    "Card collection with shards and cosmetic mastery",
    "Arena pack credits from LEMX Vault",
    "Rankings and season pool",
    "Profile progression (XP, level, season points)",
    "LemQuest NFT wallet preview (early demo)",
    "Arena Challengers for instant matchmaking",
  ];

  var futureFeatures=[
    "Wallet connection + real LEMX transactions",
    "On-chain burn tracking and verification",
    "LemQuest NFT integration (skins, badges, frames)",
    "Tournaments and collector events",
    "Seasonal reward claims",
    "More cards, arenas, and special abilities",
    "Live PvP matchmaking",
    "Smart contract prize pools",
  ];

  return (
    <div className="page">
      {/* Tab selector */}
      <div style={{display:"flex",gap:6,marginBottom:18}}>
        {[["why","🍋 Why Lemon Arena"],["lemonquest","🔮 LemonQuest"]].map(function(row){return(
          <button key={row[0]} onClick={function(){setLqTab(row[0]);}} style={{
            flex:1,padding:"9px 6px",borderRadius:8,cursor:"pointer",
            background:lqTab===row[0]?(row[0]==="lemonquest"?"rgba(168,100,255,0.15)":"var(--y)"):"var(--s0)",
            color:lqTab===row[0]?(row[0]==="lemonquest"?"#c084fc":"#000"):"var(--t2)",
            fontFamily:"'Syne',sans-serif",fontWeight:700,fontSize:11,
            border:"1px solid "+(lqTab===row[0]?(row[0]==="lemonquest"?"rgba(168,100,255,0.4)":"var(--yd)"):"var(--s2)"),
            minHeight:44,
          }}>{row[1]}</button>
        );})}
      </div>

      {lqTab==="why"&&(
        <div>
          {/* Headline */}
          <div style={{marginBottom:16}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:30,color:"var(--y)"}}>WHY LEMON ARENA</div>
            <p style={{fontSize:12,color:"var(--t1)",marginBottom:10,lineHeight:1.6}}>
              LEMX powers every match. LemonQuest powers your identity. Seasons create the competition. Skill determines everything else.
            </p>
            <div style={{padding:"10px 12px",background:"rgba(245,230,66,0.06)",border:"1px solid rgba(245,230,66,0.15)",
              borderRadius:8,fontSize:12,color:"var(--t1)",lineHeight:1.7,fontStyle:"italic"}}>
              "Lemon Arena turns LEMX into a repeat-use game loop: players enter, a portion burns, a portion funds rewards, and seasons bring players back."
            </div>
          </div>

          {/* Why it helps */}
          <div className="box" style={{marginBottom:14}}>
            <div className="lbl">WHY IT HELPS LEMON</div>
            {[
              ["🔥 Burns LEMX","Every ranked match reduces LEMX supply via testnet burn mechanics"],
              ["🔁 Repeat Usage","Arena seasons give users a reason to return daily"],
              ["🏆 Seasonal Competition","Season pools create ongoing engagement and rivalry"],
              ["🤝 Community","Leaderboards, streaks, and rankings build a competitive culture"],
              ["💡 New Users","Free Play lowers the barrier — anyone can try without spending"],
              ["🔮 NFT Utility","LemQuest NFTs gain gameplay identity value inside the Arena"],
            ].map(function(row){return(
              <div key={row[0]} style={{padding:"7px 0",borderBottom:"1px solid var(--s2)"}}>
                <div style={{fontSize:12,fontWeight:700,color:"var(--t0)",marginBottom:1}}>{row[0]}</div>
                <div style={{fontSize:11,color:"var(--t2)"}}>{row[1]}</div>
              </div>
            );})}
          </div>

          {/* Core loop */}
          <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(245,230,66,0.07),var(--s0))"}}>
            <div className="lbl">CORE LOOP</div>
            <div style={{display:"flex",flexDirection:"column",gap:0}}>
              {[
                ["🔐","Lock LEMX","Earn pack credits daily"],
                ["📦","Earn Pack Credits","Open cosmetic card packs"],
                ["🃏","Collect Cards","Build your collection + shards + mastery"],
                ["⚔️","Enter Arena Matches","Ranked battles with LEMX entry"],
                ["🔥","Burn + Fund Rewards","10% burn · 70% prize · 10% season · 10% treasury"],
                ["🏆","Climb Rankings","Season points and leaderboard position"],
              ].map(function(row,i,arr){return(
                <div key={row[0]}>
                  <div style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0"}}>
                    <div style={{width:32,height:32,borderRadius:"50%",
                      background:"linear-gradient(135deg,rgba(245,230,66,0.15),rgba(245,230,66,0.05))",
                      border:"1px solid rgba(245,230,66,0.2)",
                      display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,flexShrink:0}}>{row[0]}</div>
                    <div>
                      <div style={{fontSize:12,fontWeight:700,color:"var(--y)"}}>{row[1]}</div>
                      <div style={{fontSize:10,color:"var(--t2)"}}>{row[2]}</div>
                    </div>
                  </div>
                  {i<arr.length-1&&<div style={{width:1,height:10,background:"rgba(245,230,66,0.2)",marginLeft:15}}/>}
                </div>
              );})}
            </div>
          </div>

          {/* Current build */}
          <div className="box" style={{marginBottom:14}}>
            <div className="lbl">CURRENT PROTOTYPE FEATURES</div>
            {coreFeatures.map(function(f){return(
              <div key={f} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid var(--s2)"}}>
                <span style={{color:"var(--g)",fontSize:14,flexShrink:0}}>✓</span>
                <span style={{fontSize:11,color:"var(--t1)"}}>{f}</span>
              </div>
            );})}
          </div>

          {/* Future */}
          <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(168,255,62,0.05),var(--s0))"}}>
            <div className="lbl">NEXT PHASE (MAINNET LAUNCH)</div>
            <div style={{fontSize:11,color:"var(--t1)",marginBottom:10,lineHeight:1.6}}>
              This build demonstrates the full gameplay and token-flow loop. The next phase connects Lemon Arena to real LEMX transactions and on-chain rewards.
            </div>
            {futureFeatures.map(function(f,i){return(
              <div key={f} style={{display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid var(--s2)"}}>
                <span style={{color:i>=2?"#c084fc":"var(--g)",fontSize:12,flexShrink:0}}>○</span>
                <span style={{fontSize:11,color:"var(--t2)"}}>{f}{i>=2&&<span style={{fontSize:8,color:"#c084fc",marginLeft:4,fontFamily:"'Space Mono',monospace"}}> · LemQuest</span>}</span>
              </div>
            );})}
            <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              🔮 Purple = LemQuest integration items
            </div>
          </div>

          {/* Why Lemon Arena matters — judges section */}
          <div className="box" style={{marginBottom:14,background:"linear-gradient(135deg,rgba(245,230,66,0.06),var(--s0))",borderColor:"var(--yd)"}}>
            <div className="lbl" style={{color:"var(--y)"}}>WHY LEMON ARENA?</div>
            <div style={{fontSize:12,color:"var(--t1)",lineHeight:1.7,marginBottom:8}}>
              Lemon Arena gives LemonChain users a reason to return daily, compete, burn LEMX, and participate in seasonal rewards.
            </div>
            <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.7,marginBottom:10}}>
              It turns simple card battles into ecosystem activity by combining gameplay, token utility, burning, leaderboards, and future LemQuest NFT integration.
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6}}>
              {[["🔥 LEMX Burning","Every ranked match removes LEMX from supply"],
                ["📅 Daily Retention","Daily challenges bring players back every day"],
                ["🏆 Seasons","Leaderboard seasons create competitive incentive"],
                ["🔮 NFT Utility","LemQuest NFTs gain identity and cosmetic value"]].map(function(row){return(
                <div key={row[0]} style={{padding:"8px",background:"var(--bg)",borderRadius:6}}>
                  <div style={{fontSize:11,fontWeight:700,color:"var(--y)",marginBottom:2}}>{row[0]}</div>
                  <div style={{fontSize:9,color:"var(--t3)",lineHeight:1.4}}>{row[1]}</div>
                </div>
              );})}
            </div>
          </div>

          {/* About challengers */}
          <div className="box" style={{marginBottom:14}}>
            <div className="lbl">ABOUT ARENA CHALLENGERS</div>
            <div style={{fontSize:11,color:"var(--t1)",lineHeight:1.7}}>
              <strong style={{color:"var(--y)"}}>Arena Challengers</strong> simulate real opponents for instant matchmaking during early access.
          <br/><br/>
          Each match: Entry → Burn → Battle → Winner earns reward<br/>
          <span style={{color:"var(--t3)",fontSize:10}}>At mainnet launch, live players stake through smart contracts.</span>
            </div>
          </div>

          <div style={{padding:"10px 12px",background:"rgba(255,77,26,0.06)",border:"1px solid rgba(255,77,26,0.15)",
            borderRadius:8,fontSize:10,color:"var(--t2)",lineHeight:1.6,textAlign:"center"}}>
            ⚠️ Testnet • Pre-mainnet testnet yet. All balances are testnet only.
            <span style={{color:"var(--g)",display:"block",marginTop:4}}>Real LEMX transactions go live in the next phase.</span>
          </div>

          {/* Lemon Labs submission footer */}
          <div style={{marginTop:10,padding:"12px 14px",
            background:"rgba(245,230,66,0.04)",border:"1px solid rgba(245,230,66,0.12)",
            borderRadius:10,textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:15,color:"var(--y)",
              marginBottom:4,letterSpacing:"0.04em"}}>🍋 BUILT FOR LEMON LABS</div>
            <div style={{fontSize:10,color:"var(--t2)",lineHeight:1.6}}>
              Lemon Arena is a competitive card battle DApp designed to increase LemonChain participation through daily play, LEMX utility, token burning, and seasonal rewards.
            </div>
          </div>
        </div>
      )}

      {lqTab==="lemonquest"&&(
        <div>

          {/* ═══ HEADER ═══ */}
          <div style={{textAlign:"center",marginBottom:16,padding:"16px 14px",
            background:"linear-gradient(135deg,rgba(168,100,255,0.1),var(--s0))",
            border:"1px solid rgba(168,100,255,0.3)",borderRadius:14}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:26,color:"#c084fc",
              letterSpacing:3,marginBottom:6}}>🔮 LEMONQUEST + LEMON ARENA</div>
            <div style={{fontSize:12,color:"var(--t1)",lineHeight:1.7,marginBottom:8}}>
              Lemon Arena transforms LemonQuest NFTs from static collectibles into
              <strong style={{color:"#c084fc"}}> playable identity</strong> and progression assets.
            </div>
            <div style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
              padding:"5px 10px",background:"rgba(168,100,255,0.08)",borderRadius:6}}>
              LemonQuest NFTs: Cosmetic · Collectible · No gameplay advantages
            </div>
          </div>

          {/* ═══ POSITIONING ═══ */}
          <div className="box" style={{marginBottom:14,borderColor:"rgba(168,100,255,0.25)"}}>
            <div className="lbl" style={{color:"#c084fc"}}>WHY LEMON ARENA + LEMONQUEST MATTERS</div>
            <div style={{fontSize:11,color:"var(--t2)",lineHeight:1.8}}>
              Players showcase their collection, compete in a skill-based system, and contribute to the LEMX economy —
              all without pay-to-win mechanics. Lemon Arena is the
              <strong style={{color:"#c084fc"}}> utility layer</strong> for the Lemon ecosystem.
            </div>
          </div>

          {/* ═══ CORE LOOP ═══ */}
          <div className="box" style={{marginBottom:14,borderColor:"rgba(168,100,255,0.2)",
            background:"rgba(168,100,255,0.04)"}}>
            <div className="lbl" style={{color:"#c084fc",marginBottom:10}}>THE ECOSYSTEM LOOP</div>
            {["Collect LemonQuest NFTs","Use as identity in Lemon Arena","Play matches · Burn LEMX · Climb ranks",
              "Unlock cosmetics and status","Complete sets → future rewards and events"].map(function(step,i,arr){return(
              <div key={i} style={{display:"flex",alignItems:"center",gap:8,marginBottom:i<arr.length-1?8:0}}>
                <div style={{width:20,height:20,borderRadius:"50%",background:"rgba(168,100,255,0.2)",
                  border:"1px solid #c084fc",display:"flex",alignItems:"center",justifyContent:"center",
                  fontSize:9,color:"#c084fc",flexShrink:0,fontWeight:700}}>{i+1}</div>
                <div style={{fontSize:11,color:"var(--t1)",flex:1}}>{step}</div>
                {i<arr.length-1&&<div style={{fontSize:8,color:"#c084fc"}}>→</div>}
              </div>
            );})}
          </div>

          {/* ═══ LIVE NOW ═══ */}
          <div style={{marginBottom:6,display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:"#4ade80",
              boxShadow:"0 0 6px #4ade80"}}/>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:14,color:"#4ade80",letterSpacing:2}}>
              LIVE NOW — EARLY ACCESS BUILD
            </div>
          </div>

          <div className="box" style={{marginBottom:14,borderColor:"rgba(74,222,128,0.25)"}}>
            {[["🔮 LQ Identity System","Your featured NFT appears on your profile, in the leaderboard, and in match previews."],
              ["🖼 Profile Frame + Banner","Active NFT cosmetics applied to your arena identity — automatically."],
              ["👑 Arena Titles","Rarity-based titles: Legendary Holder, Chosen One, Set Collector."],
              ["📦 Set Progress Tracker","Track which NFTs you own. Completion unlocks cosmetic rewards."],
              ["🚫 Zero Pay-to-Win","LemonQuest NFTs provide cosmetic and identity benefits only. No stat boosts."]].map(function(row){return(
              <div key={row[0]} style={{padding:"8px 0",borderBottom:"1px solid var(--s2)"}}>
                <div style={{fontSize:11,fontWeight:700,color:"var(--g)",marginBottom:2}}>{row[0]}</div>
                <div style={{fontSize:10,color:"var(--t2)",lineHeight:1.5}}>{row[1]}</div>
              </div>
            );})}
          </div>

          {/* LQWalletPanel */}
          <LQWalletPanel/>

          {/* ═══ COMING AT MAINNET ═══ */}
          <div style={{marginBottom:6,marginTop:4,display:"flex",alignItems:"center",gap:8}}>
            <div style={{width:8,height:8,borderRadius:"50%",background:"#fbbf24"}}/>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:14,color:"#fbbf24",letterSpacing:2}}>
              PLANNED FOR MAINNET INTEGRATION
            </div>
          </div>

          <div className="box" style={{marginBottom:14,borderColor:"rgba(251,191,36,0.2)",
            background:"rgba(251,191,36,0.03)"}}>
            {[["🔗 Wallet Verification","Connect wallet · Detect owned NFTs · Auto-sync profile identity"],
              ["🏆 Full Collection System","Complete sets unlock exclusive titles, arena themes, and event eligibility"],
              ["🎯 LQ Holder Tournaments","Set Completion Challenges · Legendary Holder Events · Seasonal competitions"],
              ["💎 Mint Credit Integration","Set completion → mint credit eligibility · Event rewards → mint credits"],
              ["🔄 Marketplace Hook","Trade NFTs to complete sets · Marketplace integration planned"],
              ["📊 Multiplier System","5x–100x multipliers for event boosts and cosmetic progression · No combat effects"]].map(function(row){return(
              <div key={row[0]} style={{padding:"7px 0",borderBottom:"1px solid var(--s2)",
                display:"flex",gap:10,alignItems:"flex-start"}}>
                <div style={{fontSize:13,flexShrink:0,marginTop:1}}>{row[0].split(" ")[0]}</div>
                <div>
                  <div style={{fontSize:11,fontWeight:700,color:"#fbbf24",marginBottom:1}}>{row[0].substring(row[0].indexOf(" ")+1)}</div>
                  <div style={{fontSize:10,color:"var(--t3)",lineHeight:1.4}}>{row[1]}</div>
                </div>
              </div>
            );})}
            <div style={{marginTop:10,padding:"6px 10px",background:"rgba(251,191,36,0.06)",
              borderRadius:6,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>
              ⚠️ Features above require mainnet wallet connection · Not yet live · Multipliers do not affect battle outcomes
            </div>
          </div>

          {/* Arena Packs vs LQ Boxes */}
          <div className="box" style={{marginBottom:14,borderColor:"rgba(168,100,255,0.2)"}}>
            <div className="lbl" style={{color:"#c084fc"}}>GAMEPLAY vs IDENTITY</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <div style={{padding:"10px",background:"rgba(168,255,62,0.06)",borderRadius:8}}>
                <div style={{fontSize:11,color:"var(--g)",fontWeight:700,marginBottom:4}}>⚔️ Arena Packs</div>
                <div style={{fontSize:9,color:"var(--t3)",lineHeight:1.6}}>Gameplay cosmetics<br/>Card backs · Skins<br/>Mastery items<br/>Battle XP boosts</div>
              </div>
              <div style={{padding:"10px",background:"rgba(168,100,255,0.06)",borderRadius:8}}>
                <div style={{fontSize:11,color:"#c084fc",fontWeight:700,marginBottom:4}}>🔮 LQ Mystery Boxes</div>
                <div style={{fontSize:9,color:"var(--t3)",lineHeight:1.6}}>Premium NFT collection<br/>Identity · Sets · Trading<br/>Event eligibility<br/>Marketplace value</div>
              </div>
            </div>
            <div style={{marginTop:8,fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace",
              padding:"5px 8px",background:"var(--bg)",borderRadius:4}}>
              Arena Packs do not mint LemonQuest NFTs. LemonQuest remains the premium NFT collection system.
            </div>
          </div>
        </div>

      )}

    </div>
  );
}


// ═══════════════════════════════════════════════════════════
// DAILY FIGHT  — rotating daily challenges + streak system
// ═══════════════════════════════════════════════════════════
function DailyFightScreen({onStartBattle,playerXP,setPlayerXP,onViewTab}) {
  var [currentStreak]   = useState(3);
  var [longestStreak]   = useState(7);
  var [weekPts]         = useState(2);
  var [totalDailyWins]  = useState(14);
  var [demoOn,setDemoOn]           = useState(false);
  var [demoModeIdx,setDemoModeIdx] = useState(0);
  var [selectedCardId,setSelectedCardId] = useState(null);
  var [completed]       = useState(false);

  function getTodaysModeIdx() {
    var d = new Date();
    return (d.getDate() + d.getMonth()) % DAILY_MODES.length;
  }
  var modeIdx = demoOn ? demoModeIdx : getTodaysModeIdx();
  var mode = DAILY_MODES[modeIdx];

  var ownedCardIds = Object.keys(CARDS);
  var availableCardIds = mode.id==="mirror_match"
    ? [mode.opponentCard||"LEMON_DUELIST"]
    : mode.id==="limited_arsenal"
      ? ownedCardIds.slice(0,3)
      : ownedCardIds;
  var effectiveDailyCard = (selectedCardId && availableCardIds.indexOf(selectedCardId)!==-1)
    ? selectedCardId : (availableCardIds[0]||"LEMON_DUELIST");
  var modeRestrictsCards = mode.id==="mirror_match"||mode.id==="limited_arsenal";
  var nextMilestone = STREAK_MILESTONES.find(function(m){return m.day>currentStreak;})
    || STREAK_MILESTONES[STREAK_MILESTONES.length-1];

  function startDailyBattle() {
    if(onStartBattle) onStartBattle(effectiveDailyCard, mode.opponentCard||"LEMON_DUELIST", 0, {
      name:(demoOn?"[DEMO] ":"Daily ")+mode.name,
      rank:99,wins:999,losses:0,xp:50000,
      card:mode.opponentCard||"LEMON_DUELIST",
      tagline:mode.challenge,
      _dailyModeId:mode.id,
      _demoMode:demoOn,
    }, "free");
  }

  return (
    <div className="page" style={{paddingBottom:120}}>
      {/* Header */}
      <div style={{padding:"14px 16px 12px",borderBottom:"1px solid var(--s2)"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:28,color:"var(--y)",lineHeight:1}}>DAILY FIGHT</div>
            <div style={{fontSize:10,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>One fight per day · Streaks matter</div>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"var(--r)"}}>{currentStreak}🔥</div>
            <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>STREAK</div>
          </div>
        </div>

        {/* Today's mode */}
        <div style={{padding:"12px",marginBottom:10,background:mode.color+"12",border:"1px solid "+mode.color+"40",borderRadius:12}}>
          <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:6}}>
            <span style={{fontSize:26}}>{mode.emoji}</span>
            <div style={{flex:1}}>
              <div style={{fontSize:8,color:mode.color,fontFamily:"'Space Mono',monospace",letterSpacing:"0.1em"}}>TODAY'S MODE</div>
              <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:mode.color}}>{mode.name}</div>
            </div>
            <span style={{fontSize:9,padding:"3px 8px",borderRadius:6,background:mode.color+"20",color:mode.color,fontFamily:"'Space Mono',monospace"}}>{mode.difficulty}</span>
          </div>
          <div style={{fontSize:11,color:"var(--t1)",fontStyle:"italic",marginBottom:6}}>"{mode.challenge}"</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
            {(mode.rules||[]).slice(0,2).map(function(r){return(
              <span key={r} style={{fontSize:8,padding:"2px 7px",background:mode.color+"15",color:mode.color,borderRadius:4,fontFamily:"'Space Mono',monospace",border:"1px solid "+mode.color+"30"}}>{r}</span>
            );})}
          </div>
        </div>

        {/* Demo toggle */}
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8,padding:"6px 10px",background:"rgba(168,100,255,0.06)",border:"1px solid rgba(168,100,255,0.2)",borderRadius:8}}>
          <div style={{fontSize:10,color:"var(--t2)"}}>Preview modes</div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            {demoOn&&(
              <div style={{display:"flex",gap:5,alignItems:"center"}}>
                <button onClick={function(){setDemoModeIdx(function(i){return(i-1+DAILY_MODES.length)%DAILY_MODES.length;});}} style={{background:"var(--s1)",border:"1px solid var(--s2)",borderRadius:4,padding:"2px 8px",color:"var(--t1)",cursor:"pointer",fontSize:11}}>‹</button>
                <span style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{demoModeIdx+1}/{DAILY_MODES.length}</span>
                <button onClick={function(){setDemoModeIdx(function(i){return(i+1)%DAILY_MODES.length;});}} style={{background:"var(--s1)",border:"1px solid var(--s2)",borderRadius:4,padding:"2px 8px",color:"var(--t1)",cursor:"pointer",fontSize:11}}>›</button>
              </div>
            )}
            <div onClick={function(){setDemoOn(function(d){return !d;});}} style={{width:34,height:18,borderRadius:9,background:demoOn?"#c084fc":"var(--s2)",cursor:"pointer",position:"relative"}}>
              <div style={{position:"absolute",top:2,left:demoOn?14:2,width:14,height:14,borderRadius:"50%",background:"#fff"}}/>
            </div>
          </div>
        </div>
        {demoOn&&<div style={{marginBottom:8,padding:"5px 10px",background:"rgba(168,100,255,0.1)",border:"1px solid rgba(168,100,255,0.3)",borderRadius:6,fontSize:9,color:"#c084fc",fontFamily:"'Space Mono',monospace",textAlign:"center"}}>🟣 DEMO MODE — No rewards · No streak</div>}

        {/* Card picker */}
        {!completed&&(
          <div className="box" style={{marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <div className="lbl" style={{marginBottom:0}}>CHOOSE YOUR CARD</div>
              {modeRestrictsCards&&<span style={{fontSize:8,color:"var(--y)",fontFamily:"'Space Mono',monospace",padding:"2px 6px",background:"rgba(245,230,66,0.1)",borderRadius:4}}>Mode limits choices</span>}
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,marginBottom:8}}>
              {availableCardIds.slice(0,6).map(function(id){
                var cd=CARDS[id]; if(!cd) return null; var sel=effectiveDailyCard===id;
                return(
                  <button key={id} onClick={function(){setSelectedCardId(id);}} style={{background:sel?cd.color+"20":"var(--bg)",border:"1.5px solid "+(sel?cd.color:"var(--s2)"),borderRadius:8,padding:"8px",cursor:"pointer",textAlign:"left"}}>
                    <div style={{display:"flex",alignItems:"center",gap:6}}>
                      <span style={{fontSize:18}}>{cd.emoji}</span>
                      <div style={{minWidth:0}}>
                        <div style={{fontSize:10,fontWeight:700,color:sel?cd.color:"var(--t1)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{cd.name}</div>
                        <div style={{fontSize:7,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{cd.rarity}</div>
                      </div>
                      {sel&&<span style={{marginLeft:"auto",fontSize:9}}>✓</span>}
                    </div>
                  </button>
                );
              })}
            </div>
            <div style={{padding:"6px 10px",background:"var(--bg)",borderRadius:6,display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:14}}>{CARDS[effectiveDailyCard]?CARDS[effectiveDailyCard].emoji:"⚔️"}</span>
              <div>
                <div style={{fontSize:8,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>SELECTED</div>
                <div style={{fontSize:11,fontWeight:700,color:CARDS[effectiveDailyCard]?CARDS[effectiveDailyCard].color:"var(--y)"}}>{CARDS[effectiveDailyCard]?CARDS[effectiveDailyCard].name:"Lemon Duelist"}</div>
              </div>
            </div>
          </div>
        )}

        {/* Fight CTA */}
        {!completed?(
          <button onClick={startDailyBattle} style={{width:"100%",padding:"14px",background:"linear-gradient(135deg,"+mode.color+","+mode.color+"cc)",color:"#000",border:"none",borderRadius:12,fontFamily:"'Bebas Neue',sans-serif",fontSize:20,letterSpacing:3,cursor:"pointer"}}>
            {mode.emoji} FIGHT TODAY'S CHALLENGE
          </button>
        ):(
          <div style={{padding:"14px",background:"rgba(168,255,62,0.08)",border:"2px solid var(--g)",borderRadius:12,textAlign:"center"}}>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:20,color:"var(--g)",marginBottom:4}}>DAILY CHALLENGE COMPLETE</div>
            <div style={{fontSize:10,color:"var(--t2)"}}>Come back tomorrow!</div>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:6,padding:"12px 16px",borderBottom:"1px solid var(--s2)"}}>
        {[["🔥 Streak",currentStreak+" days","var(--r)"],["🏆 Best",longestStreak+" days","var(--y)"],["✅ Wins",totalDailyWins+"","var(--g)"],["📅 Week",weekPts+"/7","#c084fc"]].map(function(row){return(
          <div key={row[0]} style={{textAlign:"center",padding:"8px 4px",background:"var(--s0)",borderRadius:8}}>
            <div style={{fontSize:8,color:"var(--t3)",marginBottom:2}}>{row[0]}</div>
            <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:14,color:row[2]}}>{row[1]}</div>
          </div>
        );})}
      </div>

      {/* Milestone ladder */}
      <div className="box" style={{margin:"12px 16px"}}>
        <div className="lbl">STREAK MILESTONES</div>
        {STREAK_MILESTONES.map(function(m){
          var reached=currentStreak>=m.day;
          var next=!reached&&m.day===nextMilestone.day;
          return(
            <div key={m.day} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"1px solid var(--s2)",opacity:reached?1:next?0.85:0.4}}>
              <div style={{width:26,height:26,borderRadius:"50%",flexShrink:0,background:reached?"var(--y)":next?"rgba(245,230,66,0.15)":"var(--s2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11}}>
                {reached?"✓":m.icon}
              </div>
              <div style={{flex:1}}>
                <div style={{fontSize:11,fontWeight:700,color:reached?"var(--g)":next?"var(--y)":"var(--t2)"}}>Day {m.day} — {m.reward}</div>
              </div>
              {next&&<span style={{fontSize:8,color:"var(--y)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>NEXT</span>}
              {reached&&<span style={{fontSize:8,color:"var(--g)",fontFamily:"'Space Mono',monospace",fontWeight:700}}>✓</span>}
            </div>
          );
        })}
      </div>

      {/* Rotating modes preview */}
      <div className="box" style={{margin:"0 16px 12px"}}>
        <div className="lbl">ROTATING CHALLENGE MODES</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
          {DAILY_MODES.map(function(dm,i){
            var isToday=i===modeIdx;
            return(
              <div key={dm.id} style={{padding:"8px 10px",background:isToday?dm.color+"12":"var(--bg)",border:"1px solid "+(isToday?dm.color+"50":"var(--s2)"),borderRadius:8}}>
                <div style={{fontSize:18,marginBottom:2}}>{dm.emoji}</div>
                <div style={{fontSize:10,fontWeight:700,color:isToday?dm.color:"var(--t1)"}}>{dm.name}</div>
                <div style={{fontSize:7,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>{isToday?"TODAY":"upcoming"} · {dm.difficulty}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly pool */}
      <div className="box" style={{margin:"0 16px 12px",background:"linear-gradient(135deg,rgba(168,100,255,0.07),var(--s0))",borderColor:"rgba(168,100,255,0.2)"}}>
        <div className="lbl" style={{color:"#c084fc"}}>WEEKLY CONSISTENCY POOL</div>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:6}}>
          <div style={{fontFamily:"'Bebas Neue',sans-serif",fontSize:22,color:"#c084fc"}}>{weekPts} / 7 pts</div>
          <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>Resets weekly</div>
        </div>
        <div style={{height:6,background:"var(--s2)",borderRadius:3,marginBottom:6}}>
          <div style={{width:((weekPts/7)*100)+"%",height:"100%",background:"linear-gradient(90deg,#c084fc,#e879f9)",borderRadius:3}}/>
        </div>
        <div style={{fontSize:9,color:"var(--t3)",fontFamily:"'Space Mono',monospace"}}>Weekly pool: planned feature · Early-access preview</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════
export default function App() {
  var [connected,setConnected]=useState(false);
  var [mode,setMode]=useState("normal"); // normal | guided | judge
  var [guideStep,setGuideStep]=useState(null);
  var [tab,setTab]=useState("Arena");
  var [balance,setBalance]=useState(5.00);
  var [treasury,setTreasury]=useState(6.20);
  var [battle,setBattle]=useState(null);
  var [battleKey,setBattleKey]=useState(0);
  var [showBurn,setShowBurn]=useState(false);
  var [showRankUp,setShowRankUp]=useState(false);
  var [showConfetti,setShowConfetti]=useState(false);
  var [playerXP,setPlayerXP]=useState(4200);
  var [playerRank,setPlayerRank]=useState(6);
  var [winStreak,setWinStreak]=useState(3);
  var [matchHistory,setMatchHistory]=useState([
    {won:true, xp:120, tier:"$5"},
    {won:true, xp:120, tier:"$5"},
    {won:true, xp:120, tier:"$5"},
  ]);

  var startBattle=(playerCard,oppCard,tierIdx,challenger,matchMode)=>{
    var isDemoPreview=!!(challenger&&challenger._demoMode);
    if(matchMode==="ranked"&&!isDemoPreview){setShowBurn(true);setTimeout(()=>setShowBurn(false),1200);}
    setBattle({playerCard,oppCard,tierIdx,challenger,matchMode,
      dailyModeId:challenger&&challenger._dailyModeId?challenger._dailyModeId:null,
      isDemoPreview:isDemoPreview,
    });
    setBattleKey(k=>k+1);
  };

  var onBattleEnd=(won,tierIdx,matchMode,isDemoPreview)=>{
    if(matchMode==="free"||isDemoPreview) return; // free play or demo preview — no economy effects
    var t=TIERS[tierIdx];
    var pot=parseFloat((t.lemx*2).toFixed(4));
    var burnAmt=parseFloat((pot*0.10).toFixed(3));
    var prizeAmt=parseFloat((pot*0.70).toFixed(3));
    var xpGain=won?120:40;
    setPlayerXP(x=>x+xpGain);
    if(won){
      setBalance(b=>parseFloat((b+prizeAmt).toFixed(4)));
      setTreasury(prev=>parseFloat((Math.max(0,prev-prizeAmt+burnAmt)).toFixed(2)));
      setPlayerRank(r=>Math.max(1,r-1));
      setWinStreak(w=>w+1);
      setMatchHistory(function(h){return [{won:true,xp:120,tier:TIERS[tierIdx].label}].concat(h).slice(0,10);});
      setTimeout(()=>setShowConfetti(true),800);
      setTimeout(()=>setShowConfetti(false),2500);
      setTimeout(()=>setShowRankUp(true),1400);
    } else {
      setTreasury(prev=>parseFloat((prev+t.lemx-burnAmt).toFixed(2)));
      setWinStreak(0);
      setMatchHistory(function(h){return [{won:false,xp:40,tier:TIERS[tierIdx].label}].concat(h).slice(0,10);});
    }
  };

  var rematch=()=>{ setBattle(null); setTab("Arena"); };
  var exitToTab=(tabId)=>{ setBattle(null); setTab(tabId); };

  // Judge demo: auto-start a pre-configured exciting match
  var runJudgeDemo=()=>{
    var ch=CHALLENGERS[DEMO_CONFIG.challengerIdx];
    startBattle(DEMO_CONFIG.playerCard, DEMO_CONFIG.oppCard, DEMO_CONFIG.tierIdx, Object.assign({},ch,{_judgeDemo:true}));
  };

  if(!connected) return (
    <div>
      <style>{CSS}</style>
      <div className="scan" style={{minHeight:"100vh",background:"var(--bg)"}}>
        <ConnectScreen onConnect={(m)=>{
          setConnected(true);
          if(m==="judge") setTimeout(runJudgeDemo,300);
          else if(m==="guided") setMode("guided");
        }}/>
      </div>
    </div>
  );

  return (
    <div>
      <style>{CSS}</style>
      {/* BG glows */}
      <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0}}>
        <div style={{position:"absolute",top:-150,left:-150,width:400,height:400,
          background:"radial-gradient(circle,rgba(245,230,66,0.04) 0%,transparent 70%)",borderRadius:"50%"}}/>
        <div style={{position:"absolute",bottom:-150,right:-150,width:400,height:400,
          background:"radial-gradient(circle,rgba(255,77,26,0.04) 0%,transparent 70%)",borderRadius:"50%"}}/>
      </div>
      <BurnParticles active={showBurn}/>
      {showConfetti&&<ConfettiBlast/>}
      {showRankUp&&<RankUpOverlay onDone={()=>setShowRankUp(false)}/>}
      <div className="scan" style={{position:"relative",zIndex:1,height:"100dvh",overflow:"hidden",background:"var(--bg)"}}>
        {battle?(
          <div style={{height:"100dvh",overflow:"hidden"}}>
            <BattleScreen key={battleKey}
              playerCard={battle.playerCard}
              opponentCard={battle.oppCard}
              tierIdx={battle.tierIdx}
              challenger={battle.challenger}
              treasury={treasury}
              onBattleEnd={onBattleEnd}
              playerXP={playerXP}
              playerRank={playerRank}
              winStreak={winStreak}
              setPlayerXP={setPlayerXP}
              matchHistory={matchHistory}
              matchMode={battle.matchMode||"ranked"}
              dailyModeId={battle.dailyModeId||null}
              isDemoPreview={battle.isDemoPreview||false}
              onRematch={rematch}
              onViewRankings={()=>exitToTab("Arena Rankings")}/>
          </div>
        ):(
          <div style={{height:"100dvh",display:"flex",flexDirection:"column",overflow:"hidden"}}>
            <Nav tab={tab} setTab={setTab} balance={balance} treasury={treasury}/>
            <div style={{flex:1,overflowY:"auto"}}>
              {tab==="Arena"       &&<ArenaScreen onStartBattle={startBattle} balance={balance} setBalance={setBalance} treasury={treasury} guideMode={mode==="guided"}/>}
              {tab==="Daily"       &&<DailyFightScreen onStartBattle={startBattle} playerXP={playerXP} setPlayerXP={setPlayerXP} onViewTab={setTab}/>}
              {tab==="Cards"       &&<CardsScreen balance={balance} setBalance={setBalance}/>}
              {tab==="Staking"     &&<StakingScreen balance={balance} setBalance={setBalance}/>}
              {tab==="Arena Rankings" &&<LeaderboardScreen/>}
              {tab==="Utility"     &&<UtilityScreen/>}
              {tab==="Profile"     &&<ProfileScreen balance={balance}/>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
