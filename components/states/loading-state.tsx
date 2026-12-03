type LoadingStateProps = {
  /** Visible, announced text, for example "Loading practices". Callers supply the copy. */
  label: string;
  /** Number of placeholder card outlines to show while loading. Defaults to 3. */
  placeholderCount?: number;
  /** Shape of the decorative placeholders: a card grid, or a practice details page. */
  variant?: "cards" | "detail";
};

const bar = "rounded-full bg-sand-200";

/**
 * Reusable loading state for libraries and saved views (RC-09): never a blank interface.
 * The label is visible text inside a polite live region; the placeholder shapes are decorative
 * and mirror the practice card and details layouts. The pulse runs only when motion is allowed.
 */
export function LoadingState({
  label,
  placeholderCount = 3,
  variant = "cards",
}: LoadingStateProps) {
  return (
    <div data-state="loading">
      <p role="status" className="font-medium text-muted">
        {label}
      </p>
      {variant === "detail" ? (
        <div
          aria-hidden="true"
          className="mt-6 grid gap-8 motion-safe:animate-pulse lg:grid-cols-2 lg:gap-12"
        >
          <div className="aspect-[4/3] rounded-3xl bg-sand-100 ring-1 ring-sand-200" />
          <div className="flex flex-col justify-center gap-4">
            <div className={`h-6 w-40 ${bar}`} />
            <div className={`h-10 w-3/4 ${bar}`} />
            <div className={`h-4 w-full ${bar}`} />
            <div className={`h-4 w-5/6 ${bar}`} />
            <div className="mt-4 flex gap-3">
              <div className="h-12 w-44 rounded-full bg-sand-200" />
              <div className="h-12 w-40 rounded-full bg-sand-200" />
            </div>
          </div>
        </div>
      ) : (
        <ul aria-hidden="true" className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {Array.from({ length: placeholderCount }, (_, index) => (
            <li
              key={index}
              className="overflow-hidden rounded-[1.25rem] border border-sand-200 bg-white shadow-card motion-safe:animate-pulse"
            >
              <div className="aspect-[4/3] bg-sand-100" />
              <div className="space-y-3 p-5">
                <div className={`h-5 w-2/3 ${bar}`} />
                <div className="flex gap-2">
                  <div className={`h-5 w-16 ${bar}`} />
                  <div className={`h-5 w-20 ${bar}`} />
                </div>
                <div className={`h-3 w-full ${bar}`} />
                <div className={`h-3 w-4/5 ${bar}`} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
