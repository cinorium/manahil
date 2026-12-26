"use client";

import { useState, type CSSProperties, type ReactNode } from "react";

type Props = {
  tier: string;
  names: string;
  gold: string;
  background: string;
  text: string;
  children: ReactNode;
};

export default function InvitationExperience({ tier, names, gold, background, text, children }: Props) {
  const [open, setOpen] = useState(false);
  const [gone, setGone] = useState(false);
  const level = tier === "signature" ? 3 : tier === "classic" ? 2 : 1;
  const particles = level === 3 ? 34 : level === 2 ? 18 : 0;
  const initials = names.split("&").map((n) => n.trim()[0] ?? "").join(" & ");

  return (
    <div className={`mx ${open ? "mx-open" : ""}`} style={{ "--g": gold, "--bg": background, "--t": text } as CSSProperties}>
      {children}
      {open &&
        Array.from({ length: particles }, (_, i) => (
          <i
            key={i}
            aria-hidden
            className={level === 3 && i % 2 ? "mx-petal" : "mx-dust"}
            style={{ left: `${(i * 37) % 100}%`, animationDelay: `-${(i * 1.7) % 11}s`, animationDuration: `${8 + (i % 6)}s` }}
          />
        ))}
      {!gone && (
        <div className={`mx-cover mx-l${level}`} onTransitionEnd={(e) => e.propertyName === "visibility" && setGone(true)}>
          <span className="mx-door mx-left" />
          <span className="mx-door mx-right" />
          <div className="mx-card">
            <p className="mx-small">{level === 3 ? "The Royal Wedding of" : "Wedding Invitation"}</p>
            <h2>{names}</h2>
            <button type="button" className="mx-seal" onClick={() => setOpen(true)} aria-label="Open invitation">
              {initials}
            </button>
            <p className="mx-small">Tap the seal to open</p>
          </div>
        </div>
      )}
      <style>{`
.mx-cover{position:fixed;inset:0;z-index:100;display:grid;place-items:center;perspective:1400px;transition:visibility 0s 1.8s}
.mx-open .mx-cover{visibility:hidden;pointer-events:none}
.mx-door{position:absolute;top:0;bottom:0;width:50.5%;background:var(--bg);transition:transform 1.5s cubic-bezier(.7,0,.2,1) .25s}
.mx-left{left:0;transform-origin:left}.mx-right{right:0;transform-origin:right}
.mx-l2 .mx-door{background:repeating-linear-gradient(90deg,#0000 0 26px,#0005 40px,#0000 54px),var(--bg)}
.mx-l3 .mx-door{background:radial-gradient(circle,#0000 11px,color-mix(in srgb,var(--g) 35%,#0000) 12px,#0000 13px) 0 0/44px 44px,var(--bg)}
.mx-l1.mx-cover .mx-left{width:100%;transform-origin:top}.mx-l1 .mx-right{display:none}
.mx-open .mx-l1 .mx-left{transform:translateY(-101%)}
.mx-open .mx-l2 .mx-left{transform:translateX(-101%)}.mx-open .mx-l2 .mx-right{transform:translateX(101%)}
.mx-open .mx-l3 .mx-left{transform:rotateY(-105deg)}.mx-open .mx-l3 .mx-right{transform:rotateY(105deg)}
.mx-card{position:relative;width:min(84vw,360px);min-height:min(68dvh,500px);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;padding:28px;text-align:center;color:var(--t);background:var(--bg);border:1px solid var(--g);border-radius:999px 999px 14px 14px;box-shadow:0 0 0 7px var(--bg),0 0 0 8px var(--g),0 30px 80px #0007;transition:opacity .6s,transform .9s}
.mx-open .mx-card{opacity:0;transform:scale(1.15)}
.mx-card h2{font-family:var(--font-shadi-script),'Great Vibes',cursive;font-size:clamp(38px,11vw,52px);line-height:1.3;background:linear-gradient(100deg,var(--g) 35%,#fff3c4 50%,var(--g) 65%);background-size:250% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:mx-shine 3.5s linear infinite}
.mx-small{font-size:11px;letter-spacing:.3em;text-transform:uppercase}
.mx-seal{width:92px;height:92px;border-radius:50%;cursor:pointer;font:600 20px Georgia,serif;color:#3d2a05;background:radial-gradient(circle at 35% 30%,#fff0b0,#d0a03c 55%,#80591a);box-shadow:0 8px 18px #0006,inset 0 0 0 5px #fff0b055;animation:mx-pulse 2s infinite}
.mx-dust,.mx-petal{position:fixed;top:-20px;z-index:50;pointer-events:none;width:5px;height:5px;border-radius:50%;background:var(--g);box-shadow:0 0 10px var(--g);animation:mx-fall linear infinite}
.mx-petal{width:13px;height:17px;border-radius:80% 0;background:linear-gradient(135deg,#ff9bb0,#a3163f);box-shadow:none}
@keyframes mx-fall{to{transform:translate(50px,110dvh) rotate(540deg)}}
@keyframes mx-shine{to{background-position:-250% 0}}
@keyframes mx-pulse{50%{transform:scale(1.08)}}
@media (prefers-reduced-motion:reduce){.mx-dust,.mx-petal{display:none}.mx *{animation:none!important;transition-duration:0s!important;transition-delay:0s!important}}
      `}</style>
    </div>
  );
}
