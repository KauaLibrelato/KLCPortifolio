import Document from "./document";
import Missing from "./missing";

export const metadata = { title: "Página não encontrada | KLC" };

export default function NotFound() {
  return <Document><Missing en={false} /></Document>;
}
