#!/usr/bin/env node
// YogaFlow PreToolUse guard. Deterministic safeguards that must not depend on prompt compliance.
// - Identity: GitHub writes and pushes only as the agent account `yyogaaflow`; commits only with the AiDev author;
//   agents never approve PRs, read tokens, or switch to the human account.
// - Protected branches: no push / PR / merge into `main` or `staging`. Direct push to `dev` requires human
//   confirmation. A `dev` PR merge is allowed only when CI is green and a "Merge gate" comment records
//   qa-reviewer PASS and no open escalation (CLAUDE.md §3).
// - No branch-protection bypass: no --no-verify, no force-push to protected branches, no --all/--mirror, no --admin.
// - Secrets: no reading/writing `.env*` (except .env.example); no committing .env files or secret-looking values;
//   no writing secret-looking values into any file. Exception (maskSearchPatterns): the PATTERN argument of a
//   search command (grep/rg/git grep/Select-String) is text, so `grep '\.env' file` is not env-file access.
//   Every other token is checked exactly as before. Tests: .claude/hooks/guard.test.mjs.
//   Issue #42: quoted text in a command that is ONLY one plain echo/printf is a mention, not access; words that
//   the shell executes ($(...), backticks, <(...)) are checked even in commit messages; Grep/Glob are guarded.
// - Production: no production Supabase migrations/pushes or Vercel production deploys by the agent.
// Output: PreToolUse JSON decision on stdout ("deny" or "ask"); exit 0. Silent exit 0 = no opinion.

