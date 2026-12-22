import { LocalCollection, collectionMetadata } from "@/components/collections/LocalCollection";

export const metadata = collectionMetadata("upholstery");

export default function Page() {
  return <LocalCollection id="upholstery" />;
}
