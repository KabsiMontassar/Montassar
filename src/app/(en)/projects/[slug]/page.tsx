import { ProjectPage, metadataFor } from "@/app/shell";
import { slugs, type Slug } from "@/projects";

type Props = { params: Promise<{ slug: Slug }> };

export const dynamicParams = false;
export const generateStaticParams = () => slugs.map((slug) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => metadataFor("en", `projects/${(await params).slug}/`);

export default async function Page({ params }: Props) {
  return <ProjectPage lang="en" slug={(await params).slug} />;
}
