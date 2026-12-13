import { act, fireEvent, render, screen } from "@testing-library/react";
import { useState } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import ErrorBoundary from "@/app/error";
import { FailureState } from "@/components/states/failure-state";

const refresh = vi.hoisted(() => vi.fn());

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh }) }));

/** A page whose body is a failure state until the test "loads" the content. */
function Page({ onReady }: { onReady: (load: () => void) => void }) {
  const [loaded, setLoaded] = useState(false);
  onReady(() => setLoaded(true));
  return (
    <main id="main-content" tabIndex={-1}>
      <h1>Yoga</h1>
      {loaded ? (
        <p>Cat-Cow</p>
      ) : (
        <FailureState headingLevel={2} title="Could not load" message="Please try again." />
      )}
    </main>
  );
}

describe("focus after Try again (#19)", () => {
  beforeEach(() => {
    refresh.mockReset();
  });

  it("moves focus to the page h1 when a successful retry replaces the failure state", () => {
    let load = () => {};
    render(<Page onReady={(fn) => (load = fn)} />);
    const button = screen.getByRole("button", { name: "Try again" });
    button.focus();
    fireEvent.click(button);
    expect(refresh).toHaveBeenCalledTimes(1);
    act(() => load());
    const heading = screen.getByRole("heading", { level: 1, name: "Yoga" });
    expect(heading).toHaveFocus();
    expect(heading).toHaveAttribute("tabindex", "-1");
  });

  it("keeps focus on Try again when the failure state stays", () => {
    render(<Page onReady={() => {}} />);
    const button = screen.getByRole("button", { name: "Try again" });
    button.focus();
    fireEvent.click(button);
    expect(button).toHaveFocus();
  });

  it("does not move focus when the failure state goes away without a retry", () => {
    let load = () => {};
    render(
      <>
        <Page onReady={(fn) => (load = fn)} />
        <button type="button">Elsewhere</button>
      </>,
    );
    const elsewhere = screen.getByRole("button", { name: "Elsewhere" });
    elsewhere.focus();
    act(() => load());
    expect(elsewhere).toHaveFocus();
  });

  it("does not take focus from an element the user moved to", () => {
    let load = () => {};
    render(
      <>
        <Page onReady={(fn) => (load = fn)} />
        <button type="button">Elsewhere</button>
      </>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    const elsewhere = screen.getByRole("button", { name: "Elsewhere" });
    elsewhere.focus();
    act(() => load());
    expect(elsewhere).toHaveFocus();
  });

  it("the app error boundary also hands focus to the page h1 after a successful retry", () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    function Boundary() {
      const [failed, setFailed] = useState(true);
      return (
        <main id="main-content" tabIndex={-1}>
          {failed ? (
            <ErrorBoundary error={new Error("boom")} retry={() => setFailed(false)} />
          ) : (
            <h1>Recovered page</h1>
          )}
        </main>
      );
    }
    render(<Boundary />);
    const button = screen.getByRole("button", { name: "Try again" });
    button.focus();
    fireEvent.click(button);
    expect(screen.getByRole("heading", { level: 1, name: "Recovered page" })).toHaveFocus();
  });
});
