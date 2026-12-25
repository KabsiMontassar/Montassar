import { Shell, metadataFor } from "@/app/shell";

export const metadata = metadataFor("fr");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="fr">{children}</Shell>;
}
