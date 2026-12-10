// Astral Age Sprint: One Minute of Star Magic
// Entry program (program/v1): copies the pre-made stills sheet of the
// entry's own 60-second vertical video to the grader's output path.
// The video itself (video.mp4, 58.75 s, 1080x1920, H.264 + AAC) was built
// by this entry's own program: eight original AI-generated stills,
// animated with slow Ken Burns moves and crossfades in ffmpeg, with an
// original synth-pad soundtrack synthesized from sine oscillators.
// See build_video.sh in the build workspace and the session transcripts
// for the full build record.
import { copyFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const out = join(outDir, "entry.png");
copyFileSync(join(here, "keyframes.jpg"), out);
console.log(out);
