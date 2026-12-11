"use client";

import { useEffect, useState } from "react";

// The server does not know the viewer's time zone, so it renders the date in
// UTC (date only, which is right for almost everyone) and the browser swaps in
// the full date and time in the viewer's own locale and zone after hydration.
const serverFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

export function LocalDateTime({ iso }: { iso: string }) {
  const [label, setLabel] = useState(() => serverFormat.format(new Date(iso)));

  useEffect(() => {
    setLabel(new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }).format(new Date(iso)));
  }, [iso]);

  return <time dateTime={iso}>{label}</time>;
}
