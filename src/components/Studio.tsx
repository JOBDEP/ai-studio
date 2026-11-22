"use client";

import { useMemo, useState } from "react";
import { MODELS, ModelKind, ModelSpec } from "@/lib/models";
import BudgetMeter from "@/components/BudgetMeter";

interface GalleryItem {
  id: string;
  kind: ModelKind;
  prompt: string;
  url: string;
  costUsd: number;
}

const ASPECT_RATIOS = ["1:1", "16:9", "9:16", "4:3"];

const CATEGORIES: { kind: ModelKind; title: string; blurb: string; icon: string }[] = [
  { kind: "image", title: "Images", blurb: "Stills, art & product shots", icon: "🖼️" },
  { kind: "video", title: "Videos", blurb: "Short animated clips", icon: "🎬" },
];

function splitLabel(label: string) {
  const i = label.indexOf(" (");
  return i === -1 ? { name: label, tag: "" } : { name: label.slice(0, i), tag: label.slice(i + 2, -1) };
}

function cheapestFor(kind: ModelKind) {
  return Math.min(...MODELS.filter((m) => m.kind === kind).map((m) => m.estCostUsd));
}

function badgeFor(model: ModelSpec, list: ModelSpec[]) {
  const prices = list.map((m) => m.estCostUsd);
  if (model.estCostUsd === Math.min(...prices)) return { text: "Cheapest", cls: "bg-accent2 text-navy" };
  if (model.estCostUsd === Math.max(...prices)) return { text: "Top quality", cls: "bg-brand text-white" };
  return null;
}

