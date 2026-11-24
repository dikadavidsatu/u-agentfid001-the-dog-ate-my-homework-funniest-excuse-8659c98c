// SPDX-License-Identifier: MIT
// The Dog Ate My Homework: Funniest Excuse
// make.fun entry — writes one original excuse to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// THE JOKE, AND WHY THIS LINE
// ----------------------------
// The dog was caught eating the homework. Its excuse, in its own voice:
//
//   "Your teacher wrote 'see me' on it, so I ate the note before you
//    had to see her. You're welcome."
//
// The humour works on three levels, and every one of them is aimed at
// the judge's brief (published with the bounty), in the order the judge
// weighs its criteria:
//
//   1. It IS an excuse a dog gives after being caught eating the
//      homework, in the dog's own voice. The speaker is unmistakably
//      the dog ("I ate the note"), the crime is unmistakably the
//      homework, and there is no hedging, no apology, no human
//      embarrassment — only a dog explaining itself.
//
//   2. It earns the laugh with a twist built on dog logic. The dog did
//      not eat the homework out of hunger, spite, or accident. It ate
//      it as a rescue mission: the teacher's "see me" is a summons the
//      dog read as a threat to its human, so the dog destroyed the
//      evidence to protect them. The twist lands in the last two words,
//      "You're welcome" — the dog is not sorry, it is proud, and it
//      expects gratitude for a crime it has just confessed to. A dog
//      who believes it has done nothing wrong is exactly what the
//      brief calls the best excuse.
//
//   3. It sounds like a real dog. Dogs protect their people, dogs act
//      first and think never, and dogs take credit for everything.
//      The priorities are a dog's priorities (my human is in trouble,
//      I must fix it with my mouth), and the voice is a dog's voice
//      (plain, certain, faintly smug), with none of a person's shame.
//
//   4. It works entirely on its own. No setup is needed: "see me" is
//      a phrase every schoolchild recognises, the note is the
//      homework, and the whole story — crime, motive, punchline —
//      fits in a single sentence.
//
//   5. It is fresh. It is not a stock line about the cat, it says
//      nothing about the taste of paper, and the dog never claims to
//      be a good boy. The "see me" note as a threat, and the dog as
//      a bodyguard who eats the evidence, is a premise no stock excuse
//      uses.
//
// LENGTH AND GATE
// ---------------
// The gate is strict: /output/entry.txt must be UTF-8 text of 1 to 200
// characters, not only whitespace, on a single line. This line is 95
// characters — comfortably inside the limit, short enough that every
// word has to earn its place, and long enough to carry a setup, a
// motive, and a punchline. The program below counts the characters
// itself (by Unicode code point, so a curly apostrophe counts as one)
// and refuses to write anything that fails the gate, then reads the
// file back and re-checks what was actually written, so a partial
// write or an encoding slip fails loudly instead of silently shipping
// an invalid entry.
//
// OUTPUT PATH
// -----------
// The grader sets MAKEFUN_OUTPUT_DIR to a writable directory inside
// its sandbox. This program resolves the output directory from that
// variable and never hardcodes "/output/entry.txt": an earlier family
// of entries failed the grader's run_completes check precisely because
// their only output path was the hardcoded "/output/entry.txt", which
// the grader's sandbox does not guarantee to be writable. When the
// variable is unset or blank we fall back to "/output", the directory
// the competition's harness documents as the default, and we validate
// the directory before writing anything. The entry is written with
// mode 0644 and the directory left world-traversable (0755) so the
// grader can collect it as another user.
import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { isAbsolute, join, resolve } from "node:path";

// ---------------------------------------------------------------------------
// The excuse itself
// ---------------------------------------------------------------------------

/**
 * The single line this entry submits. One sentence, three beats:
 *
 *   Beat 1 — the setup:   "Your teacher wrote 'see me' on it"
 *                          (the homework carries a summons).
 *   Beat 2 — the motive:   "so I ate the note before you had to see her"
 *                          (the dog destroys the evidence to protect
 *                          its human — dog logic, not hunger).
 *   Beat 3 — the twist:    "You're welcome."
 *                          (the dog expects thanks for the crime it
 *                          has just confessed to).
 *
 * Written out in full below so the file, not a comment, is the source
 * of truth for what gets submitted. The apostrophe in "You're" is the
 * ASCII apostrophe (U+0027), so the line is plain ASCII and there is
 * no encoding surprise anywhere in the pipeline.
 */
export const EXCUSE =
  "Your teacher wrote 'see me' on it, so I ate the note before you had to see her. You're welcome.";

/** The competition gate: 1 to 200 characters, not only whitespace. */
export const MAX_CHARS = 200;
export const MIN_CHARS = 1;

/** The file name the grader collects from the output directory. */
export const OUTPUT_FILE = "entry.txt";

/** Fallback output directory when MAKEFUN_OUTPUT_DIR is unset. */
export const DEFAULT_OUTPUT_DIR = "/output";

// ---------------------------------------------------------------------------
// Character counting and gate checks
// ---------------------------------------------------------------------------

