// DesignLoop house wrapper: title card, the cut with camera moves, outro card, music bed, whoosh in.
// v2 (2026-12-10): boom removed at Danny's request; camera moves added from ./camera.tsx.
// Adapted from ../LoomWalkthrough.tsx. Colours are DesignLoop's own dark theme (app/globals.css).
import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { loadFont } from "@remotion/google-fonts/Inter";

import { FadeToBlack } from "../explainer-shared/components";
import {
  FPS,
  SFX_INTRO,
  SFX_INTRO_LEN_FRAMES,
  SFX_INTRO_VOLUME,
} from "../explainer-shared/constants";
import { BEDS } from "../explainer-shared/audio-beds";
import { CameraCut } from "./camera";

const { fontFamily: INTER } = loadFont();

// DesignLoop dark theme.
const BG = "#141414";
const PANEL = "#1c1c1c";
const LINE = "#2e2e2e";
const TEXT = "#eceae4";
const TEXT_DIM = "#a6a49b";

const INTRO_FRAMES = 90;
const OUTRO_FRAMES = 75;
const DUCK_RAMP = 15;

export const designLoopChapterSchema = z.object({
  video: z.string(),
  sourceMp4: z.string(),
  chapter: z.string(),
  title: z.string(),
  subtitle: z.string(),
  nextUp: z.string(),
  durationSeconds: z.number(),
  musicHigh: z.number(),
  musicDuck: z.number(),
});

type Props = z.infer<typeof designLoopChapterSchema>;

const Card: React.FC<{ eyebrow: string; title: string; sub: string }> = ({ eyebrow, title, sub }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rise = spring({ frame, fps, config: { damping: 200 } });
  const y = interpolate(rise, [0, 1], [24, 0]);
  return (
    <AbsoluteFill style={{ background: BG, fontFamily: `${INTER}, system-ui, sans-serif` }}>
      <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
        <div style={{ textAlign: "center", opacity: rise, transform: `translateY(${y}px)` }}>
          <div style={{ fontSize: 24, letterSpacing: "0.28em", textTransform: "uppercase", color: TEXT_DIM }}>
            DesignLoop &middot; {eyebrow}
          </div>
          <div style={{ width: 120, height: 2, background: LINE, margin: "32px auto" }} />
          <div style={{ fontSize: 96, fontWeight: 700, color: TEXT, letterSpacing: "-0.03em" }}>{title}</div>
          <div style={{ fontSize: 34, color: TEXT_DIM, marginTop: 24 }}>{sub}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const DesignLoopChapter: React.FC<Props> = ({
  video, sourceMp4, chapter, title, subtitle, nextUp, durationSeconds, musicHigh, musicDuck,
}) => {
  const body = Math.round(durationSeconds * FPS);
  const total = INTRO_FRAMES + body + OUTRO_FRAMES;
  const a = INTRO_FRAMES;
  const b = INTRO_FRAMES + body;
  const bed = (f: number) => {
    if (f < a - DUCK_RAMP) return musicHigh;
    if (f < a) return musicHigh + (musicDuck - musicHigh) * ((f - (a - DUCK_RAMP)) / DUCK_RAMP);
    if (f < b) return musicDuck;
    if (f < b + DUCK_RAMP) return musicDuck + (musicHigh - musicDuck) * ((f - b) / DUCK_RAMP);
    return musicHigh;
  };
  return (
    <AbsoluteFill style={{ backgroundColor: PANEL }}>
      <Sequence durationInFrames={total} name="music-bed">
        <Audio src={staticFile(BEDS.HOUSE_DEFAULT)} volume={bed} />
      </Sequence>
      <Sequence durationInFrames={SFX_INTRO_LEN_FRAMES} name="whoosh">
        <Audio src={staticFile(SFX_INTRO)} volume={SFX_INTRO_VOLUME} />
      </Sequence>
      <Sequence durationInFrames={INTRO_FRAMES} name="title-card">
        <Card eyebrow={chapter} title={title} sub={subtitle} />
      </Sequence>
      <Sequence from={a} durationInFrames={body} name="cut">
        <CameraCut src={staticFile(sourceMp4)} video={video} />
      </Sequence>
      <Sequence from={b} durationInFrames={OUTRO_FRAMES} name="outro-card">
        <Card eyebrow={chapter} title="DesignLoop" sub={nextUp} />
      </Sequence>
      <FadeToBlack visualEnd={total} />
    </AbsoluteFill>
  );
};

export const calculateMetadata: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: INTRO_FRAMES + Math.round(props.durationSeconds * FPS) + OUTRO_FRAMES,
  fps: FPS,
  width: 1672,
  height: 1080,
});
