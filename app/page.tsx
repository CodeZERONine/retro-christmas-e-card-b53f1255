import type { Metadata } from "next";
import { ChristmasCard } from "@/components/christmas-card";
import { NameForm } from "@/components/name-form";

const MAX_LENGTH = 40;

type SearchParams = Record<string, string | string[] | undefined>;

function pick(value: string | string[] | undefined): string {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) return "";
  return raw.replace(/[<>]/g, "").replace(/\s+/g, " ").trim().slice(0, MAX_LENGTH);
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const first = pick(params.first);
  const last = pick(params.last);
  const who = [first, last].filter(Boolean).join(" ");

  if (!who) return {};

  const title = `Merry Christmas from ${who}`;
  const description = `${who} sent you a playful retro Christmas e-card. Open it and share the cheer.`;

  return {
    title,
    description,
    openGraph: { title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const first = pick(params.first);
  const last = pick(params.last);

  if (!first && !last) {
    return <NameForm />;
  }

  return <ChristmasCard first={first} last={last} />;
}
