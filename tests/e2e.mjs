import { chromium } from "@playwright/test";
import { mkdirSync } from "node:fs";

const BASE = "http://127.0.0.1:4173/Recall-Pathways/";
const OUT = "/tmp/recallpath-e2e";
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 3,
  isMobile: true,
  hasTouch: true,
  userAgent:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
});
const page = await context.newPage();
const dialog = () => page.getByRole("dialog");
const errors = [];
page.on("pageerror", (err) => errors.push(String(err)));
page.on("console", (msg) => {
  if (msg.type() === "error") errors.push(msg.text());
});

async function shot(name) {
  await page.screenshot({ path: `${OUT}/${name}.png`, fullPage: false });
}

await page.goto(BASE, { waitUntil: "networkidle" });
await page.getByRole("heading", { name: "Today’s path" }).waitFor();
await shot("today");

const manifest = await page.evaluate(async () => {
  const res = await fetch("/Recall-Pathways/manifest.webmanifest");
  return res.json();
});
if (manifest.display !== "standalone") throw new Error("manifest display");
if (manifest.name !== "RecallPath") throw new Error("manifest name");
if (manifest.start_url !== "/Recall-Pathways/") throw new Error("manifest start_url");
if (manifest.scope !== "/Recall-Pathways/") throw new Error("manifest scope");

const apple = await page.locator('link[rel="apple-touch-icon"]').getAttribute("href");
if (apple !== "/Recall-Pathways/apple-touch-icon.png") throw new Error("apple icon");

const sw = await page.evaluate(async () => {
  const reg = await navigator.serviceWorker.ready;
  return Boolean(reg.active);
});
if (!sw) throw new Error("service worker not active");

await page.getByRole("button", { name: "Got it" }).click();

await page.getByRole("button", { name: "Read", exact: true }).click();
await page.getByRole("heading", { name: "Read", exact: true }).waitFor();
await shot("read");

await page.getByRole("button", { name: /Why bread dough rises/ }).click();
await dialog().getByPlaceholder("Guess before you read").fill("Yeast makes gas that gluten traps.");
await dialog().getByRole("button", { name: "Read the passage" }).click();
await dialog().getByRole("button", { name: "Hide text and recall" }).click();
await dialog().locator("textarea").fill(
  "Yeast turns sugar into carbon dioxide. Gluten traps the gas. Salt and temperature matter. A poke test shows when the rise is ready.",
);
await dialog().getByRole("button", { name: "Grade key ideas" }).click();
for (const idea of await dialog().locator(".list-btn").all()) {
  await idea.click();
  await idea.click();
}
await dialog().getByRole("button", { name: "Comprehension questions" }).click();
const cards = dialog().locator(".card");
const count = await cards.count();
for (let i = 0; i < count; i += 1) {
  const card = cards.nth(i);
  const chips = card.locator(".chip");
  const n = await chips.count();
  if (n > 0) await chips.nth(1).click();
}
await dialog().getByRole("button", { name: "Explain the passage" }).click();
await dialog().locator("textarea").fill("Yeast gas inflates gluten, and salt plus temperature control the rise.");
await dialog().getByRole("button", { name: "Save and make cards from misses" }).click();
await dialog().getByRole("heading", { name: "Practice saved" }).waitFor();
await shot("passage-done");
await dialog().getByRole("button", { name: "Done" }).click();

