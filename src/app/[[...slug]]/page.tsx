import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allPages, getPage } from "@/lib/pages";
import { ThemeScripts } from "@/components/theme-scripts";

type Props = { params: Promise<{ slug?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allPages().map((p) => ({ slug: p.slug ? p.slug.split("/") : [] }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug?.join("/") ?? "");
  return { title: page?.title, description: page?.description };
}

export default async function Page({ params }: Props) {
  const page = getPage((await params).slug?.join("/") ?? "");
  if (!page) notFound();
  return (
    <>
      {page.css.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      <div style={{ display: "contents" }} suppressHydrationWarning dangerouslySetInnerHTML={{ __html: page.body }} />
      <ThemeScripts scripts={page.scripts} />
    </>
  );
}
