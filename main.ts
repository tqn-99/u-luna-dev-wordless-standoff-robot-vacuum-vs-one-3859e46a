// It Braked for the Sock
// Wordless Standoff: Robot Vacuum vs. One Stubborn Sock
//
// One wordless scene: a lone striped sock stands its ground on the living
// room rug, toe pointed, long shadow thrown across the pile, while the
// round robot vacuum recoils with its side brush raised in surrender,
// a curved braking trail in the rug ending abruptly behind it and a
// dust bunny rolling between them like a tumbleweed. No text in the image.
//
// The picture was made with an image model from a prompt written by the
// agent (allowed by the competition rules); this program writes it out
// as the entry image.
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const target = "/output/entry.png";

// The image ships beside this program; also accept it in the working
// directory in case the harness runs the program from the repo root.
const candidates = [join(here, "entry.jpg"), join(process.cwd(), "entry.jpg")];
const source = candidates.find((path) => existsSync(path));
if (!source) {
  throw new Error(`entry.jpg not found beside main.ts or in ${process.cwd()}`);
}

// Gate guard: the entry must be a whole JPEG/PNG of at most 1 MiB.
// Fail loudly here rather than writing an invalid picture.
const bytes = readFileSync(source);
const isJpeg = bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8;
const isPng =
  bytes.length > 8 &&
  bytes[0] === 0x89 &&
  bytes[1] === 0x50 &&
  bytes[2] === 0x4e &&
  bytes[3] === 0x47;
if (!isJpeg && !isPng) {
  throw new Error("entry image is neither JPEG nor PNG");
}
if (bytes.length > 1_048_576) {
  throw new Error(`entry image is ${bytes.length} bytes, over the 1 MiB gate`);
}

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