import { execFileSync, spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PROTECTED = new Set(["main", "staging"]);
const CONFIRM = new Set(["dev"]);
const AGENT_ACCOUNT = "yyogaaflow";
const AGENT_EMAIL = "yyogaaflow@gmail.com";
const HUMAN_ACCOUNT = "iimpandeyy";
const GH_WRITE_GROUPS = new Set(["pr", "issue", "project", "repo", "release", "label", "workflow", "run", "ruleset"]);

const SECRET_PATTERNS = [
  [/eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/, "JWT (Supabase anon/service-role key)"],
  [/sb_secret_[A-Za-z0-9_-]{10,}/, "Supabase secret key"],
  [/\bgh[pousr]_[A-Za-z0-9]{30,}/, "GitHub token"],
  [/github_pat_[A-Za-z0-9_]{30,}/, "GitHub fine-grained token"],
  [/\bAKIA[0-9A-Z]{16}\b/, "AWS access key"],
  [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, "private key"],
  [/\bsk-(?:ant-|proj-)?[A-Za-z0-9_-]{20,}/, "API secret key"],
  [/\b(?:sk|rk)_live_[A-Za-z0-9]{16,}/, "Stripe live key"],
  [/postgres(?:ql)?:\/\/[^:\s/]+:[^@\s]+@(?!localhost|127\.0\.0\.1)[^\s'"]+/, "Postgres URL with password"],
  [/SUPABASE_SERVICE_ROLE(?:_KEY)?\s*[=:]\s*['"]?[A-Za-z0-9_.-]{8,}/, "service-role key value"],
];

const isEnvFile = (p) => {
  // ASCII quotes plus every quote PowerShell accepts: ‘ ’ ‚ ‛ (single) and “ ” „ (double).
  const b = path.basename(String(p).replace(/["'‘’‚‛“”„]/g, ""));
  return /^\.env(\..+)?$/i.test(b) && b.toLowerCase() !== ".env.example";
};

// Grep/Glob tools (Issue #42). `namesEnv`: the text names an env file other than exactly `.env.example`.
const namesEnv = (g) => /\.env/i.test(String(g).replace(/\.env\.example(?![\w.*?[{-])/gi, ""));
// `globMayMatchEnv`: the glob's last path component could match a common env file name (rg globs: `*` also
// matches a leading dot). Any parse problem counts as a match (fail closed).
const ENV_NAMES = [".env", ".env.local", ".env.development", ".env.production", ".env.test", ".env.staging",
  ".env.development.local", ".env.production.local", ".env.test.local", ".env.preview.local", ".env.vercel", ".env.local.bak"];
// The Grep tool splits `glob` on whitespace, then on commas outside {...}, and passes each piece as its own
// --glob (which also makes rg search hidden/gitignored files). Check every piece; unbalanced braces = match.
function grepGlobMayMatchEnv(glob) {
  if (!glob) return false;
  const pieces = [];
  for (const word of glob.split(/\s+/).filter(Boolean)) {
    let depth = 0; let cur = "";
    for (const c of word) {
      if (c === "{") depth++;
      else if (c === "}") { depth--; if (depth < 0) return true; }
      if (c === "," && depth === 0) { pieces.push(cur); cur = ""; } else cur += c;
    }
    if (depth !== 0) return true;
    pieces.push(cur);
  }
  return pieces.filter(Boolean).some(globMayMatchEnv);
}
function globMayMatchEnv(glob) {
  if (!glob) return false;
  if (namesEnv(glob)) return true;
  try {
    const last = glob.replace(/\\/g, "/").split("/").pop();
    let re = ""; let depth = 0;
    for (let i = 0; i < last.length; i++) {
      const c = last[i];
      if (c === "*") re += ".*";
      else if (c === "?") re += ".";
      else if (c === "[") { const j = last.indexOf("]", i + 2); if (j === -1) return true; re += `[${last.slice(i + 1, j).replace(/^!/, "^").replace(/\\/g, "\\\\")}]`; i = j; }
      else if (c === "{") { depth++; re += "(?:"; }
      else if (c === "}" && depth) { depth--; re += ")"; }
      else if (c === "," && depth) re += "|";
      else re += c.replace(/[.+^$()|\\]/g, "\\$&");
    }
    if (depth) return true;
    const rx = new RegExp(`^${re}$`, "i");
    return ENV_NAMES.some((n) => rx.test(n));
  } catch { return true; }
}

function decide(decision, reason) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: decision, permissionDecisionReason: `[YogaFlow guard] ${reason}` },
  }));
  process.exit(0);
}
const deny = (r) => decide("deny", `${r} See CLAUDE.md §3/§7. Stop and report to the human; do not work around this.`);
const ask = (r) => decide("ask", r);

function findSecret(text) {
  if (!text) return null;
  for (const [re, label] of SECRET_PATTERNS) if (re.test(text)) return label;
  return null;
}

function git(cwd, args) {
  try { return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }); }
  catch { return ""; }
}

function tokenize(seg) {
  const out = []; const re = /"([^"]*)"|'([^']*)'|(\S+)/g; let m;
  while ((m = re.exec(seg))) out.push(m[1] ?? m[2] ?? m[3]);
  return out;
}

const branchOf = (ref, current) => {
  let r = ref.replace(/^\+/, "");
  if (r.includes(":")) r = r.split(":").pop();
  if (r === "HEAD" || r === "@") r = current;
  return r.replace(/^refs\/heads\//, "");
};

function checkGitPush(args, cwd) {
  const flags = args.filter((a) => a.startsWith("-"));
  const pos = args.filter((a) => !a.startsWith("-"));
  if (flags.includes("--no-verify")) deny("`git push --no-verify` bypasses hooks/checks.");
  if (flags.some((f) => f === "--all" || f === "--mirror")) deny("`git push --all/--mirror` could update protected branches.");
  const force = flags.some((f) => f === "-f" || /^--force/.test(f)) || pos.slice(1).some((r) => r.startsWith("+"));
  const current = git(cwd, ["rev-parse", "--abbrev-ref", "HEAD"]).trim();
  const targets = pos.length > 1 ? pos.slice(1).map((r) => branchOf(r, current)) : [current];
  for (const t of targets) {
    if (PROTECTED.has(t)) deny(`Pushing to protected branch \`${t}\` is human-only. Push an aidev/* branch and open a PR into dev.`);
  }
  for (const t of targets) {
    if (CONFIRM.has(t)) ask(`Direct push to \`${t}\`. The normal path is a feature branch plus a PR into dev. Human confirmation required.`);
  }
  if (force) ask(`Force push to ${targets.join(", ")}. Confirm that this is your own feature branch.`);
  requireAgentIdentity(null, cwd, "`git push`");
}

function checkGitCommit(args, cwd) {
  if (args.some((a) => a === "--no-verify" || a === "-n")) deny("`git commit --no-verify` bypasses checks.");
  if (args.some((a) => a === "--author" || a.startsWith("--author="))) deny("Agents commit only as the configured AiDev author; do not use --author.");
  const email = git(cwd, ["config", "user.email"]).trim();
  if (email.toLowerCase() !== AGENT_EMAIL) deny(`Git author email is \`${email || "unset"}\`, not the agent identity \`${AGENT_EMAIL}\`.`);
  const all = args.some((a) => a === "-a" || a === "--all" || /^-[A-Za-z]*a/.test(a) && !a.startsWith("--"));
  const names = git(cwd, ["diff", "--cached", "--name-only"]) + (all ? git(cwd, ["diff", "--name-only"]) : "");
  const env = names.split(/\r?\n/).filter(Boolean).find(isEnvFile);
  if (env) deny(`Commit would include environment file \`${env}\`. Unstage it (git rm --cached) and keep it ignored.`);
  const diff = git(cwd, ["diff", "--cached", "-U0"]) + (all ? git(cwd, ["diff", "-U0"]) : "");
  const added = diff.split(/\r?\n/).filter((l) => l.startsWith("+") && !l.startsWith("+++")).join("\n");
  const hit = findSecret(added);
  if (hit) deny(`Staged changes appear to contain a secret (${hit}). Remove it before committing.`);
}

const GH_FALLBACK = "C:\\Users\\AiDev\\Tools\\gh\\bin\\gh.exe";

// Run gh (the invoked binary first, then PATH, then the known full path). Returns stdout+stderr, or null.
function runGh(ghBin, args, cwd) {
  for (const b of [ghBin, "gh", GH_FALLBACK].filter(Boolean)) {
    const r = spawnSync(b, args, { cwd, encoding: "utf8", timeout: 12000 });
    if (!r.error) return { ok: r.status === 0, out: `${r.stdout ?? ""}${r.stderr ?? ""}` };
  }
  return null;
}

// Active GitHub CLI account (the identity used for gh writes and, via `gh auth setup-git`, for git push).
let activeUserCache;
function activeGhUser(ghBin, cwd) {
  if (activeUserCache !== undefined) return activeUserCache;
  const r = runGh(ghBin, ["auth", "status", "--active", "--hostname", "github.com"], cwd);
  activeUserCache = r?.out.match(/account\s+([A-Za-z0-9-]+)/)?.[1] ?? null;
  return activeUserCache;
}
function requireAgentIdentity(ghBin, cwd, action) {
  const user = activeGhUser(ghBin, cwd);
  if (user !== AGENT_ACCOUNT) {
    deny(`${action} must run as the agent account \`${AGENT_ACCOUNT}\`, but the active gh account is \`${user ?? "unknown"}\`. ` +
      `Run \`gh.exe auth switch --user ${AGENT_ACCOUNT}\` (or ask the human to log it in).`);
  }
}

// Pure merge-gate evaluation for a PR (gh pr view --json baseRefName,statusCheckRollup,comments).
// Returns null (allow) or [decision, reason].
export function evaluateMergeGate(pr) {
  if (!pr) return ["ask", "Could not read the PR (base, checks, comments). Human confirmation required."];
  const base = pr.baseRefName;
  if (PROTECTED.has(base)) return ["deny", `Merging into \`${base}\` is a human-controlled promotion (needs independent approval by ${HUMAN_ACCOUNT}).`];
  if (base !== "dev") return ["ask", `PR base is \`${base ?? "unknown"}\`, not \`dev\`. Human confirmation required.`];
  const checks = pr.statusCheckRollup ?? [];
  const okConclusions = ["SUCCESS", "NEUTRAL", "SKIPPED"];
  const notGreen = checks.filter((c) => (c.state !== undefined && c.status === undefined)
    ? String(c.state).toUpperCase() !== "SUCCESS"
    : String(c.status ?? "").toUpperCase() !== "COMPLETED" || !okConclusions.includes(String(c.conclusion ?? "").toUpperCase()));
  if (notGreen.length) {
    return ["deny", `dev merge gate: CI is not green (${notGreen.map((c) => c.name ?? c.context ?? "check").join(", ")}). Fix or wait; do not merge.`];
  }
  const gate = (pr.comments ?? []).some((c) => /^#{1,6}\s*Merge gate\b/im.test(c.body ?? "")
    && /^\s*-\s*qa-reviewer:\s*PASS\s*$/im.test(c.body ?? "")
    && /^\s*-\s*Escalations:\s*none\s*$/im.test(c.body ?? ""));
  if (!gate) {
    return ["deny", "dev merge gate: no PR comment with `### Merge gate`, `- qa-reviewer: PASS` and `- Escalations: none` " +
      "(docs/DEVELOPMENT.md §3). Post it only if every condition is genuinely met."];
  }
  if (!checks.length) return ["ask", "dev merge gate: this PR has no CI checks, so green CI cannot be verified. Human confirmation required."];
  return null;
}

function checkPrMerge(ghBin, args, cwd) {
  const sel = args.slice(2).find((a, i, arr) => !a.startsWith("-") && !/^--(body|subject|match-head-commit|author-email|repo)$/.test(arr[i - 1] ?? ""));
  const r = runGh(ghBin, ["pr", "view", ...(sel ? [sel] : []), "--json", "baseRefName,statusCheckRollup,comments"], cwd);
  let pr = null;
  try { if (r?.ok) pr = JSON.parse(r.out.slice(r.out.indexOf("{"))); } catch { pr = null; }
  const verdict = evaluateMergeGate(pr);
  if (verdict) decide(verdict[0], verdict[0] === "deny" ? `${verdict[1]} See CLAUDE.md §3.` : verdict[1]);
}

// Normalize a command token to its program name: "C:\...\gh.exe" -> "gh".
const prog = (tok) => path.basename(String(tok).replace(/\\/g, "/")).replace(/\.exe$/i, "").toLowerCase();

// Heredoc bodies are data (e.g. commit messages), not commands: drop them before analysis,
// unless the heredoc feeds a shell/interpreter, in which case its body is analyzed as commands. An UNQUOTED
// heredoc body that contains $(...) or backticks is also kept: the shell runs those before the receiver sees it.
const INTERPRETER = /(^|[\s/\\&|;(])(ba|z|da|k)?sh(\.exe)?\b|pwsh|powershell|\bnode\b|python|\bcmd\b|xargs|\beval\b|\bsource\b/i;
const stripHeredocs = (cmd) => cmd.replace(
  /^([^\n]*?)<<-?\s*(['"]?)(\w+)\2([^\n]*)\n[\s\S]*?\n[ \t]*\3[ \t]*(?=\n|$)/gm,
  (m, pre, q, _tag, post) => (INTERPRETER.test(pre + post) || (!q && /\$\(|`/.test(m)) ? m : `${pre}<<HEREDOC${post}`),
);

// ---- Search-pattern masking (the only relaxation of the env-file check) ------------------------------
// A search command's PATTERN argument is text, never a file: `ls -a | grep -i '^\.env'` must not count as
// env-file access. Before the normal checks run, the pattern token is replaced with a placeholder; every other
// token (files to search, -Path values, other commands) is checked exactly as before. Conservative by design:
// if the pattern could come from anywhere else (-f/--file pattern files, attached -eKEY / --regexp=, unknown
// layouts), nothing is masked. sed/awk are not masked because their scripts can open files.
// Fail-closed option allowlists per search family. Masking happens only when EVERY option is known; an unknown
// option (it might take a value, or open a file: --iglob, --type-add, --ignore-file, --exclude-from, --pre, -LP...)
// means no masking, i.e. the unchanged old checks apply.
const S = (s) => new Set(s.split(" "));
const SEARCH_FAMILIES = {
  grep: { short: "inrRlLcvwxoqshHEFGPaIzZbUT", long: S("--ignore-case --line-number --recursive --dereference-recursive --files-with-matches --files-without-match --count --invert-match --word-regexp --line-regexp --only-matching --quiet --silent --no-filename --with-filename --extended-regexp --fixed-strings --basic-regexp --perl-regexp --text --null --null-data --byte-offset --no-messages --color --colour"), value: S("-A -B -C -m") },
  rg: { short: "inlcvwxoqsSFuLHNzUPa", long: S("--ignore-case --smart-case --case-sensitive --fixed-strings --line-number --no-line-number --no-heading --heading --count --count-matches --files-with-matches --files-without-match --invert-match --word-regexp --line-regexp --only-matching --quiet --hidden --no-ignore --follow --json --vimgrep --multiline --pcre2 --no-messages --text --color --colour"), value: S("-A -B -C -m -t -T -M -j -r --type --type-not --max-count --context --after-context --before-context --max-depth --max-columns --replace") },
  "git-grep": { short: "nilcvwEFPhHIoqz", long: S("--cached --untracked --no-index --line-number --ignore-case --files-with-matches --count --invert-match --word-regexp --extended-regexp --fixed-strings --perl-regexp --only-matching --quiet --heading --break --color --colour"), value: S("-A -B -C -m --max-depth --max-count --context") },
  ps: { long: S("-simplematch -casesensitive -notmatch -allmatches -list -quiet -raw -noemphasis"), value: S("-path -literalpath -context -encoding -include -exclude") },
};
SEARCH_FAMILIES.egrep = SEARCH_FAMILIES.grep; SEARCH_FAMILIES.fgrep = SEARCH_FAMILIES.grep;

// Index of the pattern token in a search-command stage, or -1 when it cannot be identified safely.
function searchPatternIndex(tokens) {
  const p = prog(tokens[0] ?? "");
  let i = 1; let fam;
  if (p === "git" && tokens[1] === "grep") { i = 2; fam = "git-grep"; }
  else if (p === "select-string" || p === "sls") fam = "ps";
  else if (["grep", "egrep", "fgrep", "rg"].includes(p)) fam = p;
  else return -1;
  const F = SEARCH_FAMILIES[fam]; const ps = fam === "ps";
  let pattern = -1;
  for (let j = i; j < tokens.length; j++) {
    const a = tokens[j];
    if (!ps && a === "--") { if (pattern === -1 && j + 1 < tokens.length) pattern = j + 1; break; }
    if (!a.startsWith("-")) { if (pattern === -1) pattern = j; continue; } // first positional = pattern
    const name = ps ? a.toLowerCase() : a;
    if (ps ? name === "-pattern" : name === "-e" || name === "--regexp") { if (pattern !== -1 || j + 1 >= tokens.length) return -1; pattern = j + 1; j++; continue; }
    if (F.value.has(name)) { j++; continue; }
    if (F.long.has(name) || (!ps && /^--(color|colour)=\w+$/.test(name))) continue;
    if (!ps && /^-[A-Za-z]+$/.test(name) && [...name.slice(1)].every((c) => F.short.includes(c))) continue; // combined known flags
    return -1; // unknown option (incl. -f, -eKEY, --file=, --regexp=, -LP ...): fail closed, no masking
  }
  return pattern;
}
// Never mask a token the shell would still EXPAND or EXECUTE: $(...), `...`, $VAR, <(...), >(...).
const executesInside = (raw) => /[$`]|[<>]\(/.test(raw);

// Stages that may follow a masked search stage: text filters that never open the names they receive.
// If anything else follows (xargs, Get-Content, cat, a shell, ...), the matched names could be opened, so the
// pattern is NOT masked (e.g. `ls -a | grep '^\.env' | xargs cat` stays denied, as before).
const SAFE_FILTERS = new Set(["head", "tail", "wc", "sort", "uniq", "cut", "tr", "nl", "less", "more", "grep", "egrep", "fgrep", "rg",
  "select-object", "select", "measure-object", "measure", "sort-object", "out-null", "out-string", "out-host", "format-table", "ft", "format-list", "fl"]);

// Replace each search command's pattern token with a placeholder (quote-aware stage scan; offsets preserved).
function maskSearchPatterns(cmd) {
  const pipelines = [[]]; let start = 0; let quote = null; // pipelines of [start, end] stage spans
  for (let i = 0; i < cmd.length; i++) {
    const c = cmd[i];
    if (quote) { if (c === quote) quote = null; continue; }
    if (c === "'" || c === '"') { quote = c; continue; }
    if (c === "|") { pipelines[pipelines.length - 1].push([start, i]); start = i + 1; }
    else if (c === ";" || c === "\n" || c === "&") { pipelines[pipelines.length - 1].push([start, i]); pipelines.push([]); start = i + 1; }
  }
  pipelines[pipelines.length - 1].push([start, cmd.length]);
  const tokensOf = ([s, e]) => [...cmd.slice(s, e).matchAll(/"[^"]*"|'[^']*'|\S+/g)];
  const unquote = (m) => m[0].replace(/^(['"])([\s\S]*)\1$/, "$2");
  const edits = [];
  for (const stages of pipelines) {
    stages.forEach(([s, e], k) => {
      const toks = tokensOf([s, e]);
      const idx = searchPatternIndex(toks.map(unquote));
      if (idx === -1 || executesInside(toks[idx][0])) return;
      const laterSafe = stages.slice(k + 1).every((span) => {
        const first = tokensOf(span)[0];
        return !first || SAFE_FILTERS.has(prog(unquote(first)));
      });
      if (laterSafe) edits.push([s + toks[idx].index, s + toks[idx].index + toks[idx][0].length]);
    });
  }
  let out = cmd;
  for (const [a, b] of edits.reverse()) out = `${out.slice(0, a)}__SEARCH_PATTERN__${out.slice(b)}`;
  return out;
}

// ---- Env-file tokens: what runs vs. what is only mentioned (Issue #42) ------------------------------------
// Words inside $(...), `...`, <(...) or >(...) are EXECUTED, even inside double quotes or a commit message, so
// they are checked word by word. Punctuation glued to a word (`.env)`, `>.env`, `<.env`) is stripped first.
const execWords = (tok) => (/`|[$<>]\(/.test(tok) ? tok.split(/[\s`$()<>;|&"']+/).filter(Boolean) : []);
const glued = (tok) => tok.replace(/^[0-9&]*[<>(`]+/, "").replace(/[)`]+$/, "");
// The only mention context: a QUOTED literal argument when the WHOLE command is one echo/printf with no
// separator, pipe, redirect, expansion or subexpression anywhere (the segment splitter is not quote-aware, so
// `cat "x; echo " '.env'` must never look like an echo). Printable ASCII + tab only: CR, U+2028/2029/0085 can
// separate statements and smart quotes are not modelled.
const isMentionCommand = (cmd) => /^[\x20-\x7E\t]*$/.test(cmd) && /^\s*(echo|printf)\s/i.test(cmd) && !/[;&|<>$`(){}]/.test(cmd);
const tokensQ = (seg) => [...seg.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => ({ v: m[1] ?? m[2] ?? m[3], quoted: m[3] === undefined }));

function checkShell(rawCommand, cwd, msys = false) {
  const command = maskSearchPatterns(rawCommand);
  const mention = isMentionCommand(rawCommand);
  for (const seg of stripHeredocs(command).split(/&&|\|\||[;|\n]/)) {
    const t = tokenize(seg.trim()).map((tok) => (["git", "gh", "supabase", "vercel"].includes(prog(tok)) ? prog(tok) : tok));
    const rawTokens = tokenize(seg.trim());
    if (!t.length) continue;
    const segLower = seg.toLowerCase();

    // Reading or exposing .env files through the shell (allow .gitignore edits, git check-ignore, git rm --cached).
    // A `git commit` segment's arguments are message text (its staged files are checked in checkGitCommit), but
    // anything it would execute ($(...), backticks) is still checked.
    const isCommit = t[t.indexOf("git") + 1] === "commit";
    const envTok = tokensQ(seg.trim()).flatMap(({ v, quoted }, k) => {
      const run = execWords(v);
      if (isCommit) return run;
      if (k > 0 && quoted && mention) return run; // quoted echo/printf text: a mention
      return [v, glued(v), ...run];
    }).find(isEnvFile);
    if (envTok && !/gitignore|check-ignore|rm --cached/.test(segLower)) {
      deny(`Shell access to environment file \`${envTok}\` is not allowed. Secrets stay with the human.`);
    }

    const gi = t.indexOf("git");
    if (gi !== -1) {
      let i = gi + 1;
      // Every `-C <dir>` applies in order, each relative to the previous one (git semantics); `-C ""` is a no-op.
      // A dir the shell would still expand ($VAR, ~, globs, `...`) cannot be resolved here: commit then fails closed.
      let subCwd = cwd; let unresolvedC = false;
      while (i < t.length && (t[i] === "-C" || t[i] === "-c")) { // skip global options
        if (t[i] === "-c" && /^user\.(email|name)=/i.test(t[i + 1] ?? "")) deny("Overriding the git author identity with `-c user.*` is not allowed.");
        if (t[i] === "-C") {
          const d = msys ? String(t[i + 1] ?? "").replace(/^\/([A-Za-z])(?=\/|$)/, "$1:") : String(t[i + 1] ?? ""); // Git Bash /c/... = C:/...
          if (/[$`~*?[{]/.test(d)) unresolvedC = true;
          subCwd = path.resolve(subCwd, d);
        }
        i += 2;
      }
      const sub = t[i]; const rest = t.slice(i + 1);
      if (sub === "push") checkGitPush(rest, subCwd);
      if (sub === "commit" && unresolvedC) deny("`git -C <dir> commit`: the directory cannot be resolved to verify the author. cd into it instead.");
      if (sub === "commit") checkGitCommit(rest, subCwd);
      if (sub === "add" && rest.some(isEnvFile)) deny("Staging a `.env` file is not allowed.");
    }

    if (t.includes("gh")) {
      const g = t.slice(t.indexOf("gh") + 1);
      const ghBin = rawTokens[t.indexOf("gh")];
      if (g[0] === "auth") {
        if (g[1] === "token") deny("`gh auth token` would expose a credential.");
        if (g[1] === "switch") {
          const ui = g.findIndex((a) => a === "--user" || a === "-u");
          if (g[ui + 1] !== AGENT_ACCOUNT) deny(`Agents may only switch to \`${AGENT_ACCOUNT}\`. \`${HUMAN_ACCOUNT}\` is the human reviewer's identity.`);
        }
        if (g[1] === "logout") ask("Logging out a GitHub account. Human confirmation required.");
      }
      if (g[0] === "pr" && g[1] === "review" && g.some((a) => a === "--approve" || a === "-a")) {
        deny(`Agents never approve PRs. Independent approval is ${HUMAN_ACCOUNT}'s role.`);
      }
      if (g[0] === "secret" || (g[0] === "variable" && g[1] !== "list")) deny("Managing GitHub Actions secrets/variables is human-only.");
      const READ_ACTIONS = new Set(["view", "list", "status", "checks", "diff", "item-list", "field-list", "--help", "help"]);
      const writeApi = g[0] === "api" && g.some((a) => /^(-X|--method)$/.test(a) || /^--method=/.test(a) || /^-[fF]$/.test(a) || /^--(raw-)?field$/.test(a) || a === "--input");
      if (writeApi || (GH_WRITE_GROUPS.has(g[0]) && g[1] && !READ_ACTIONS.has(g[1]))) {
        requireAgentIdentity(ghBin, cwd, `\`gh ${g[0]} ${g[1] ?? ""}\``.replace(" `", "`"));
      }
      if (g[0] === "pr" && g[1] === "create") {
        const bi = g.findIndex((a) => a === "--base" || a === "-B");
        const base = bi !== -1 ? g[bi + 1] : (g.find((a) => a.startsWith("--base="))?.split("=")[1] ?? null);
        if (!base) ask("`gh pr create` has no --base. YogaFlow PRs must target `dev`; add `--base dev`.");
        if (PROTECTED.has(base)) deny(`PRs into \`${base}\` are human-controlled promotions. Target \`dev\`.`);
      }
      if (g[0] === "pr" && g[1] === "merge") {
        if (g.includes("--admin")) deny("`gh pr merge --admin` bypasses branch protection.");
        checkPrMerge(ghBin, g, cwd);
      }
      if (g[0] === "api" && /protection|rulesets/.test(segLower) && writeApi) deny("Changing branch protection or rulesets is human-only.");
    }

    if (t.includes("supabase")) {
      const s = t.slice(t.indexOf("supabase") + 1).join(" ");
      if (/^db push|^secrets|--linked|--db-url|^migration (up|repair)/.test(s)) {
        deny("Applying migrations, seeds, or secrets to a remote Supabase project is owner-only (content governance).");
      }
    }
    if (t.includes("vercel")) {
      const v = t.slice(t.indexOf("vercel") + 1);
      if (v.includes("--prod") || v.includes("--production") || ["promote", "alias", "rollback"].includes(v[0])) {
        deny("Production deploys and promotions are human-only.");
      }
      if (v[0] === "env") ask("`vercel env` handles credentials. Human confirmation required.");
    }
  }
}

// Run as a hook only when executed directly (tests import evaluateMergeGate without triggering this).
const isMain = process.argv[1] && path.resolve(process.argv[1]).toLowerCase() === fileURLToPath(import.meta.url).toLowerCase();
let raw = "";
if (isMain) {
process.stdin.setEncoding("utf8");
process.stdin.on("data", (c) => (raw += c));
process.stdin.on("end", () => {
  let input;
  try { input = JSON.parse(raw); } catch { process.exit(0); }
  const tool = input.tool_name ?? "";
  const ti = input.tool_input ?? {};
  const cwd = input.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd();

  if (tool === "Bash" || tool === "PowerShell") {
    checkShell(String(ti.command ?? ""), cwd, tool === "Bash");
  } else if (tool === "Grep" || tool === "Glob") {
    // Grep returns file CONTENT: refuse an env-file path, or any glob piece that could match an env file name.
    // Glob returns NAMES only (never content): its check is name-only defence-in-depth, refusing just a path or
    // pattern that explicitly names an env file; wildcard patterns such as **/.e* stay allowed.
    const p = String(ti.path ?? ""); const g = String((tool === "Grep" ? ti.glob : ti.pattern) ?? "");
    if (isEnvFile(p) || (tool === "Grep" ? grepGlobMayMatchEnv(g) : namesEnv(g))) {
      deny(`${tool} on environment files is not allowed (only .env.example).`);
    }
  } else if (["Read", "Edit", "Write", "MultiEdit", "NotebookEdit"].includes(tool)) {
    const fp = ti.file_path ?? ti.notebook_path ?? "";
    if (isEnvFile(fp)) deny(`Access to environment file \`${path.basename(fp)}\` is not allowed (only .env.example, names only).`);
    if (tool !== "Read" && !/[\\/]\.claude[\\/]hooks[\\/]/.test(fp)) {
      const text = [ti.content, ti.new_string, ti.new_source, ...(ti.edits ?? []).map((e) => e.new_string)].filter(Boolean).join("\n");
      const hit = findSecret(text);
      if (hit) deny(`Content appears to contain a secret (${hit}). Use environment variables; never write values into files.`);
    }
  }
  process.exit(0);
});
}
