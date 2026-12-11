import React from "react";
import { Composition } from "remotion";
import { DesignLoopChapter, designLoopChapterSchema, calculateMetadata } from "./DesignLoopChapter";

export const DesignLoopRoot: React.FC = () => (
  <Composition
    id="DesignLoopChapter"
    component={DesignLoopChapter}
    calculateMetadata={calculateMetadata}
    durationInFrames={30 * 60}
    fps={30}
    width={1672}
    height={1080}
    schema={designLoopChapterSchema}
    defaultProps={{
      video: "video2",
      sourceMp4: "assets/designloop/designloop-video2-hq.mp4",
      chapter: "Chapter 4",
      title: "Fix a fault",
      subtitle: "Loop AI spots what went wrong, and repairs it",
      nextUp: "Next: keep and compare in the Gallery",
      durationSeconds: 43.5,
      musicHigh: 0.24,
      musicDuck: 0.04,
    }}
  />
);