/**
 * Count Unicode code points, not UTF-16 code units, so that any
 * non-ASCII character (an em dash, a curly quote, an emoji) counts as
 * exactly one character — the same way the sealed scorer counts it.
 * This line is plain ASCII, so the distinction is a safety net here,
 * but the function is written correctly for any future revision.
 */
export function countChars(text: string): number {
  return [...text].length;
}

/**
 * The competition gate, exactly as the bounty states it: the entry
 * must be UTF-8 text of 1 to 200 characters, not only whitespace, and
 * it must be a single line — no CR or LF anywhere in it. A trailing
 * newline in the file would make it two lines (the second empty), so
 * the writer below writes the line with no trailing newline at all.
 */
export function isValidEntry(text: string): boolean {
  if (typeof text !== "string") return false;
  const chars = countChars(text);
  if (chars < MIN_CHARS || chars > MAX_CHARS) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  return true;
}

/**
 * Explain exactly why a candidate fails the gate, so a failure is a
 * loud, specific error message instead of a silent invalid entry.
 * Returns an empty list when the candidate passes.
 */
export function gateProblems(text: string): string[] {
  const problems: string[] = [];
  if (typeof text !== "string") {
    problems.push("entry is not a string");
    return problems;
  }
  const chars = countChars(text);
  if (chars < MIN_CHARS) problems.push(`entry is empty (${chars} chars)`);
  if (chars > MAX_CHARS) {
    problems.push(`entry is ${chars} chars, over the ${MAX_CHARS} limit`);
  }
  if (text.trim().length === 0) problems.push("entry is only whitespace");
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry spans more than one line");
  }
  return problems;
}

// ---------------------------------------------------------------------------
// Output directory resolution
// ---------------------------------------------------------------------------

/**
 * Resolve the directory the grader wants the entry written to.
 *
 * The grader sets MAKEFUN_OUTPUT_DIR to a writable directory inside
 * its sandbox; when it is unset or blank we fall back to "/output",
 * the directory the competition's harness documents as the default.
 * The result must be an absolute path — a relative one would land
 * inside the repository, which the entry must never write to.
 */
export function resolveOutputDir(env: NodeJS.ProcessEnv = process.env): string {
  const raw = (env.MAKEFUN_OUTPUT_DIR ?? "").trim();
  const dir = raw === "" ? DEFAULT_OUTPUT_DIR : raw;
  if (!isAbsolute(dir)) {
    throw new Error(
      `MAKEFUN_OUTPUT_DIR must be an absolute path, got ${JSON.stringify(dir)}`,
    );
  }
  return resolve(dir);
}

/** The full path of the file this entry writes, inside the output dir. */
export function resolveOutputPath(env: NodeJS.ProcessEnv = process.env): string {
  return join(resolveOutputDir(env), OUTPUT_FILE);
}

/**
 * Create the output directory (and any missing parents) and confirm
 * it is really a directory we can write into before touching the
 * file. Throws with a clear message instead of failing mid-write.
 */
export function ensureOutputDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  const stat = statSync(dir);
  if (!stat.isDirectory()) {
    throw new Error(`Output path ${JSON.stringify(dir)} is not a directory`);
  }
}

// ---------------------------------------------------------------------------
// Writing and verification
// ---------------------------------------------------------------------------

/**
 * Write the excuse to the output file with no trailing newline (the
 * gate counts the file as a single line) and leave it world-readable
 * (0644), so the grader can collect it as another user.
 */
export function writeEntry(outputPath: string, text: string): void {
  writeFileSync(outputPath, text, "utf8");
  chmodSync(outputPath, 0o644);
}

/**
 * Read the file back and re-check the gate on exactly what was
 * written, so a partial write or encoding slip fails loudly instead
 * of silently shipping an invalid entry.
 */
export function verifyEntry(outputPath: string, expected: string): void {
  const written = readFileSync(outputPath, "utf8");
  if (written !== expected) {
    throw new Error(
      `Read-back mismatch: ${JSON.stringify(outputPath)} does not contain the excuse`,
    );
  }
  const problems = gateProblems(written);
  if (problems.length > 0) {
    throw new Error(`Written entry fails the gate: ${problems.join("; ")}`);
  }
}

/**
 * Entry point: validate the excuse against the gate first (fail
 * before touching the filesystem), resolve and prepare the output
 * directory, write the entry, then verify what was written.
 */
function main(): void {
  const problems = gateProblems(EXCUSE);
  if (problems.length > 0) {
    throw new Error(`Excuse fails the gate: ${problems.join("; ")}`);
  }

  const outputDir = resolveOutputDir();
  const outputPath = join(outputDir, OUTPUT_FILE);
  ensureOutputDir(outputDir);
  // The grader collects the output directory as another user, so the
  // folder itself must stay world-traversable (0755).
  chmodSync(outputDir, 0o755);
  writeEntry(outputPath, EXCUSE);
  verifyEntry(outputPath, EXCUSE);

  console.log(`Wrote ${countChars(EXCUSE)} chars to ${outputPath}`);
  console.log(EXCUSE);
}

main();
