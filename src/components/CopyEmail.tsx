"use client";

import { useState } from "react";
import { CiMail } from "react-icons/ci";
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
    <button type="button" className="round" aria-label={label} title={label} onClick={copy}>
      <CiMail />
      <span role="status">{done && copied}</span>
    </button>
  );
}
