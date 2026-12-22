import { notFound } from "next/navigation";
import { LocalCollection, collectionMetadata } from "@/components/collections/LocalCollection";
import { collections } from "@/data/collections";

type Props = { params: Promise<{ slug: string }> };

const nested = collections.filter(item => item.href.startsWith("/collections/"));

export function generateStaticParams() {
  return nested.map(({ slug }) => ({ slug }));
}

async function category({ params }: Props) {
  const { slug } = await params;
  return nested.find(item => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return collectionMetadata((await category(props)).id);
}

export default async function Page(props: Props) {
  return <LocalCollection id={(await category(props)).id} />;
}
