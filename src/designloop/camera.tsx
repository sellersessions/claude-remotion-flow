// Camera moves for the DesignLoop chapter videos, one config per video, picked by the `video` prop.
// All positions are in the cut's own pixels (1672 x 1080); times are seconds into the cut.
// Six techniques: slow push-in, eased glide, spotlight, follow-pan, blurred cutaway, before-and-after inset.
import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  OffthreadVideo,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const W = 1672;
const H = 1080;
const EASE = Easing.bezier(0.65, 0, 0.35, 1);

type Shot = { t: number; x: number; y: number; s: number };
type SpotBox = { x: number; y: number; w: number; h: number; from: number; to: number };
type Overlay = { from: number; to: number; ramp: number; img: string };

export type CameraConfig = {
  shots: Shot[]; // keyframes: the camera arrives at each state at time t and eases between them
  spots: SpotBox[];
  cutaway?: Overlay & { width: number }; // blurred cutaway with a floating still card
  inset?: Overlay & { label: string }; // before-and-after inset, bottom left
};

// Video two, chapter 4, Fix a fault. The banked sample v2 values, unchanged.
const VIDEO2_SHOTS: Shot[] = [
  { t: 0.0, x: 1094, y: 580, s: 1.0 },
  { t: 6.4, x: 1060, y: 470, s: 1.55 }, // 1. slow push-in on the floating dropper
  { t: 7.4, x: 1365, y: 560, s: 1.4 }, // 2. eased glide across to Loop AI
  { t: 13.7, x: 1365, y: 520, s: 1.5 },
  { t: 14.7, x: 1350, y: 346, s: 2.0 }, // 3. spotlight on the verdict
  { t: 20.4, x: 1350, y: 360, s: 2.0 },
  { t: 22.4, x: 1350, y: 666, s: 1.7 }, // 4. follow-pan down to the repair prompt
  { t: 25.0, x: 1350, y: 666, s: 1.7 },
  { t: 26.6, x: 1150, y: 820, s: 1.3 }, // follow the send to the prompt box
  { t: 29.0, x: 1150, y: 820, s: 1.3 },
  { t: 29.8, x: 836, y: 540, s: 1.0 }, // 5. wide under the blurred cutaway
  { t: 34.0, x: 1094, y: 580, s: 1.0 },
  { t: 42.0, x: 1094, y: 580, s: 1.3 }, // 6. slow push-in on the fixed image
];

const VIDEO2: CameraConfig = {
  shots: VIDEO2_SHOTS,
  spots: [
    { x: 1130, y: 232, w: 440, h: 230, from: 14.5, to: 20.4 },
    { x: 1146, y: 528, w: 400, h: 276, from: 22.9, to: 25.0 },
  ],
  cutaway: { from: 29.3, to: 34.0, ramp: 0.5, img: "assets/designloop/verdict.png", width: 880 },
  inset: { from: 35.0, to: 41.6, ramp: 0.6, img: "assets/designloop/before.png", label: "Before" },
};

// Video four, chapter 1, Plan the pictures. Mapped from designloop-video4-hq.mp4 frames.
const VIDEO4: CameraConfig = {
  shots: [
    { t: 0.0, x: 836, y: 540, s: 1.0 },
    { t: 6.0, x: 836, y: 470, s: 1.3 }, // 1. slow push-in on Your project
    { t: 7.8, x: 560, y: 360, s: 1.6 }, // 2. eased glide to the five steps
    { t: 11.4, x: 560, y: 360, s: 1.6 },
    { t: 12.8, x: 836, y: 560, s: 1.3 }, // the pile
    { t: 16.8, x: 836, y: 560, s: 1.35 },
    { t: 18.4, x: 836, y: 760, s: 1.55 }, // 4. follow-pan down to the notes
    { t: 21.6, x: 836, y: 760, s: 1.55 },
    { t: 23.2, x: 836, y: 520, s: 1.3 }, // the brief
    { t: 26.8, x: 836, y: 540, s: 1.35 },
    { t: 28.4, x: 836, y: 600, s: 1.5 }, // look to aim for, never show
    { t: 33.2, x: 836, y: 600, s: 1.5 },
    { t: 34.8, x: 836, y: 640, s: 1.35 }, // the plan for each picture
    { t: 39.8, x: 836, y: 680, s: 1.45 },
    { t: 41.2, x: 836, y: 560, s: 1.15 }, // the shot list
    { t: 46.2, x: 836, y: 560, s: 1.25 },
    { t: 47.4, x: 836, y: 540, s: 1.0 }, // 5. wide under the blurred cutaway
    { t: 51.4, x: 836, y: 540, s: 1.0 },
    { t: 58.4, x: 836, y: 560, s: 1.25 }, // 1. slow push-in to the end
  ],
  spots: [
    { x: 22, y: 240, w: 610, h: 56, from: 7.8, to: 11.4 }, // 3. the five steps
    { x: 394, y: 780, w: 880, h: 152, from: 18.6, to: 21.6 }, // your notes
    { x: 394, y: 446, w: 880, h: 310, from: 28.6, to: 33.2 }, // look to aim for, never show
    { x: 566, y: 704, w: 390, h: 66, from: 36.0, to: 39.8 }, // polish, rebuild, replace
  ],
  cutaway: { from: 47.0, to: 51.0, ramp: 0.5, img: "assets/designloop/video4-prompt.png", width: 880 },
};