await page.getByRole("button", { name: "Add" }).click();
await page.getByLabel("Title").fill("Harbor Notes");
await page.getByLabel("Author").fill("Ada Morse");
await page.getByRole("button", { name: "Save and start a session" }).click();
await dialog().getByRole("heading", { name: "Survey" }).waitFor();
await dialog().getByPlaceholder("Chapter 3 · Attention").fill("Chapter 1");
await dialog().getByPlaceholder("Why attention fails").fill("Why the library burned\nHow lending continued");
await dialog().getByRole("button", { name: "Next: turn headings into questions" }).click();
const guesses = dialog().locator("textarea");
const gCount = await guesses.count();
for (let i = 0; i < gCount; i += 1) await guesses.nth(i).fill("A guess before reading.");
await dialog().getByRole("button", { name: "Next: read the chunk" }).click();
await dialog().getByRole("button", { name: "I am ready to read" }).click();
await dialog().getByRole("button", { name: "Done reading — hide the text" }).click();
await dialog().getByLabel("Recall").fill("The library burned and lending continued from a church basement.");
await dialog().getByRole("button", { name: "Next: rate confidence" }).click();
await dialog().getByRole("button", { name: "Next: explain it" }).click();
const explain = dialog().locator("textarea");
await explain.nth(0).fill("A town kept reading after a fire.");
await explain.nth(1).fill("Shared books kept the habit alive.");
await explain.nth(2).fill("It connects to keeping notes after a disruption.");
await dialog().getByRole("button", { name: "Next: check against the text" }).click();
await dialog().getByLabel("Key ideas from the section").fill("The library burned\nLending continued in a basement");
await dialog().getByRole("button", { name: "Mark each idea" }).click();
for (const idea of await dialog().locator(".list-btn").all()) {
  await idea.click();
  await idea.click();
}
await dialog().getByRole("button", { name: "Next: synthesize" }).click();
await dialog().getByLabel("One to three sentences in your own words").fill("The town rebuilt a shared reading habit.");
await dialog().getByLabel("Where will you use this?").fill("When I lose my notes.");
await dialog().getByRole("button", { name: "Next: make cards" }).click();
await dialog().getByRole("button", { name: "Create cards and finish" }).click();
await page.getByRole("heading", { name: "Read", exact: true }).waitFor();

await page.getByRole("button", { name: "Sharpen", exact: true }).click();
await page.getByText("Practice chunking, a memory strategy.").waitFor();
await shot("sharpen");
await page.getByRole("button", { name: /Working Memory Chunking Span/ }).click();
await dialog().getByRole("button", { name: "Show the string" }).click();
await dialog().getByRole("heading", { name: "Hold this" }).waitFor();
await dialog().getByRole("heading", { name: "Write the string" }).waitFor({ timeout: 8000 });
await dialog().getByLabel("Digits in order, spaces optional").fill("00000");
await dialog().getByRole("button", { name: "Check" }).click();
await dialog().getByRole("button", { name: "Done" }).click();

await page.getByRole("button", { name: "Ready", exact: true }).click();
await page.getByRole("heading", { name: "Ready" }).waitFor();
await shot("ready");
await page.getByRole("button", { name: "Sigh · 1 min" }).click();
await dialog().getByText("Inhale through the nose").waitFor();
await shot("breath");
await dialog().getByRole("button", { name: "End" }).click();

await page.getByRole("button", { name: "Today", exact: true }).click();
await page.getByRole("button", { name: "Review due cards" }).click();
await shot("review-card");
await dialog().getByRole("button", { name: "Reveal" }).click();
await dialog().getByRole("button", { name: /Good/ }).click();
await shot("review");
for (let i = 0; i < 12; i += 1) {
  if (await dialog().getByRole("heading", { name: "Reviews clear" }).count()) break;
  const reveal = dialog().getByRole("button", { name: "Reveal" });
  if (await reveal.count()) {
    await reveal.click();
    await dialog().getByRole("button", { name: /Good/ }).click();
  }
}
await dialog().getByRole("button", { name: "Done" }).click();

await page.getByRole("button", { name: "Ready", exact: true }).click();
const downloadPromise = page.waitForEvent("download");
await page.getByRole("button", { name: "Export JSON" }).click();
const download = await downloadPromise;
const backupPath = `${OUT}/backup.json`;
await download.saveAs(backupPath);

page.on("dialog", (d) => d.accept());
const chooserPromise = page.waitForEvent("filechooser");
await page.getByText("Import JSON").click();
const chooser = await chooserPromise;
await chooser.setFiles(backupPath);
await page.getByText("Imported with merge.").waitFor();

await context.setOffline(true);
await page.reload({ waitUntil: "domcontentloaded" });
await page.getByText("RecallPath").first().waitFor();
await shot("offline");
await context.setOffline(false);

if (errors.length) {
  console.error(errors);
  throw new Error("page errors");
}

console.log("e2e ok", { backupPath, manifest: manifest.name });
await browser.close();
