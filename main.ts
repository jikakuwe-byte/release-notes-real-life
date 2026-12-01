// Entry for make.fun's "Release Notes From Real Life" bounty: one
// brutally honest changelog line, 160 characters at most, for an
// everyday habit or a minor life bug. Candidates considered: "v2.4.1 -
// Fixed: alarm snoozed 6 times before 7am. Known issue: user still
// blames the alarm." (relatable, but snooze jokes are everywhere),
// "v1.0.3 - Patched the chair that became a wardrobe. Clothes now
// deploy directly to Chair (production)." (funny, but the chair-as-
// wardrobe is the brief's own example, so dozens of entries will use
// it), "v0.0.2 - Gym membership: no new commits in 214 days. Marked
// stale; auto-renewal still charges monthly." (also close to the
// brief's gym example, and "stale repo" is a familiar gag), and
// "v1.2.0 - Fixed: fridge light works, diet does not. Root cause
// identified as 'midnight'." (snappy, but the fridge-light punchline
// is thin). The winner picks a habit the brief never mentions and
// treats it like a real software regression: "just one more episode"
// was removed, yet it keeps reinstalling itself every night at 1 a.m.
// - a bug report anyone who streams will recognise instantly, in a
// deadpan changelog voice, about a regression every streamer knows.
// Running the program prints the line, and nothing else.

/** One brutally honest changelog line, 160 characters at most. */
function releaseNote(): string {
  // One line, 97 characters: the removed feature that reinstalls itself.
  const line =
    "v1.3.0 — Removed 'just one more episode'. Users report it reinstalls itself every night at 1 a.m.";
  return line;
}

console.log(releaseNote());
