"use client";

import { useState } from "react";
import { email } from "@/content";

export default function CopyEmail({ label, copied }: { label: string; copied: string }) {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return; // Clipboard refused: the address is still on the page as a link
    }
    setDone(true);
    setTimeout(() => setDone(false), 2000);
  };
  return (
    <button type="button" data-copy onClick={copy}>
      <span role="status">{done ? copied : label}</span>
    </button>
  );
}
