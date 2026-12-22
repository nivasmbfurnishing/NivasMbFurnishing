import { LocalCollection, collectionMetadata } from "@/components/collections/LocalCollection";

export const metadata = collectionMetadata("blinds");

export default function Page() {
  return <LocalCollection id="blinds" />;
}
