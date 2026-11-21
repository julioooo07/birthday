import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue } from "motion/react";
import "./Pets.css";

/* ----------------------------------------------------------------------
   Allie (shih tzu) and Tsuki (domestic shorthair mix) playing around the page.
   They run in from the sides, wander, chase each other, play, and nap.
   Tap one to see its name. Change their colors in Pets.css (the --dog-* and
   --cat-* variables at the top) to match the real ones.
---------------------------------------------------------------------- */

function DogSprite() {
  return (
    <svg viewBox="0 0 170 120" aria-hidden="true">
      <ellipse className="pet-shadow" cx="84" cy="113" rx="52" ry="5" />
      <g className="pet-sprite">
        {/* tail, curled up over the back */}
        <g className="dog-tail">
          <path className="pet-fur" d="M40 64 C14 66 8 36 26 30 C34 28 40 34 35 42 C31 48 38 54 46 58 Z" />
          <path className="pet-patch" d="M26 30 C34 28 40 34 35 42 C30 38 27 36 22 38 C21 34 23 31 26 30 Z" />
        </g>

        {/* legs (they swing when she walks) */}
        <g className="pet-leg leg-a">
          <rect className="pet-fur-shade" x="46" y="80" width="14" height="30" rx="7" />
          <ellipse className="pet-fur-shade" cx="53" cy="109" rx="9" ry="4.5" />
        </g>
        <g className="pet-leg leg-b">
          <rect className="pet-fur" x="64" y="80" width="14" height="30" rx="7" />
          <ellipse className="pet-fur" cx="71" cy="109" rx="9" ry="4.5" />
        </g>
        <g className="pet-leg leg-b">
          <rect className="pet-fur-shade" x="98" y="80" width="14" height="30" rx="7" />
          <ellipse className="pet-fur-shade" cx="105" cy="109" rx="9" ry="4.5" />
        </g>
        <g className="pet-leg leg-a">
          <rect className="pet-fur" x="114" y="80" width="14" height="30" rx="7" />
          <ellipse className="pet-fur" cx="121" cy="109" rx="9" ry="4.5" />
        </g>

        {/* fluffy body */}
        <ellipse className="pet-fur" cx="78" cy="68" rx="46" ry="26" />
        <path className="pet-patch" d="M36 58 C50 38 100 36 116 54 C100 50 62 52 36 58 Z" />
        {[44, 53, 62, 71, 80, 89, 98, 107, 115].map((cx) => (
          <circle key={cx} className="pet-fur pet-fringe" cx={cx} cy={85 - Math.abs(cx - 78) * 0.05} r="6.4" />
        ))}

        {/* head */}
        <g className="dog-head">
          <circle className="pet-fur" cx="128" cy="50" r="22" />
          <path className="pet-patch" d="M108 46 C108 28 134 24 148 38 C138 38 122 40 108 46 Z" />
          <ellipse className="pet-fur-light" cx="144" cy="58" rx="12" ry="9.5" />
          <circle className="pet-fur" cx="138" cy="70" r="5" />
          <circle className="pet-fur" cx="146" cy="70" r="5.5" />
          <circle className="pet-fur" cx="153" cy="66" r="4.5" />
          <ellipse className="pet-skin" cx="152" cy="53" rx="4.6" ry="3.7" />
          <circle fill="#fff" opacity="0.7" cx="150.6" cy="51.6" r="1" />
          <g className="pet-eye-open">
            <circle className="pet-skin" cx="138" cy="46" r="3.8" />
            <circle fill="#fff" cx="139.2" cy="44.6" r="1.2" />
          </g>
          <path className="pet-eye-closed pet-line" d="M134 47 Q138 50.5 142 47" />
          <path className="pet-line" d="M146 64 Q151 67 155 62" />
          <path className="pet-tongue" d="M149 65.5 q1.5 9 5.5 2 z" />
          {/* topknot with a bow */}
          <path className="pet-fur" d="M122 30 C116 16 124 8 130 20 C134 10 143 14 136 30 Z" />
          <path className="pet-bow" d="M129 26 L117 19 L117 33 Z M129 26 L141 19 L141 33 Z" />
          <circle className="pet-bow-knot" cx="129" cy="26" r="3.4" />
          {/* floppy ear */}
          <g className="dog-ear">
            <path className="pet-patch" d="M112 38 C92 40 88 70 102 80 C112 74 116 56 116 42 Z" />
            <path className="pet-fur-shade" opacity="0.35" d="M108 50 C98 54 98 68 104 74 C108 68 110 60 108 50 Z" />
          </g>
        </g>
      </g>
    </svg>
  );
}

