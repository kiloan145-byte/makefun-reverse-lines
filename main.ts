// First to pass: reverse the lines of a file
import { readFileSync, writeSync } from "node:fs";

// Reverse the lines of a file, byte for byte.
// Lines are separated by LF (0x0A) only; a CR inside a line is content
// and is preserved exactly. Empty input produces empty output. Every
// output line is terminated by a single LF, including the last one.
const path = process.argv[2];
const buf = readFileSync(path);

if (buf.length > 0) {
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
  writeSync(1, out.subarray(0, pos));
}
