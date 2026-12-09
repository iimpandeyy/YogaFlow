import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import YogaLoading from "@/app/yoga/loading";
import YogaPage from "@/app/yoga/page";
import { listPractices, type ContentErrorKind, type Practice } from "@/lib/content";
import { mapPracticeRow } from "@/lib/content/mapping";
import type { PracticeRow } from "@/lib/content/types";
import { secondYogaRow, yogaRow } from "../fixtures/practice-rows";

vi.mock("@/lib/content", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/content")>()),
  listPractices: vi.fn(),
}));

vi.mock("next/server", () => ({ connection: vi.fn(async () => {}) }));

const refresh = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

function toPractice(row: PracticeRow): Practice {
  const practice = mapPracticeRow(row);
  if (!practice) throw new Error(`fixture ${row.slug} does not match the content contract`);
  return practice;
}

// Deliberately not alphabetical: the page must keep the data-access layer's order.
const YOGA_FIXTURES = [toPractice(yogaRow), toPractice(secondYogaRow)];

const listPracticesMock = vi.mocked(listPractices);

async function renderYogaPage() {
  render(await YogaPage());
}

beforeEach(() => {
  listPracticesMock.mockReset();
  refresh.mockReset();
});

describe("Yoga Library page", () => {
  it("lists every Yoga practice with its title and difficulty, in data-layer order", async () => {
    listPracticesMock.mockResolvedValue({ ok: true, data: YOGA_FIXTURES });
    await renderYogaPage();

    expect(listPracticesMock).toHaveBeenCalledWith("Yoga");
    expect(screen.getByRole("heading", { level: 1, name: "Yoga" })).toBeInTheDocument();
    const hero = screen.getByRole("region", { name: "Yoga" });
    expect(within(hero).getByText("Yoga Library")).toBeInTheDocument();
    expect(within(hero).getByText("Move with strength, balance & intention.")).toBeInTheDocument();
    // The library size comes from the data-access layer, never a fixed number.
    expect(
      within(hero).getByText(
        "Explore 2 guided practices for mobility, strength, balance and recovery.",
      ),
    ).toBeInTheDocument();
    expect(within(hero).getByText("2 Practices")).toBeInTheDocument();
    expect(screen.getByText("Find your next movement.")).toBeInTheDocument();

    const cards = screen.getAllByRole("article");
    expect(cards).toHaveLength(YOGA_FIXTURES.length);
    YOGA_FIXTURES.forEach((practice, index) => {
      const card = cards[index];
      // h2 under the page h1: no skipped heading level.
      expect(within(card).getByRole("heading", { level: 2, name: practice.title })).toBeVisible();
      // The badge carries the difficulty for assistive tech ("Difficulty: Beginner"); the
      // metadata row repeats it visually only (aria-hidden), next to the real body focus.
      expect(within(card).getByText("Difficulty:").parentElement).toHaveTextContent(
        `Difficulty: ${practice.difficulty!}`,
      );
      expect(within(card).getByText("Body focus:").parentElement).toHaveTextContent(
        practice.bodyFocus.join(", "),
      );
    });
  });

  it("links each card to that practice's details route", async () => {
    listPracticesMock.mockResolvedValue({ ok: true, data: YOGA_FIXTURES });
    await renderYogaPage();

    for (const practice of YOGA_FIXTURES) {
      expect(screen.getByRole("link", { name: practice.title })).toHaveAttribute(
        "href",
        `/yoga/${practice.slug}`,
      );
    }
  });

  it.each<ContentErrorKind>(["query-failed", "not-configured", "invalid-data"])(
    "shows a neutral failure state with Try again and a way Home (%s)",
    async (kind) => {
      listPracticesMock.mockResolvedValue({
        ok: false,
        reason: "error",
        error: { kind, message: "SECRET-DIAGNOSTIC-DETAIL" },
      });
      await renderYogaPage();

      expect(screen.getByRole("heading", { level: 1, name: "Yoga" })).toBeInTheDocument();
      expect(
        screen.getByRole("heading", { level: 2, name: "Yoga practices could not be loaded" }),
      ).toBeInTheDocument();
      expect(screen.getByRole("alert")).toHaveTextContent(
        "Something went wrong while loading Yoga practices. Please try again.",
      );
      expect(screen.queryByText("Find your next movement.")).toBeNull();
      expect(screen.queryByText(/SECRET-DIAGNOSTIC-DETAIL/)).toBeNull();
      expect(screen.queryAllByRole("article")).toHaveLength(0);

      fireEvent.click(screen.getByRole("button", { name: "Try again" }));
      expect(refresh).toHaveBeenCalledTimes(1);
      expect(screen.getByRole("link", { name: "Go to Home" })).toHaveAttribute("href", "/");
    },
  );

  it("shows the empty state when there are no Yoga practices", async () => {
    listPracticesMock.mockResolvedValue({ ok: true, data: [] });
    const { container } = render(await YogaPage());

    expect(container.querySelector('[data-state="empty"]')).not.toBeNull();
    expect(
      screen.getByRole("heading", { level: 2, name: "No Yoga practices yet" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Please check back later.")).toBeInTheDocument();
    expect(screen.queryByText("Find your next movement.")).toBeNull();
    expect(screen.queryAllByRole("article")).toHaveLength(0);
  });
});

describe("Yoga Library search and filters (#12)", () => {
  // secondYogaRow: "Another Test Pose", Intermediate, Core. yogaRow: "Test Yoga Pose", Beginner,
  // Back + Hips.
  async function renderWithFixtures() {
    listPracticesMock.mockResolvedValue({ ok: true, data: YOGA_FIXTURES });
    await renderYogaPage();
  }

  const count = () => screen.getByRole("status");
  const search = () => screen.getByRole("searchbox", { name: "Search Yoga" });

  it("offers labelled search, difficulty, and body focus controls with only present values", async () => {
    await renderWithFixtures();

    expect(screen.getByRole("search", { name: "Search and filter Yoga practices" })).toBeVisible();
    expect(search()).toBeVisible();
    const difficulty = screen.getByRole("combobox", { name: "Difficulty" });
    expect(
      within(difficulty)
        .getAllByRole("option")
        .map((o) => o.textContent),
    ).toEqual(["All difficulties", "Beginner", "Intermediate"]);
    const bodyFocus = screen.getByRole("combobox", { name: "Body focus" });
    expect(
      within(bodyFocus)
        .getAllByRole("option")
        .map((o) => o.textContent),
    ).toEqual(["All body focus areas", "Back", "Hips", "Core"]);
    expect(count()).toHaveTextContent("2 practices");
    expect(screen.queryByRole("button", { name: "Clear all" })).toBeNull();
  });

  it("offers quick filter chips for the existing difficulty and body-focus values only", async () => {
    await renderWithFixtures();
    const quick = screen.getByRole("group", { name: "Quick filters" });
    expect(
      within(quick)
        .getAllByRole("button")
        .map((b) => b.textContent),
    ).toEqual(["Beginner", "Intermediate", "Back", "Hips", "Core"]);

    // A chip sets the same filter as the select, and pressing it again clears it.
    const core = within(quick).getByRole("button", { name: "Core" });
    expect(core).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(core);
    expect(core).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("combobox", { name: "Body focus" })).toHaveValue("Core");
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(count()).toHaveTextContent("Showing 1 of 2 practices");
    fireEvent.click(core);
    expect(screen.getByRole("combobox", { name: "Body focus" })).toHaveValue("");
    expect(screen.getAllByRole("article")).toHaveLength(2);

    fireEvent.click(within(quick).getByRole("button", { name: "Intermediate" }));
    expect(screen.getByRole("combobox", { name: "Difficulty" })).toHaveValue("Intermediate");
    expect(screen.getByRole("link", { name: "Another Test Pose" })).toBeInTheDocument();
  });

  it("narrows by search case-insensitively and shows the count and an active-search chip", async () => {
    await renderWithFixtures();

    fireEvent.change(search(), { target: { value: "ANOTHER" } });

    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Another Test Pose" })).toBeInTheDocument();
    expect(count()).toHaveTextContent("Showing 1 of 2 practices");
    const chips = screen.getByRole("list", { name: "Active search and filters" });
    expect(
      within(chips).getByRole("button", { name: "Remove Search: “ANOTHER”" }),
    ).toHaveTextContent("Search: “ANOTHER”");
  });

  it("combines filters, and clearing one restores matching items", async () => {
    await renderWithFixtures();

    fireEvent.change(screen.getByRole("combobox", { name: "Difficulty" }), {
      target: { value: "Beginner" },
    });
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Test Yoga Pose" })).toBeInTheDocument();

    fireEvent.change(screen.getByRole("combobox", { name: "Body focus" }), {
      target: { value: "Core" },
    });
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(count()).toHaveTextContent("Showing 0 of 2 practices");

    fireEvent.click(screen.getByRole("button", { name: "Remove Difficulty: Beginner" }));
    expect(screen.getAllByRole("article")).toHaveLength(1);
    expect(screen.getByRole("link", { name: "Another Test Pose" })).toBeInTheDocument();
    expect(screen.getByRole("combobox", { name: "Difficulty" })).toHaveValue("");
    expect(search()).toHaveFocus();
  });

  it("shows a no-results state whose recovery action restores the full list", async () => {
    await renderWithFixtures();

    fireEvent.change(search(), { target: { value: "no such pose" } });

    const empty = screen
      .getByRole("heading", { level: 2, name: "No Yoga practices match your search" })
      .closest("[data-state]");
    expect(empty).toHaveAttribute("data-state", "no-results");
    expect(screen.queryAllByRole("article")).toHaveLength(0);
    expect(screen.queryByText("Find your next movement.")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "Clear search and filters" }));

    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(search()).toHaveValue("");
    expect(search()).toHaveFocus();
    expect(count()).toHaveTextContent("2 practices");
    expect(screen.queryByRole("list", { name: "Active search and filters" })).toBeNull();
  });

  it("Clear all resets search and every filter", async () => {
    await renderWithFixtures();

    fireEvent.change(search(), { target: { value: "pose" } });
    fireEvent.change(screen.getByRole("combobox", { name: "Body focus" }), {
      target: { value: "Hips" },
    });
    expect(screen.getAllByRole("article")).toHaveLength(1);

    fireEvent.click(screen.getByRole("button", { name: "Clear all" }));

    expect(screen.getAllByRole("article")).toHaveLength(2);
    expect(search()).toHaveValue("");
    expect(screen.getByRole("combobox", { name: "Body focus" })).toHaveValue("");
    expect(screen.queryByRole("button", { name: "Clear all" })).toBeNull();
    // The activated button is gone, so focus must land somewhere useful.
    expect(search()).toHaveFocus();
  });

  it("uses filter-specific no-results copy when no search text is active", async () => {
    await renderWithFixtures();

    fireEvent.change(screen.getByRole("combobox", { name: "Difficulty" }), {
      target: { value: "Intermediate" },
    });
    fireEvent.change(screen.getByRole("combobox", { name: "Body focus" }), {
      target: { value: "Hips" },
    });

    expect(
      screen.getByRole("heading", { level: 2, name: "No Yoga practices match your filters" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        "Try a different filter, or clear your search and filters to see all 2 practices.",
      ),
    ).toBeInTheDocument();
  });

  it("does not render search or filters on the failure or empty states", async () => {
    listPracticesMock.mockResolvedValue({ ok: true, data: [] });
    await renderYogaPage();
    expect(screen.queryByRole("search")).toBeNull();
  });
});

describe("Yoga Library loading state", () => {
  it("shows the page heading and an announced loading message", () => {
    render(<YogaLoading />);
    expect(screen.getByRole("heading", { level: 1, name: "Yoga" })).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Loading Yoga practices");
  });
});