// Video one, chapter 2, Make the pictures. Mapped from designloop-video1-hq.mp4 frames.
const VIDEO1: CameraConfig = {
  shots: [
    { t: 0.0, x: 836, y: 540, s: 1.0 },
    { t: 1.4, x: 420, y: 480, s: 1.45 }, // 1. push-in on the model settings
    { t: 4.8, x: 420, y: 480, s: 1.5 },
    { t: 6.0, x: 1240, y: 560, s: 1.3 }, // 2. eased glide to Loop AI
    { t: 12.0, x: 1240, y: 520, s: 1.35 },
    { t: 16.4, x: 1320, y: 480, s: 1.5 }, // the three prompts
    { t: 19.4, x: 1320, y: 520, s: 1.5 },
    { t: 21.8, x: 440, y: 560, s: 1.5 }, // 4. follow the prompt to the prompt box
    { t: 26.4, x: 440, y: 560, s: 1.5 },
    { t: 27.8, x: 836, y: 540, s: 1.0 }, // 5. wide while it generates and under the cutaway
    { t: 32.6, x: 836, y: 540, s: 1.0 },
    { t: 33.6, x: 1240, y: 540, s: 1.3 }, // back to Loop AI, prompt two
    { t: 36.6, x: 1240, y: 540, s: 1.3 },
    { t: 37.6, x: 836, y: 540, s: 1.0 },
    { t: 39.4, x: 1240, y: 540, s: 1.3 }, // prompt three
    { t: 42.4, x: 1240, y: 540, s: 1.3 },
    { t: 43.6, x: 1094, y: 582, s: 1.25 }, // image two
    { t: 45.0, x: 836, y: 540, s: 1.0 },
    { t: 47.6, x: 1094, y: 582, s: 1.1 },
    { t: 53.3, x: 1094, y: 582, s: 1.3 }, // 1. slow push-in on image three
  ],
  spots: [
    { x: 14, y: 232, w: 504, h: 500, from: 1.4, to: 5.0 }, // Seedream, square, 1K
    { x: 1146, y: 214, w: 404, h: 586, from: 16.6, to: 19.2 }, // the prompts Loop AI wrote
    { x: 14, y: 402, w: 498, h: 306, from: 23.2, to: 26.4 }, // prompt one in the prompt box
  ],
  cutaway: { from: 29.4, to: 32.6, ramp: 0.5, img: "assets/designloop/video1-image-one.png", width: 620 },
  inset: { from: 47.8, to: 53.0, ramp: 0.6, img: "assets/designloop/video1-before.png", label: "Before" },
};

