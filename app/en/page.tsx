import Home, { homeMetadata } from "../home";

export const metadata = homeMetadata(true);

export default function Page() {
  return <Home en={true} />;
}
