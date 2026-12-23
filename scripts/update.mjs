// Rewrites the "Recently updated" list in README.md from the public GitHub API.
import { readFileSync, writeFileSync } from "node:fs";

const user = process.env.GITHUB_REPOSITORY_OWNER ?? "Khanhnlenguyen";
const START = "<!-- repos:start -->";
const END = "<!-- repos:end -->";

async function getRepos() {
  if (process.env.REPOS_JSON) return JSON.parse(readFileSync(process.env.REPOS_JSON, "utf8"));
  const headers = { Accept: "application/vnd.github+json", "User-Agent": user };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=100`, { headers });
  if (!res.ok) throw new Error(`GitHub API answered ${res.status}`);
  return res.json();
}

const day = new Intl.DateTimeFormat("en-GB", {
  day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Ho_Chi_Minh",
});

const lines = (await getRepos())
  .filter((r) => !r.fork && !r.archived && !r.private && r.name.toLowerCase() !== user.toLowerCase())
  .sort((a, b) => b.pushed_at.localeCompare(a.pushed_at))
  .slice(0, 5)
  .map((r) => `- [${r.name}](${r.html_url})${r.language ? ` · ${r.language}` : ""} · ${day.format(new Date(r.pushed_at))}`);

const readme = readFileSync("README.md", "utf8");
const from = readme.indexOf(START);
const to = readme.indexOf(END);
if (from < 0 || to < from) throw new Error("README.md is missing the repos markers");
if (!lines.length) throw new Error("No public repositories found, README left unchanged");

const next = `${readme.slice(0, from + START.length)}\n${lines.join("\n")}\n${readme.slice(to)}`;
if (next !== readme) writeFileSync("README.md", next);
console.log(next === readme ? "Nothing new" : lines.join("\n"));
