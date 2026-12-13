// @vitest-environment node
import { renderToReadableStream } from "react-dom/server.edge";
import { beforeEach, describe, expect, it, vi } from "vitest";
import HomePage from "@/app/page";
import { PracticeCount } from "@/components/home/practice-count";
import { listPractices, type Practice, type PracticeType } from "@/lib/content";

/**
 * Home's practice counts stream in after the page (#57). These tests server-render Home the way
 * Next.js streams it: the shell first, then each count when its read finishes.
 */

vi.mock("@/lib/content", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/content")>()),
  listPractices: vi.fn(),
}));

vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

const listPracticesMock = vi.mocked(listPractices);

const SIZES: Record<PracticeType, number> = { Yoga: 30, Breathwork: 1, Meditation: 4 };

function succeedFor(type: PracticeType) {
  return { ok: true as const, data: Array.from({ length: SIZES[type] }, () => ({}) as Practice) };
}

/** The whole streamed document, once every count has resolved (or failed). */
async function renderAll(): Promise<string> {
  const stream = await renderToReadableStream(<HomePage />);
  await stream.allReady;
  return new Response(stream).text();
}

/**
 * Everything the stream sends before it stalls waiting for content: the shell that reaches the
 * browser while no count has resolved yet.
 */
async function renderShell(): Promise<string> {
  const stream = await renderToReadableStream(<HomePage />, { onError: () => {} });
  const reader = stream.getReader();
  const decoder = new TextDecoder();
  const stalled = Symbol("stalled");
  let html = "";
  for (;;) {
    const next = await Promise.race([
      reader.read(),
      new Promise<typeof stalled>((resolve) => setTimeout(() => resolve(stalled), 200)),
    ]);
    if (next === stalled || next.done) break;
    html += decoder.decode(next.value, { stream: true });
  }
  await reader.cancel();
  return html;
}

beforeEach(() => {
  listPracticesMock.mockReset();
  listPracticesMock.mockImplementation(async (type) => succeedFor(type));
});

describe("Home practice counts (streamed)", () => {
  it("sends the hero and every entry point without waiting for the counts", async () => {
    // The counts never arrive: the shell must not depend on them.
    listPracticesMock.mockImplementation(() => new Promise(() => {}));
    const shell = await renderShell();
    expect(shell).toMatch(/<h1[^>]*>Yoga<span[^>]*>Flow<\/span><\/h1>/);
    for (const href of ["/yoga", "/breathwork", "/meditation", "/favorites", "/routine"]) {
      expect(shell).toContain(`href="${href}"`);
    }
    expect(shell).not.toMatch(/\d+ practices?</);
  });

  it("streams in each library's count from the data-access layer", async () => {
    const html = await renderAll();
    // Shown in the hero and on each practice-area card, in title case.
    expect(html.match(/>30 Practices</g)).toHaveLength(2);
    expect(html.match(/>1 Practice</g)).toHaveLength(2);
    expect(html.match(/>4 Practices</g)).toHaveLength(2);
    expect(new Set(listPracticesMock.mock.calls.map(([type]) => type))).toEqual(
      new Set(["Breathwork", "Meditation", "Yoga"]),
    );
  });

  it("omits a count, and renders no error, when its read fails or throws", async () => {
    listPracticesMock.mockImplementation(async (type) => {
      if (type === "Breathwork") {
        return { ok: false, reason: "error", error: { kind: "query-failed", message: "boom" } };
      }
      if (type === "Meditation") throw new Error("network down");
      return succeedFor(type);
    });
    const html = await renderAll();
    expect(html).toContain("30 Practices");
    expect(html).not.toMatch(/>1 Practice</);
    expect(html).not.toContain("4 Practices");
    expect(html).not.toContain("boom");
    expect(html).not.toContain("network down");
    expect(html).not.toContain('role="alert"');
    for (const href of ["/yoga", "/breathwork", "/meditation"]) {
      expect(html).toContain(`href="${href}"`);
    }
  });
});

describe("PracticeCount", () => {
  it("renders the count for one type", async () => {
    expect(await PracticeCount({ type: "Breathwork" })).not.toBeNull();
    expect(listPracticesMock).toHaveBeenCalledWith("Breathwork");
  });

  it("renders nothing when the read fails or throws", async () => {
    listPracticesMock.mockResolvedValueOnce({
      ok: false,
      reason: "error",
      error: { kind: "not-configured", message: "Missing" },
    });
    expect(await PracticeCount({ type: "Yoga" })).toBeNull();
    listPracticesMock.mockRejectedValueOnce(new Error("down"));
    expect(await PracticeCount({ type: "Yoga" })).toBeNull();
  });
});