// Video three, chapter 3, Review them. Mapped from designloop-video3-hq.mp4 frames.
const VIDEO3: CameraConfig = {
  shots: [
    { t: 0.0, x: 836, y: 540, s: 1.0 },
    { t: 2.4, x: 1100, y: 480, s: 1.3 }, // 1. push-in towards See full preview
    { t: 4.0, x: 1100, y: 480, s: 1.3 },
    { t: 5.0, x: 643, y: 540, s: 1.3 }, // 2. eased glide to the versions on the left
    { t: 10.4, x: 643, y: 560, s: 1.3 },
    { t: 11.4, x: 624, y: 600, s: 1.45 }, // the slider on the picture
    { t: 17.0, x: 624, y: 600, s: 1.45 },
    { t: 18.0, x: 640, y: 600, s: 1.3 }, // switch
    { t: 22.2, x: 640, y: 600, s: 1.3 },
    { t: 23.2, x: 680, y: 720, s: 1.4 }, // 4. follow down to Show Reference
    { t: 27.0, x: 760, y: 780, s: 1.45 }, // the shortcuts button
    { t: 28.4, x: 760, y: 780, s: 1.45 },
    { t: 29.4, x: 836, y: 540, s: 1.0 }, // 5. wide under the blurred cutaway
    { t: 34.0, x: 836, y: 606, s: 1.0 },
    { t: 38.4, x: 836, y: 606, s: 1.15 }, // 1. slow push-in on the full-size picture
    { t: 39.2, x: 643, y: 600, s: 1.25 }, // compare all
    { t: 42.4, x: 643, y: 600, s: 1.25 },
    { t: 43.4, x: 1114, y: 420, s: 1.45 }, // 2. glide to the actions
    { t: 48.6, x: 1114, y: 420, s: 1.45 },
    { t: 49.6, x: 836, y: 540, s: 1.0 },
    { t: 55.6, x: 1090, y: 618, s: 1.25 }, // 1. slow push-in on the canvas
  ],
  spots: [
    { x: 1394, y: 302, w: 216, h: 70, from: 2.2, to: 4.2 }, // See full preview
    { x: 22, y: 210, w: 112, h: 276, from: 5.2, to: 10.4 }, // reference and every version
    { x: 626, y: 934, w: 168, h: 60, from: 23.4, to: 26.8 }, // Show Reference
    { x: 1124, y: 216, w: 518, h: 96, from: 43.6, to: 48.8 }, // reference, edit, Loop AI, download
  ],
  cutaway: { from: 28.8, to: 33.2, ramp: 0.5, img: "assets/designloop/video3-shortcuts.png", width: 560 },
  inset: { from: 49.6, to: 55.4, ramp: 0.6, img: "assets/designloop/video3-before.png", label: "Before" },
};

// Video five, chapter 5, Keep and compare. Mapped from designloop-video5-hq.mp4 frames.
// The blurred address chip sits at about x 370 to 640, y 240 to 292: no zoom is centred on it.
const VIDEO5: CameraConfig = {
  shots: [
    { t: 0.0, x: 836, y: 540, s: 1.0 },
    { t: 6.4, x: 836, y: 640, s: 1.15 }, // 1. slow push-in on the Gallery
    { t: 7.4, x: 1070, y: 420, s: 1.35 }, // 2. eased glide to the projects
    { t: 12.6, x: 1070, y: 420, s: 1.35 },
    { t: 13.8, x: 900, y: 560, s: 1.15 }, // the list view
    { t: 17.8, x: 900, y: 560, s: 1.2 },
    { t: 18.8, x: 625, y: 593, s: 1.3 }, // the large view
    { t: 26.0, x: 625, y: 593, s: 1.35 },
    { t: 27.2, x: 560, y: 560, s: 1.3 }, // 4. pan left towards the reference strip
    { t: 35.6, x: 560, y: 560, s: 1.3 },
    { t: 36.6, x: 836, y: 540, s: 1.0 },
    { t: 39.4, x: 625, y: 593, s: 1.3 }, // the clean studio shot
    { t: 43.0, x: 625, y: 593, s: 1.3 },
    { t: 44.4, x: 625, y: 588, s: 1.4 }, // the bestseller reference
    { t: 51.4, x: 625, y: 588, s: 1.45 },
    { t: 52.6, x: 625, y: 593, s: 1.15 }, // room for the before inset
    { t: 61.0, x: 625, y: 593, s: 1.2 },
    { t: 62.2, x: 836, y: 540, s: 1.05 },
    { t: 69.4, x: 836, y: 540, s: 1.0 }, // 5. wide under the blurred cutaway
    { t: 73.8, x: 836, y: 540, s: 1.0 },
    { t: 78.3, x: 836, y: 660, s: 1.15 }, // 1. slow push-in on the Gallery to close
  ],
  spots: [
    { x: 650, y: 232, w: 842, h: 68, from: 7.6, to: 12.6 }, // one click per project
    { x: 176, y: 452, w: 1464, h: 60, from: 13.8, to: 17.8 }, // name, date, model and shape
    { x: 16, y: 206, w: 124, h: 700, from: 27.6, to: 35.4 }, // made from this reference
  ],
  cutaway: { from: 69.8, to: 73.8, ramp: 0.5, img: "assets/designloop/video5-premium.png", width: 600 },
  inset: { from: 52.8, to: 56.0, ramp: 0.5, img: "assets/designloop/video5-before.png", label: "Before" },
};

