import { LocalCollection, collectionMetadata } from "@/components/collections/LocalCollection";

export const metadata = collectionMetadata("curtains");

export default function Page() {
  return <LocalCollection id="curtains" />;
}
