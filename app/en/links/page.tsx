import LinkHub, { hubMetadata } from "../../link-hub";

export const metadata = hubMetadata(true);

export default function Page() {
  return <LinkHub en={true} />;
}