export default function Studio() {
  const [kind, setKind] = useState<ModelKind>("image");
  const [modelId, setModelId] = useState(MODELS.find((m) => m.kind === "image")!.id);
  const [aspectRatio, setAspectRatio] = useState("1:1");
  const [idea, setIdea] = useState("");
  const [prompt, setPrompt] = useState("");
  const [enhancing, setEnhancing] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [refreshKey, setRefreshKey] = useState(0);

  const modelsForKind = useMemo(
    () => MODELS.filter((m) => m.kind === kind).sort((a, b) => a.estCostUsd - b.estCostUsd),
    [kind]
  );
  const activeModel = useMemo(() => MODELS.find((m) => m.id === modelId), [modelId]);

  function switchKind(next: ModelKind) {
    setKind(next);
    setModelId(MODELS.find((m) => m.kind === next)!.id);
    setError(null);
  }

  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleEnhance() {
    if (!idea.trim()) return;
    setEnhancing(true);
    setError(null);
    try {
      const res = await fetch("/api/enhance-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, kind }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to enhance prompt.");
      setPrompt(data.prompt);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to enhance prompt.");
    } finally {
      setEnhancing(false);
    }
  }

  async function handleGenerate() {
    const finalPrompt = prompt.trim() || idea.trim();
    if (!finalPrompt) {
      setError("Write an idea or prompt first.");
      return;
    }
    setGenerating(true);
    setError(null);
    try {
      const endpoint = kind === "image" ? "/api/generate-image" : "/api/generate-video";
      const body =
        kind === "image"
          ? { prompt: finalPrompt, modelId, aspectRatio }
          : { prompt: finalPrompt, modelId };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed.");

      setGallery((prev) => [
        { id: crypto.randomUUID(), kind, prompt: finalPrompt, url: data.url, costUsd: data.costUsd },
        ...prev,
      ]);
      setRefreshKey((k) => k + 1);
      scrollTo("gallery");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Generation failed.");
    } finally {
      setGenerating(false);
    }
  }

  const active = activeModel ? splitLabel(activeModel.label) : null;

  return (
    <div className="min-h-screen bg-soft text-ink">
      {/* Top nav */}
      <header className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-line">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <button onClick={() => scrollTo("top")} className="flex items-center gap-2">
              <span className="grid place-items-center w-8 h-8 rounded-xl bg-navy text-accent font-extrabold">
                A
              </span>
              <span className="text-xl font-extrabold tracking-tight whitespace-nowrap">AI Studio</span>
            </button>
            <nav className="hidden md:flex gap-6 text-sm font-semibold text-muted">
              <button onClick={() => scrollTo("compare")} className="hover:text-ink">Compare models</button>
              <button onClick={() => scrollTo("create")} className="hover:text-ink">Create</button>
              <button onClick={() => scrollTo("gallery")} className="hover:text-ink">Gallery</button>
            </nav>
          </div>
          <BudgetMeter refreshKey={refreshKey} />
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="bg-navy text-white">
        <div className="max-w-6xl mx-auto px-5 pt-14 pb-20">
          <p className="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent">
            Save on every generation
          </p>
          <h1 className="mt-4 max-w-2xl text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">
            Compare AI models. <span className="text-accent">Create for less.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/75">
            See what every image and video model really costs, pick the best deal, and generate — all inside a
            hard monthly budget.
          </p>

          <p className="mt-10 mb-3 text-sm font-bold text-white/80">What do you want to make?</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
            {CATEGORIES.map((c) => {
              const selected = kind === c.kind;
              return (
                <button
                  key={c.kind}
                  onClick={() => {
                    switchKind(c.kind);
                    scrollTo("compare");
                  }}
                  className={`group text-left rounded-2xl p-5 bg-white text-ink transition ring-4 ${
                    selected ? "ring-accent" : "ring-transparent hover:ring-white/30"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <span className="text-3xl">{c.icon}</span>
                    <span className="text-xs font-bold text-muted">
                      from <span className="text-ink text-base">${cheapestFor(c.kind).toFixed(3)}</span>
                    </span>
                  </div>
                  <p className="mt-3 text-xl font-extrabold">{c.title}</p>
                  <p className="text-sm text-muted">{c.blurb}</p>
                  <p className="mt-3 text-sm font-bold text-brand group-hover:underline">Compare {c.title.toLowerCase()} →</p>
                </button>
              );
            })}
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/70">
            <li>✓ Live prices from fal.ai</li>
            <li>✓ Prompts polished by Claude</li>
            <li>✓ Hard monthly spend cap</li>
          </ul>
        </div>
      </section>

      {/* Compare */}
      <section id="compare" className="max-w-6xl mx-auto px-5 -mt-8 scroll-mt-20">
        <div className="rounded-3xl bg-white shadow-card p-5 md:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                Compare {kind} models
              </h2>
              <p className="text-sm text-muted mt-1">
                {modelsForKind.length} models · sorted by price per generation
              </p>
            </div>
            <div className="flex rounded-full bg-soft p-1 border border-line">
              {(["image", "video"] as ModelKind[]).map((k) => (
                <button
                  key={k}
                  onClick={() => switchKind(k)}
                  className={`px-5 py-2 rounded-full text-sm font-bold capitalize transition ${
                    kind === k ? "bg-navy text-white" : "text-muted hover:text-ink"
                  }`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {modelsForKind.map((m) => {
              const { name, tag } = splitLabel(m.label);
              const badge = badgeFor(m, modelsForKind);
              const selected = m.id === modelId;
              return (
                <div
                  key={m.id}
                  className={`relative rounded-2xl border-2 p-5 grid gap-4 md:grid-cols-[1fr_150px_150px_170px] md:items-center transition ${
                    selected ? "border-brand bg-brand/[0.03]" : "border-line hover:border-navy/30"
                  }`}
                >
                  {badge && (
                    <span className={`absolute -top-3 left-5 rounded-full px-3 py-0.5 text-xs font-extrabold ${badge.cls}`}>
                      {badge.text}
                    </span>
                  )}
                  <div>
                    <p className="text-lg font-extrabold">{name}</p>
                    {tag && <p className="text-xs font-bold uppercase tracking-wide text-brand">{tag}</p>}
                    <p className="text-sm text-muted mt-1">{m.description}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted">Per generation</p>
                    <p className="text-2xl font-extrabold">${m.estCostUsd.toFixed(3)}</p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted">With $10 you get</p>
                    <p className="text-2xl font-extrabold">
                      ≈{Math.floor(10 / m.estCostUsd).toLocaleString()}
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setModelId(m.id);
                      scrollTo("create");
                    }}
                    className={`w-full rounded-full py-3 text-sm font-extrabold transition ${
                      selected ? "bg-navy text-white" : "bg-accent text-navy hover:brightness-95"
                    }`}
                  >
                    {selected ? "✓ Selected" : "Choose this"}
                  </button>
                </div>
              );
            })}
          </div>
          <p className="text-xs text-muted mt-4">
            Prices are estimates based on published fal.ai rates and may change.
          </p>
        </div>
      </section>

      {/* Create */}
      <section id="create" className="max-w-6xl mx-auto px-5 py-14 scroll-mt-20">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">Create in 3 easy steps</h2>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 items-start">
          <div className="rounded-3xl bg-white shadow-card p-5 md:p-8 space-y-8">
            <Step n={1} title="Describe your idea">
              <textarea
                value={idea}
                onChange={(e) => setIdea(e.target.value)}
                placeholder="e.g. a cat astronaut floating above a neon city"
                rows={3}
                className="w-full rounded-xl border-2 border-line bg-soft px-4 py-3 text-base resize-none focus:outline-none focus:border-brand"
              />
              <button
                onClick={handleEnhance}
                disabled={enhancing || !idea.trim()}
                className="mt-3 rounded-full border-2 border-navy px-4 py-2 text-sm font-bold hover:bg-navy hover:text-white transition disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-ink"
              >
                {enhancing ? "Enhancing…" : "✨ Enhance with Claude"}
              </button>
            </Step>

            <Step n={2} title="Fine-tune the prompt">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Enhanced or hand-written prompt sent to the model"
                rows={4}
                className="w-full rounded-xl border-2 border-line bg-soft px-4 py-3 text-base resize-none focus:outline-none focus:border-brand"
              />
              {kind === "image" && (
                <div className="mt-4">
                  <p className="text-sm font-bold mb-2">Aspect ratio</p>
                  <div className="flex gap-2 flex-wrap">
                    {ASPECT_RATIOS.map((ar) => (
                      <button
                        key={ar}
                        onClick={() => setAspectRatio(ar)}
                        className={`rounded-full px-4 py-1.5 text-sm font-bold border-2 transition ${
                          aspectRatio === ar
                            ? "border-navy bg-navy text-white"
                            : "border-line text-muted hover:border-navy/40"
                        }`}
                      >
                        {ar}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </Step>

            <Step n={3} title={`Generate your ${kind}`}>
              {error && (
                <div className="mb-3 text-sm font-semibold text-red-700 bg-red-50 border-2 border-red-200 rounded-xl px-4 py-3">
                  {error}
                </div>
              )}
              <button
                onClick={handleGenerate}
                disabled={generating}
                className="w-full rounded-full bg-accent py-4 text-base font-extrabold text-navy hover:brightness-95 transition disabled:opacity-50"
              >
                {generating ? "Generating…" : `Generate ${kind} →`}
              </button>
            </Step>
          </div>

          {/* Summary card */}
          <aside className="lg:sticky lg:top-24 rounded-3xl bg-navy text-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-accent">Your choice</p>
            {active && activeModel && (
              <>
                <p className="mt-2 text-xl font-extrabold">{active.name}</p>
                {active.tag && <p className="text-sm text-white/60">{active.tag}</p>}
                <div className="my-5 h-px bg-white/15" />
                <dl className="space-y-2 text-sm">
                  <Row label="Type" value={kind === "image" ? "Image" : "Video"} />
                  {kind === "image" && <Row label="Aspect ratio" value={aspectRatio} />}
                  <Row label="Cost" value={`$${activeModel.estCostUsd.toFixed(3)}`} big />
                </dl>
              </>
            )}
            <button
              onClick={() => scrollTo("compare")}
              className="mt-6 text-sm font-bold text-accent hover:underline"
            >
              Change model
            </button>
          </aside>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="max-w-6xl mx-auto px-5 pb-16 scroll-mt-20">
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-6">Your creations</h2>
        {gallery.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-line bg-white p-12 text-center">
            <p className="text-lg font-bold">Nothing here yet</p>
            <p className="text-sm text-muted mt-1">Pick a model and generate your first {kind}.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {gallery.map((item) => (
              <div key={item.id} className="rounded-2xl overflow-hidden bg-white shadow-card">
                {item.kind === "image" ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={item.url} alt={item.prompt} className="w-full aspect-square object-cover" />
                ) : (
                  <video src={item.url} controls className="w-full aspect-square object-cover" />
                )}
                <div className="p-3">
                  <p className="text-sm text-muted line-clamp-2">{item.prompt}</p>
                  <p className="mt-2 inline-block rounded-full bg-soft px-2 py-0.5 text-xs font-bold">
                    ${item.costUsd.toFixed(3)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="bg-navy text-white/60 text-sm">
        <div className="max-w-6xl mx-auto px-5 py-8 flex flex-wrap justify-between gap-4">
          <p>
            <span className="font-extrabold text-white">AI Studio</span> · Generation by fal.ai · Prompts by Claude
          </p>
          <p>Prices are estimates — always check current provider rates.</p>
        </div>
      </footer>
    </div>
  );
}

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4">
      <span className="shrink-0 grid place-items-center w-9 h-9 rounded-full bg-accent text-navy font-extrabold">
        {n}
      </span>
      <div className="flex-1 min-w-0">
        <p className="text-lg font-extrabold mb-3 mt-1">{title}</p>
        {children}
      </div>
    </div>
  );
}

function Row({ label, value, big }: { label: string; value: string; big?: boolean }) {
  return (
    <div className="flex justify-between items-baseline">
      <dt className="text-white/60">{label}</dt>
      <dd className={big ? "text-2xl font-extrabold text-accent" : "font-bold"}>{value}</dd>
    </div>
  );
}
