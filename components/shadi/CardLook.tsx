"use client";

import { useState } from "react";

export default function CardLook({ tier, names, cover }: { tier: string; names: string; cover: boolean }) {
  const [open, setOpen] = useState(false);
  const level = tier === "signature" ? 3 : tier === "classic" ? 2 : 1;
  const count = level === 3 ? 26 : level === 2 ? 16 : 8;

  return (
    <>
      <div aria-hidden className="lx-fall">
        {Array.from({ length: count }, (_, i) => (
          <i key={i} style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * 1.9) % 12}s`, animationDuration: `${9 + (i % 6)}s` }} />
        ))}
      </div>
      {cover && (
        <button type="button" className={`lx-cover ${open ? "lx-open" : ""}`} onClick={() => setOpen(true)} aria-label="Open invitation">
          <span className="lx-door lx-a" />
          <span className="lx-door lx-b" />
          <span className="lx-env">
            <span className="lx-flap" />
            <span className="lx-seal">{names.trim()[0]}</span>
            <span className="lx-inv">
              <small>You are invited</small>
              <b>{names}</b>
            </span>
          </span>
          <span className="lx-tap">Tap to open</span>
        </button>
      )}
      <style>{`
.lx header{min-height:100%;display:flex;flex-direction:column;justify-content:center;padding:34px 26px;background:radial-gradient(circle,#0000 9px,color-mix(in srgb,var(--g) 18%,#0000) 10px,#0000 11px) 0 0/44px 44px}
.lx header>div{border:2px solid var(--g);border-radius:999px 999px 18px 18px;padding:72px 18px 40px;background:var(--bg);box-shadow:0 0 0 7px var(--bg),0 0 0 8px var(--g),0 24px 60px #0004}
.lx header :is(h1,h3),.lx header :is(h1,h3) *{font-family:var(--font-shadi-script),'Great Vibes',cursive!important;font-size:clamp(44px,13vw,62px);line-height:1.3;text-transform:none;letter-spacing:0}
.lx header :is(h1,h3) *{background:linear-gradient(100deg,var(--g) 30%,#fff1b8 50%,var(--g) 70%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent!important;animation:lx-shine 4s linear infinite}
.lx header::after{content:"Scroll ↓";align-self:center;margin-top:24px;padding:10px 30px;border-radius:99px;background:var(--g);color:var(--bg);font-size:11px;letter-spacing:.25em;text-transform:uppercase;animation:lx-bob 2s infinite}
.lx section{border:1px solid var(--g);border-radius:120px 120px 18px 18px;padding:44px 16px 22px;box-shadow:inset 0 0 0 5px var(--bg),inset 0 0 0 6px color-mix(in srgb,var(--g) 45%,#0000)}
.lx section h4{font-family:var(--font-shadi-script),'Great Vibes',cursive!important;font-size:34px;font-weight:400;color:var(--g)!important}
@supports (animation-timeline:view()){.lx section{animation:lx-rise linear both;animation-timeline:view();animation-range:entry 0% entry 45%}}
.lx-classic header>div{border-width:3px;border-style:double;border-radius:180px 180px 180px 180px/110px 110px 110px 110px;padding-block:64px}
.lx-signature header>div{border-radius:999px 999px 0 0;clip-path:none;box-shadow:0 0 0 7px var(--bg),0 0 0 8px var(--g),0 0 0 15px var(--bg),0 0 0 17px var(--g),0 0 60px color-mix(in srgb,var(--g) 55%,#0000)}
.lx-signature header{background:repeating-conic-gradient(from 0deg at 50% 45%,color-mix(in srgb,var(--g) 12%,#0000) 0 4deg,#0000 4deg 12deg)}
.lx-fall{position:absolute;inset:0;z-index:20;overflow:hidden;pointer-events:none}
.lx-fall i{position:absolute;top:-5%;width:5px;height:5px;border-radius:50%;background:var(--g);box-shadow:0 0 9px var(--g);animation:lx-drop linear infinite}
.lx-signature .lx-fall i:nth-child(odd){width:12px;height:16px;border-radius:80% 0;box-shadow:none;background:linear-gradient(135deg,#ffa0b4,#a3163f)}
.lx-cover{position:absolute;inset:0;z-index:40;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;cursor:pointer;color:var(--t);perspective:1200px;transition:visibility 0s 2s}
.lx-open{visibility:hidden}
.lx-door{position:absolute;top:0;bottom:0;width:50.5%;background:var(--bg);transition:transform 1.3s cubic-bezier(.7,0,.3,1) .6s}
.lx-a{left:0;transform-origin:left}.lx-b{right:0;transform-origin:right}
.lx-classic .lx-door{background:repeating-linear-gradient(90deg,#0000 0 24px,#0005 36px,#0000 48px),var(--bg)}
.lx-signature .lx-door{background:radial-gradient(circle,#0000 11px,color-mix(in srgb,var(--g) 40%,#0000) 12px,#0000 13px) 0 0/40px 40px,var(--bg)}
.lx-open .lx-a{transform:translateX(-101%)}.lx-open .lx-b{transform:translateX(101%)}
.lx-signature .lx-open .lx-a{transform:rotateY(-100deg)}.lx-signature .lx-open .lx-b{transform:rotateY(100deg)}
.lx-env{position:relative;width:min(84%,340px);aspect-ratio:3/4.2;border:2px solid var(--g);border-radius:8px;overflow:hidden;background:var(--bg);box-shadow:0 30px 70px #0006;transition:opacity .6s .7s,transform .9s .6s}
.lx-env::before{content:"";position:absolute;inset:9px;border:1px solid var(--g)}
.lx-flap{position:absolute;inset:0 0 44% 0;background:color-mix(in srgb,var(--g) 45%,var(--bg));clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .9s;z-index:2}
.lx-seal{position:absolute;left:calc(50% - 43px);top:calc(56% - 43px);width:86px;height:86px;border-radius:50%;z-index:3;display:grid;place-items:center;font:38px var(--font-shadi-script),cursive;color:#fff8dc;background:radial-gradient(circle at 35% 30%,#fff0b0,#d0a03c 55%,#8a6420);box-shadow:0 6px 14px #0007;transition:.5s;animation:lx-pulse 2s infinite}
.lx-inv{position:absolute;bottom:9%;left:0;right:0;display:grid;gap:8px;padding:0 16px}
.lx-inv small,.lx-tap{font-size:11px;letter-spacing:.35em;text-transform:uppercase;color:var(--g)}
.lx-inv b{font:400 22px var(--font-shadi-serif),Georgia,serif}
.lx-tap{position:relative;animation:lx-blink 2s infinite}
.lx-open .lx-flap{transform:rotateX(180deg)}.lx-open .lx-seal{opacity:0;transform:scale(1.8)}
.lx-open .lx-env{opacity:0;transform:scale(1.15)}.lx-open .lx-tap{opacity:0;animation:none}
@keyframes lx-drop{to{top:105%;transform:translateX(40px) rotate(500deg)}}
@keyframes lx-shine{to{background-position:-250% 0}}
@keyframes lx-pulse{50%{transform:scale(1.08)}}
@keyframes lx-blink{50%{opacity:.35}}
@keyframes lx-bob{50%{transform:translateY(8px)}}
@keyframes lx-rise{from{opacity:0;transform:translateY(40px)}}
@media (prefers-reduced-motion:reduce){.lx-fall{display:none}.lx *{animation:none!important}}
      `}</style>
    </>
  );
}
