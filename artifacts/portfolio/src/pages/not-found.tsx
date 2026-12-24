import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="personal missing-page">
      <p className="folio">Error 404</p>
      <h1>Page not found</h1>
      <a href="/"><ArrowLeft aria-hidden="true" /> Back to Rudranil’s portfolio</a>
    </main>
  );
}
