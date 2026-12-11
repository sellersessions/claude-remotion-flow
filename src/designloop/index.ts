// Separate entry point for the DesignLoop demo videos, so the main Root.tsx stays untouched.
// Render: npx remotion render src/designloop/index.ts DesignLoopChapter out.mp4 --props=<file>
import { registerRoot } from "remotion";
import { DesignLoopRoot } from "./Root";

registerRoot(DesignLoopRoot);
