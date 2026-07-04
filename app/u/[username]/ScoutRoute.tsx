"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ResultView from "@/components/ResultView";
import { writeCardCache } from "@/hooks/useScout";
import type { Card } from "@/lib/scoring/types";


export default function ScoutRoute({
  card: initial,
  stars,
  canonicalCountry,
}: {
  card: Card;
  stars: number | null;
  canonicalCountry: string;
}) {
  const router = useRouter();
  const [card, setCard] = useState(initial);

  const onCountryChange = (code: string) => {
    const next = { ...card, country: code };
    setCard(next);
    writeCardCache(next);
    const url = new URL(window.location.href);
    if (code) url.searchParams.set("country", code);
    else url.searchParams.delete("country");
    router.replace(url.pathname + url.search, { scroll: false });
  };

  return (
    <ResultView
      key={card.login}
      card={card}
      onBack={() => router.push("/")}
      onCountryChange={onCountryChange}
      stars={stars}
      canonicalCountry={canonicalCountry}
    />
  );
}