function CatSprite() {
  return (
    <svg viewBox="0 0 160 120" aria-hidden="true">
      <ellipse className="pet-shadow" cx="78" cy="113" rx="44" ry="5" />
      <g className="pet-sprite">
        {/* striped tail */}
        <g className="cat-tail">
          <path className="pet-tail-base" d="M38 72 C10 74 4 42 22 28" />
          <path className="pet-tail-rings" d="M38 72 C10 74 4 42 22 28" />
          <circle className="pet-dark" cx="22" cy="28" r="4.6" />
        </g>

        {/* legs with white socks */}
        <g className="pet-leg leg-a">
          <rect className="pet-fur" x="42" y="82" width="9" height="28" rx="4.5" />
          <rect className="pet-white" x="42" y="98" width="9" height="12" rx="4.5" />
        </g>
        <g className="pet-leg leg-b">
          <rect className="pet-fur-shade" x="56" y="82" width="9" height="28" rx="4.5" />
          <rect className="pet-white" x="56" y="98" width="9" height="12" rx="4.5" />
        </g>
        <g className="pet-leg leg-b">
          <rect className="pet-fur-shade" x="94" y="82" width="9" height="28" rx="4.5" />
          <rect className="pet-white" x="94" y="98" width="9" height="12" rx="4.5" />
        </g>
        <g className="pet-leg leg-a">
          <rect className="pet-fur" x="106" y="82" width="9" height="28" rx="4.5" />
          <rect className="pet-white" x="106" y="98" width="9" height="12" rx="4.5" />
        </g>

        {/* body */}
        <ellipse className="pet-fur" cx="72" cy="72" rx="40" ry="19" />
        <ellipse className="pet-white" cx="80" cy="83" rx="30" ry="9" />
        <path className="pet-stripe" d="M48 58 q5 7 1 15 M58 54 q5 8 1 17 M68 53 q5 9 1 18 M78 53 q5 9 1 18 M88 55 q5 8 1 16" />

        {/* head */}
        <g className="cat-head">
          <path className="pet-fur" d="M104 44 L102 24 L118 38 Z" />
          <path className="pet-pink" d="M106 41 L105 30 L114 38 Z" />
          <path className="pet-fur" d="M122 38 L136 24 L135 46 Z" />
          <path className="pet-pink" d="M125 39 L132 31 L131 43 Z" />
          <circle className="pet-fur" cx="118" cy="55" r="18" />
          <path className="pet-stripe" d="M111 40 v7 M118 38 v9 M125 40 v7" />
          <ellipse className="pet-white" cx="129" cy="62" rx="9.5" ry="8" />
          <g className="pet-eye-open">
            <ellipse className="pet-eye" cx="126" cy="52" rx="3.6" ry="4.6" />
            <ellipse className="pet-skin" cx="126.6" cy="52" rx="1.3" ry="3.6" />
            <circle fill="#fff" cx="127.4" cy="50.2" r="1" />
          </g>
          <path className="pet-eye-closed pet-line" d="M122 53 Q126 56.5 130 53" />
          <path className="pet-pink" d="M133 58 h5.5 l-2.75 3.6 z" />
          <path className="pet-line" d="M135.7 61.6 q-2.2 3.4 -5.4 1.8 M135.7 61.6 q2.2 3.4 5.4 1.8" />
          <path className="pet-whisker" d="M131 63 L152 59 M131 65 L152 67 M131 61 L150 52" />
        </g>
      </g>
    </svg>
  );
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

export default function Pets() {
  const dogX = useMotionValue(-400);
  const catX = useMotionValue(4000);
  const [dog, setDog] = useState({ mode: "idle", dir: 1 });
  const [cat, setCat] = useState({ mode: "idle", dir: -1 });
  const [say, setSay] = useState({ dog: false, cat: false });
  const dogEl = useRef(null);
  const catEl = useRef(null);
  const bubbles = useRef({});

  const speak = (who, ms = 2600) => {
    clearTimeout(bubbles.current[who]);
    setSay((s) => ({ ...s, [who]: true }));
    bubbles.current[who] = setTimeout(() => setSay((s) => ({ ...s, [who]: false })), ms);
  };

  useEffect(() => {
    let alive = true;
    const P = {
      dog: { x: dogX, set: setDog, el: dogEl, ctl: null },
      cat: { x: catX, set: setCat, el: catEl, ctl: null },
    };
    const setMode = (p, mode, dir) => {
      if (alive) p.set((s) => ({ mode, dir: dir ?? s.dir }));
    };
    const width = (p) => p.el.current?.offsetWidth || 110;
    const span = (p) => ({ min: 10, max: Math.max(10, window.innerWidth - width(p) - 10) });
    const clamp = (p, v) => Math.min(Math.max(v, span(p).min), span(p).max);

    const walkTo = (p, target, speed, mode = "walk") =>
      new Promise((resolve) => {
        const from = p.x.get();
        const dist = Math.abs(target - from);
        if (dist < 6 || !alive) {
          resolve();
          return;
        }
        setMode(p, mode, target > from ? 1 : -1);
        p.ctl = animate(p.x, target, { duration: dist / speed, ease: "linear", onComplete: resolve });
      });
    const rest = async (p, mode, ms) => {
      setMode(p, mode);
      await sleep(ms);
    };
    const faceEachOther = (mode) => {
      const dogLeft = P.dog.x.get() < P.cat.x.get();
      setMode(P.dog, mode, dogLeft ? 1 : -1);
      setMode(P.cat, mode, dogLeft ? -1 : 1);
    };

    // each one strolls somewhere on its own
    const wander = async (p) => {
      const { min, max } = span(p);
      await walkTo(p, rand(min, max), rand(55, 95));
      await rest(p, pick(["sit", "idle", "idle"]), rand(1500, 3800));
    };

    // Tsuki dashes across the screen and Allie runs after her, then they play
    const chase = async () => {
      const goRight = P.dog.x.get() < P.cat.x.get(); // Tsuki runs away from Allie
      const catTarget = goRight ? span(P.cat).max : span(P.cat).min;
      const dogTarget = clamp(P.dog, goRight ? catTarget - 110 : catTarget + 110);
      const a = walkTo(P.cat, catTarget, rand(210, 260), "run");
      await sleep(450);
      const b = walkTo(P.dog, dogTarget, rand(190, 240), "run");
      await Promise.all([a, b]);
      if (!alive) return;
      faceEachOther("play");
      await sleep(2400);
    };

    // they walk up to each other and play
    const meet = async () => {
      const mid = window.innerWidth * rand(0.3, 0.7);
      const dogLeft = P.dog.x.get() < P.cat.x.get();
      const leftSlot = mid - 70;
      const rightSlot = mid + 30;
      await Promise.all([
        walkTo(P.dog, clamp(P.dog, dogLeft ? leftSlot : rightSlot), 80),
        walkTo(P.cat, clamp(P.cat, dogLeft ? rightSlot : leftSlot), 80),
      ]);
      if (!alive) return;
      faceEachOther("play");
      await sleep(2600);
    };

    // they curl up next to each other
    const nap = async () => {
      const mid = window.innerWidth * rand(0.25, 0.75);
      const dogLeft = P.dog.x.get() < P.cat.x.get();
      await Promise.all([
        walkTo(P.dog, clamp(P.dog, dogLeft ? mid - 80 : mid + 20), 75),
        walkTo(P.cat, clamp(P.cat, dogLeft ? mid + 20 : mid - 80), 75),
      ]);
      if (!alive) return;
      faceEachOther("sleep");
      await sleep(rand(6500, 9000));
    };

    (async () => {
      // they run in from the two sides of the screen
      const vw = window.innerWidth;
      P.dog.x.set(-width(P.dog) - 20);
      P.cat.x.set(vw + 20);
      await sleep(500);
      await Promise.all([walkTo(P.dog, vw * 0.22, 120, "run"), walkTo(P.cat, vw * 0.66, 130, "run")]);
      if (!alive) return;
      faceEachOther("play");
      speak("dog", 3200);
      speak("cat", 3200);
      await sleep(3000);

      while (alive) {
        const r = Math.random();
        if (r < 0.34) await Promise.all([wander(P.dog), wander(P.cat)]);
        else if (r < 0.62) await chase();
        else if (r < 0.82) await meet();
        else await nap();
        if (!alive) break;
        setMode(P.dog, "idle");
        setMode(P.cat, "idle");
        await sleep(rand(900, 2200));
      }
    })();

    const timers = bubbles.current;
    return () => {
      alive = false;
      P.dog.ctl?.stop();
      P.cat.ctl?.stop();
      Object.values(timers).forEach(clearTimeout);
    };
  }, [dogX, catX]);

  const renderPet = (who, state, x, ref, Sprite, label, hello) => (
    <motion.div
      ref={ref}
      className={`pet pet-${who} is-${state.mode}`}
      style={{ x }}
      onClick={() => speak(who)}
      role="img"
      aria-label={label}
    >
      <AnimatePresence>
        {say[who] && (
          <motion.span
            className="pet-bubble"
            initial={{ opacity: 0, y: 8, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 380, damping: 22 }}
          >
            {hello}
          </motion.span>
        )}
      </AnimatePresence>
      {state.mode === "sleep" && (
        <span className="pet-zzz" aria-hidden="true">
          <i>z</i>
          <i>z</i>
          <i>z</i>
        </span>
      )}
      <div className="pet-flip" style={{ transform: `scaleX(${state.dir})` }}>
        <Sprite />
      </div>
    </motion.div>
  );

  return (
    <div className="pets">
      {renderPet("dog", dog, dogX, dogEl, DogSprite, "Allie the shih tzu", "Woof! I'm Allie \u2665")}
      {renderPet("cat", cat, catX, catEl, CatSprite, "Tsuki the cat", "Meow~ I'm Tsuki \u2665")}
    </div>
  );
}