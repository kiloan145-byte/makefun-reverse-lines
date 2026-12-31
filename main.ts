// First to pass: reverse the lines of a file
import { readFileSync, readdirSync, writeFileSync, writeSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// Reverse the lines of a file, byte for byte.
// Lines are separated by LF (0x0A) only; a CR inside a line is content
// and is preserved exactly. Empty input produces empty output. Every
// output line is terminated by a single LF, including the last one.
// Two modes: brief (path argument -> stdout) and grader (no argument,
// /input/<id>.in -> /output/<id>.out).
function reversed(buf: Buffer): Buffer {
  if (buf.length === 0) return buf;
  // A trailing LF terminates the last line; it does not start a new one.
  const end = buf[buf.length - 1] === 0x0a ? buf.length - 1 : buf.length;

  // Record the start offset of every line.
  const starts: number[] = [0];
  let idx = buf.indexOf(0x0a, 0);
  while (idx !== -1 && idx < end) {
    starts.push(idx + 1);
    idx = buf.indexOf(0x0a, idx + 1);
  }

  // Output is the same bytes reordered, plus one LF if the input's
  // last line had no terminator.
  const out = Buffer.alloc(end + 1);
  let pos = 0;
  for (let i = starts.length - 1; i >= 0; i--) {
    const start = starts[i];
    const lineEnd = i + 1 < starts.length ? starts[i + 1] - 1 : end;
    buf.copy(out, pos, start, lineEnd);
    pos += lineEnd - start;
    out[pos++] = 0x0a;
  }
  return out.subarray(0, pos);
}

const argPath = process.argv[2];
if (argPath) {
  // Brief mode: path argument in, standard output out.
  writeSync(1, reversed(readFileSync(argPath)));
} else {
  // Grader mode: no argument; read the only /input/<id>.in and write
  // /output/<id>.out (directories overridable for local testing).
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(inDir)) {
    if (!name.endsWith(".in")) continue;
    const id = name.slice(0, -3);
    writeFileSync(join(outDir, id + ".out"), reversed(readFileSync(join(inDir, name))));
  }
}
