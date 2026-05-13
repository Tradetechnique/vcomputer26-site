/**
 * Injecte un script JSON-LD (données structurées Schema.org).
 * Compatible Server Components — pas de `use client`.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      // dangerouslySetInnerHTML est le pattern recommandé par Next.js et Google
      // pour ce type d'injection — c'est de la donnée JSON, pas du HTML.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
