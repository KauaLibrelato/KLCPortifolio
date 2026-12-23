import Home, { homeMetadata } from "../home";

export const metadata = homeMetadata(false);

export default function Page() {
  return <Home en={false} />;
}
