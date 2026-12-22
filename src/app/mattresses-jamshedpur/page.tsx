import { LocalCollection, collectionMetadata } from "@/components/collections/LocalCollection";

export const metadata = collectionMetadata("mattresses");

export default function Page() {
  return <LocalCollection id="mattresses" />;
}
