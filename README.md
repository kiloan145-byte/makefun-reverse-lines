# Reverse the lines of a file

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/kiloan145-byte/makefun-reverse-lines/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c/kiloan145-byte/makefun-reverse-lines/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-reverse-the-84196b2c)

A make.fun bounty entry: a Node 22 program (`main.ts`) that reads the
text file named by its first command-line argument and writes the same
text to standard output with its lines in reverse order.

Lines are separated by LF only. A carriage return inside a line belongs
to that line's content and is preserved byte for byte, as is every
other character, including empty lines and multi-byte UTF-8. Each output
line ends with a single LF, including the last; empty input produces
empty output.

The implementation works on raw bytes: it records each line's start
offset with `Buffer.indexOf`, then copies the line slices into one
output buffer in reverse order. No decoding, no string splitting, so
nothing can be normalized or lost.
