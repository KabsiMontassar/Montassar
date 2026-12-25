import Shell, { metadataFor } from "@/app/shell";

export const metadata = metadataFor("en");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>;
}
