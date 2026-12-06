/**
 * One Line, No Mercy: Roast Your Wi-Fi — entry generator
 *
 * Task (REQ.md): one line, at most 180 characters, roasting the entrant's
 * own Wi-Fi: dropouts, lies about full bars, the router that only works in
 * one corner. Judged pairwise in the judge's stated order: (1) roasts own
 * Wi-Fi and its betrayals, (2) lands the burn — precise, recognisable,
 * sting earned, (3) surprise — fresh comparison or turn, (4) one breath,
 * rhythm carries the punch, (5) worth repeating at dinner.
 * Gate: entry.txt UTF-8, 1-180 chars, not only whitespace.
 *
 * Candidate pool (16 candidates, counts measured by script):
 * C01 [144 chars, 28 words] You show five full bars and drop my call if I breathe near the router; you are not a network, you are a weather forecast with commitment issues.
 * C02 [134 chars, 27 words] Five bars in the hallway, none in my chair: my Wi-Fi lies like it is paid per bar, then clocks out the second a call actually matters.
 * C03 [138 chars, 25 words] My Wi-Fi promises full bars, delivers one corner of the sofa, and treats every video call like a surprise inspection it did not study for.
 * C04 [130 chars, 24 words] You work perfectly at 3 a.m. for nobody and collapse at 9 a.m. for everybody; my router is not slow, it is selectively unemployed.
 * C05 [119 chars, 21 words] My Wi-Fi has five bars and no follow-through: it loads the thumbnail, spins on the video, and calls that a personality.
 * C06 [132 chars, 26 words] Standing next to the router I get fibre speeds; two steps away I get 2009. My Wi-Fi does not have range, it has a restraining order.
 * C07 [136 chars, 22 words] My router blinks green like everything is fine while my call freezes mid-sentence; even my goldfish has a more reliable connection face.
 * C08 [128 chars, 22 words] You drop out during every payment, every call, every final boss, then come back instantly like you just went to check something.
 * C09 [121 chars, 21 words] Full bars, empty promises: my Wi-Fi is the only utility that charges monthly for a loading spinner and calls it coverage.
 * C10 [114 chars, 21 words] My Wi-Fi reaches the neighbour's flat better than my own desk, which is generous of it, since they are not paying.
 * C11 [120 chars, 22 words] I have restarted you more times than I have called my mother, and you still treat a rainstorm like a resignation letter.
 * C12 [113 chars, 21 words] The router sits three metres away, the signal dies at two; somewhere in that last metre my Wi-Fi loses its nerve.
 * C13 [130 chars, 24 words] You hold a flawless connection all day for the smart fridge, then drop my job interview like you were saving the bandwidth for it.
 * C14 [ 96 chars, 19 words] Five bars on the icon, one bar in reality: my Wi-Fi is a motivational poster with a power cable.
 * C15 [115 chars, 21 words] My connection has two speeds, buffering and bragging, and it only finds the second one when the speed test is open.
 * C16 [114 chars, 20 words] Every night my Wi-Fi performs its one trick: vanishing the second the film reaches the part I actually waited for.
 *
 * Elimination, judge criteria in order 1 -> 5, pairwise:
 * - C16 loses to C01: crit 2 — film-vanishing is one betrayal; C01 stacks
 *   the full-bars lie on the call drop, a more precise double complaint.
 * - C09 loses to C02: crit 3 — spinner/coverage is stock; paid-per-bar is
 *   a fresher frame for the same lie, and clocks-out sharpens it.
 * - C14 loses to C03: crit 2 — motivational poster is a neat image but
 *   thin; one-corner-of-the-sofa plus surprise-inspection is recognisable
 *   lived detail.
 * - C12 loses to C04: crit 3 — losing its nerve in the last metre is
 *   gentle; selectively unemployed is the surprise turn.
 * - C07 loses to C05: crit 5 — goldfish line wanders; five bars and no
 *   follow-through is the dinner-repeatable phrasing.
 * - C11 loses to C06: crit 2 — restart/mother is about the owner; fibre
 *   here, 2009 two steps away is about the network's range betrayal.
 * - C10 loses to C08: crit 2 — neighbour reach is amusing but low-sting;
 *   dropping payments, calls and bosses is betrayal with stakes.
 * - C15 loses to C13: crit 3 — speed-test bragging is a known joke;
 *   flawless for the fridge, drops the job interview is a fresh angle.
 * Semifinals:
 * - C02 loses to C01: crit 3 — paid-per-bar is good; weather forecast
 *   with commitment issues is the comparison a seasoned booker has not
 *   heard twice, and it reframes bars as a lying forecast.
 * - C03 loses to C04: crit 4 — C04's two-beat rhythm (3 a.m./9 a.m.)
 *   carries better in one breath.
 * - C05 loses to C06: crit 2 — thumbnail/spin is precise, but fibre vs
 *   2009 is a harder, more quotable sting.
 * - C08 loses to C13: crit 3 — comeback-like-it-checked-something is
 *   familiar; the fridge/interview contrast surprises.
 * Final:
 * - C04 loses to C01: crit 1/2 — C04 roasts uptime timing; C01 roasts
 *   both named betrayals in the brief itself (full-bars lie AND dropout)
 *   in one line.
 * - C06 loses to C01: crit 5 — restraining order is strong, but C01's
 *   closing comparison is the line repeated at dinner.
 * - C13 loses to C01: crit 2 — interview drop is high-stakes, yet C01's
 *   breathe-near-the-router fragility is more universally recognisable.
 * Champion: C01.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You show five full bars and drop my call if I breathe near the router; you are not a network, you are a weather forecast with commitment issues.";

function gate(entry: string): void {
  const chars = [...entry].length;
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("gate fail: entry must be a single line");
  }
  if (entry.trim().length === 0) {
    throw new Error("gate fail: entry is blank");
  }
  // R4 revision (after SHORT-REVIEW): reject padded entries outright;
  // leading/trailing whitespace wastes the 180-char budget and reads as a
  // formatting accident to the judge, so the champion must stand bare.
  if (entry !== entry.trim()) {
    throw new Error("gate fail: entry has leading or trailing whitespace");
  }
  if (chars < 1 || chars > 180) {
    throw new Error(`gate fail: char count ${chars} outside 1-180`);
  }
  for (const anchor of ["five full bars", "drop my call", "router"]) {
    if (!entry.includes(anchor)) {
      throw new Error(`gate fail: entry missing wifi anchor "${anchor}"`);
    }
  }
}

gate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
