#!/usr/bin/env node
/**
 * Print WHY the Claude drafting step failed.
 *
 * claude-code-action hides Claude's output in the job log ("full output hidden
 * for security"), so a failed run only says `is_error:true` — an empty credit
 * balance, a revoked key and a real drafting error all look identical. The
 * action does save the run to a JSON file (an array of SDK messages); this
 * reads it and prints just the error fields, so the cause is in the log.
 *
 * Deliberately NOT `show_full_output: true`: this repo is public, and the full
 * transcript would publish the raw submissions (submitter names and contact
 * details) in the Actions log. Only the final result/error text is printed,
 * capped in length.
 *
 * Usage: node scripts/claude-failure-reason.mjs <execution-file>
 * Always exits 0 — it is a diagnostic, the step before it already failed.
 */

import fs from "node:fs";

const MAX = 600;
const clip = (s) => {
  const t = String(s ?? "").replace(/\s+/g, " ").trim();
  return t.length > MAX ? t.slice(0, MAX) + "…" : t;
};

/** The lines worth printing from an execution file's messages. */
export function failureReason(messages) {
  const lines = [];
  for (const m of Array.isArray(messages) ? messages : []) {
    if (!m || typeof m !== "object") continue;
    // An API-level failure (billing, auth, overload) is tagged on the message.
    if (m.type === "assistant" && m.error) lines.push(`API error: ${clip(m.error)}`);
    if (m.type === "result" && m.is_error) {
      lines.push(
        `Result: ${m.subtype ?? "unknown"} after ${m.num_turns ?? "?"} turn(s), ` +
          `$${Number(m.total_cost_usd ?? 0).toFixed(2)}`
      );
      if (m.result) lines.push(`Message: ${clip(m.result)}`);
      for (const e of Array.isArray(m.errors) ? m.errors : []) {
        lines.push(`Error: ${clip(typeof e === "string" ? e : JSON.stringify(e))}`);
      }
    }
  }
  return lines;
}

function main() {
  const file = process.argv[2];
  if (!file || !fs.existsSync(file)) {
    console.log("No Claude execution file found — the step failed before Claude ran.");
    return;
  }
  let messages;
  try {
    messages = JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    console.log(`Could not read the Claude execution file: ${e.message}`);
    return;
  }
  const lines = failureReason(messages);
  if (!lines.length) {
    console.log("The Claude execution file records no error.");
    return;
  }
  for (const line of lines) console.log(`::error title=Claude step failed::${line}`);
}

if (process.argv[1] && process.argv[1].endsWith("claude-failure-reason.mjs")) main();
