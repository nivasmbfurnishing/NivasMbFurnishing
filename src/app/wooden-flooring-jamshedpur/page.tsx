import { LocalCollection, collectionMetadata } from "@/components/collections/LocalCollection";

export const metadata = collectionMetadata("flooring");

export default function Page() {
  return <LocalCollection id="flooring" />;
}
