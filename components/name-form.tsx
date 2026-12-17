"use client";

import { useRouter } from "next/navigation";
import { useId, useState } from "react";

const MAX_LENGTH = 40;

function clean(value: string): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_LENGTH);
}

const inputClass =
  "w-full min-h-12 rounded-2xl border-[3px] border-retro-ink/15 bg-retro-paper px-4 py-3 font-sans text-base text-retro-ink placeholder:text-retro-ink/30 transition-colors focus:border-retro-tomato focus:outline-none";

const labelClass =
  "font-sans text-[0.6rem] font-bold uppercase tracking-[0.28em] text-retro-tomato";

export function NameForm() {
  const router = useRouter();
  const firstId = useId();
  const lastId = useId();
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanFirst = clean(first);
    const cleanLast = clean(last);

    if (!cleanFirst && !cleanLast) {
      setError("Pop in a name so we know who the card is from.");
      return;
    }

    setError(null);
    setPending(true);
    const params = new URLSearchParams();
    if (cleanFirst) params.set("first", cleanFirst);
    if (cleanLast) params.set("last", cleanLast);
    router.push(`/?${params.toString()}`);
  }

  return (
    <main
      className="flex min-h-dvh w-full flex-col items-center justify-center px-4 py-10"
      style={{
        paddingLeft: "max(1rem, env(safe-area-inset-left))",
        paddingRight: "max(1rem, env(safe-area-inset-right))",
      }}
    >
      <div className="w-full max-w-[460px] rounded-[32px] border-[3px] border-retro-tomato/25 bg-retro-paper px-6 py-8 shadow-[0_26px_54px_-26px_rgba(94,38,18,0.5)] sm:px-9 sm:py-10">
        <div className="flex items-center gap-2">
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className="h-4 w-4 text-retro-green rc-twinkle"
          >
            <path
              d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-sans text-[0.6rem] font-bold uppercase tracking-[0.3em] text-retro-green">
            A retro e-card
          </span>
        </div>

        <h1 className="mt-3 font-heading text-[clamp(2.2rem,8vw,3.2rem)] leading-[0.85] tracking-[-0.02em] text-retro-tomato">
          Merry
          <br />
          Christmas
        </h1>

        <p className="mt-3 font-sans text-sm leading-relaxed text-retro-ink/65">
          Add your name and we will wrap it up in a twinkling card you can share
          by link.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <label htmlFor={firstId} className={labelClass}>
              First name
            </label>
            <input
              id={firstId}
              name="first"
              type="text"
              autoComplete="given-name"
              maxLength={MAX_LENGTH}
              placeholder="Akshansh"
              value={first}
              onChange={(event) => setFirst(event.target.value)}
              className={inputClass}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor={lastId} className={labelClass}>
              Last name
            </label>
            <input
              id={lastId}
              name="last"
              type="text"
              autoComplete="family-name"
              maxLength={MAX_LENGTH}
              placeholder="Gusain"
              value={last}
              onChange={(event) => setLast(event.target.value)}
              className={inputClass}
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="font-sans text-xs font-semibold text-retro-tomato"
            >
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="mt-1 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-retro-tomato px-6 py-3.5 font-sans text-xs font-bold uppercase tracking-[0.22em] text-retro-paper shadow-[0_5px_0_0_#b8331a] transition-transform duration-150 active:translate-y-[3px] active:shadow-none focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-retro-ink disabled:opacity-70"
          >
            {pending ? "Wrapping it up…" : "Make my card"}
          </button>
        </form>

        <div className="mt-6 flex gap-1.5" aria-hidden="true">
          {["#FF9FCB", "#FF5A36", "#00A651", "#FF9FCB", "#FF5A36", "#00A651"].map(
            (color, index) => (
              <span
                key={index}
                className="h-2 flex-1 rounded-full"
                style={{ backgroundColor: color }}
              />
            ),
          )}
        </div>
      </div>
    </main>
  );
}
