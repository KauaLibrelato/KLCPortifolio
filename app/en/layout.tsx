import Document from "../document";
export { metadata } from "../document";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document en>{children}</Document>;
}