export const CAMERAS: Record<string, CameraConfig> = {
  video2: VIDEO2,
  video4: VIDEO4,
  video1: VIDEO1,
  video3: VIDEO3,
  video5: VIDEO5,
};

const camAt = (SHOTS: Shot[], sec: number) => {
  const i = SHOTS.findIndex((k) => k.t > sec);
  if (i === -1) return SHOTS[SHOTS.length - 1];
  if (i === 0) return SHOTS[0];
  const a = SHOTS[i - 1];
  const b = SHOTS[i];
  const p = EASE((sec - a.t) / (b.t - a.t));
  return { t: sec, x: a.x + (b.x - a.x) * p, y: a.y + (b.y - a.y) * p, s: a.s + (b.s - a.s) * p };
};

// Fade 0 to 1 over `ramp` seconds at both ends of a window.
const win = (sec: number, from: number, to: number, ramp = 0.4) =>
  interpolate(sec, [from, from + ramp, to - ramp, to], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE,
  });

// Spotlight: dims everything outside a rounded box. Lives inside the camera layer so it moves with the picture.
const Spot: React.FC<{ x: number; y: number; w: number; h: number; o: number }> = ({ x, y, w, h, o }) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width: w,
      height: h,
      borderRadius: 14,
      boxShadow: `0 0 0 4000px rgba(0,0,0,${0.5 * o})`,
      outline: `2px solid rgba(236,234,228,${0.35 * o})`,
    }}
  />
);

export const CameraCut: React.FC<{ src: string; video: string }> = ({ src, video }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const cam = CAMERAS[video];
  if (!cam) throw new Error(`No camera config for ${video}`);

  const c = camAt(cam.shots, sec);
  const s = c.s;
  // Keep the picture edge off screen.
  const cx = Math.min(Math.max(c.x, W / (2 * s)), W - W / (2 * s));
  const cy = Math.min(Math.max(c.y, H / (2 * s)), H - H / (2 * s));
  // A breath of hand-held drift, a few pixels only, hidden at full width.
  const drift = s > 1.01 ? 1 : 0;
  const dx = drift * 3 * Math.sin(frame / 41);
  const dy = drift * 2 * Math.sin(frame / 57);
  const tx = W / 2 - s * cx + dx;
  const ty = H / 2 - s * cy + dy;

  const cut = cam.cutaway ? win(sec, cam.cutaway.from, cam.cutaway.to, cam.cutaway.ramp) : 0; // 5. blurred cutaway
  const pip = cam.inset ? win(sec, cam.inset.from, cam.inset.to, cam.inset.ramp) : 0; // 6. before-and-after inset

  return (
    <AbsoluteFill style={{ overflow: "hidden", backgroundColor: "#141414" }}>
      <div
        style={{
          position: "absolute",
          width: W,
          height: H,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
          filter: cut > 0 ? `blur(${14 * cut}px) brightness(${1 - 0.45 * cut})` : undefined,
        }}
      >
        <OffthreadVideo src={src} style={{ width: W, height: H }} />
        {cam.spots.map((b, i) => (
          <Spot key={i} x={b.x} y={b.y} w={b.w} h={b.h} o={win(sec, b.from, b.to)} />
        ))}
      </div>

      {cam.cutaway && cut > 0 ? (
        <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
          <Img
            src={staticFile(cam.cutaway.img)}
            style={{
              width: cam.cutaway.width,
              borderRadius: 18,
              border: "1px solid #2e2e2e",
              boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
              opacity: cut,
              transform: `translateY(${(1 - cut) * 30}px) scale(${0.96 + 0.04 * cut})`,
            }}
          />
        </AbsoluteFill>
      ) : null}

      {cam.inset && pip > 0 ? (
        <div
          style={{
            position: "absolute",
            left: 48,
            bottom: 48,
            width: 380,
            opacity: pip,
            transform: `translateX(${(1 - pip) * -40}px)`,
          }}
        >
          <Img
            src={staticFile(cam.inset.img)}
            style={{
              width: 380,
              height: 380,
              borderRadius: 16,
              border: "1px solid #2e2e2e",
              boxShadow: "0 24px 60px rgba(0,0,0,0.55)",
              display: "block",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 14,
              top: 14,
              padding: "6px 14px",
              borderRadius: 999,
              background: "rgba(20,20,20,0.85)",
              color: "#eceae4",
              fontFamily: "Inter, system-ui, sans-serif",
              fontSize: 22,
              letterSpacing: "0.08em",
            }}
          >
            {cam.inset.label}
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
