import LinkHub, { hubMetadata } from "../../link-hub";

export const metadata = hubMetadata(false);

export default function Page() {
  return <LinkHub en={false} />;
}
