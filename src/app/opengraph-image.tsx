import { ImageResponse } from "next/og";

export const alt =
  "vcomputer26 — On met l’IA au travail dans votre entreprise";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Mêmes couleurs que le site : équivalents hexadécimaux des jetons de
// src/app/globals.css (une image ne lit pas les variables CSS).
const TOLE = "#DADEE2";
const ENCRE = "#16181D";
const JAUNE = "#FFD324";
const CAVALIER = "#DB331A";

const NOM = "vcomputer26";
const TITRE = ["On met l’IA au travail", "dans votre entreprise."];
const FICHES = [
  { label: "DIAGNOSTIC", color: JAUNE },
  { label: "INGÉNIEUR DÉPLOYÉ", color: "#56B3F0" },
  { label: "PILOTAGE", color: "#FF8FB2" },
  { label: "FORMATION", color: "#5CCC87" },
];

/**
 * Archivo très condensé, extra-gras : la voix imprimée du site. Le fichier
 * vient de Google Fonts au moment du build, comme les polices du site, réduit
 * aux seuls caractères de l'image.
 *
 * Toute la composition (titre en 138 px) est réglée pour cette police : dans
 * une autre, le titre déborderait. Si la police ne peut pas être récupérée,
 * on arrête donc le build avec un message clair plutôt que de publier une
 * image fausse sans prévenir.
 */
async function chargerArchivo(texte: string): Promise<ArrayBuffer> {
  const echec = (raison: string) =>
    new Error(
      `Image de partage : police Archivo indisponible (${raison}). Relancez le build ; si l'erreur persiste, voyez src/app/opengraph-image.tsx.`,
    );

  const url = `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@66,800&text=${encodeURIComponent(texte)}`;
  const feuille = await fetch(url);
  if (!feuille.ok) throw echec(`Google Fonts a répondu ${feuille.status}`);

  const css = await feuille.text();
  const bloc = css
    .split("@font-face")
    .find((b) => b.includes("extra-condensed"));
  const source = bloc?.match(
    /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
  );
  if (!source) throw echec("coupe très condensée absente de la réponse");

  const fichier = await fetch(source[1]);
  if (!fichier.ok) throw echec(`téléchargement refusé, ${fichier.status}`);
  return fichier.arrayBuffer();
}

export default async function OpenGraphImage() {
  const archivo = await chargerArchivo(
    [NOM, ...TITRE, ...FICHES.map((f) => f.label)].join(" "),
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "60px 72px 0",
          background: TOLE,
          color: ENCRE,
          fontFamily: "Archivo",
        }}
      >
        {/* Signature */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              width: "72px",
              height: "72px",
              borderRadius: "8px",
              background: JAUNE,
              border: `2px solid ${ENCRE}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="46" height="53" viewBox="0 0 260 300" fill="none">
              <g
                stroke={ENCRE}
                strokeWidth="9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M 65 50 L 115 35 L 175 45 L 215 75 L 220 130 L 200 175 L 175 210 L 175 250" />
                <path d="M 50 90 L 95 75 L 115 35" />
                <path d="M 50 90 L 75 130 L 60 170" />
                <path d="M 75 130 L 130 110 L 175 45" />
                <path d="M 130 110 L 165 90 L 215 75" />
                <path d="M 130 110 L 165 150 L 220 130" />
                <path d="M 60 170 L 110 180 L 130 110" />
                <path d="M 110 180 L 145 215 L 200 175" />
              </g>
              <g fill={ENCRE}>
                <circle cx="115" cy="35" r="13" />
                <circle cx="130" cy="110" r="13" />
                <circle cx="175" cy="250" r="15" />
                <circle cx="65" cy="50" r="12" />
                <circle cx="215" cy="75" r="12" />
                <circle cx="220" cy="130" r="12" />
                <circle cx="60" cy="170" r="11" />
                <circle cx="110" cy="180" r="11" />
                <circle cx="200" cy="175" r="11" />
                <circle cx="145" cy="215" r="11" />
                <circle cx="50" cy="90" r="10" />
                <circle cx="75" cy="130" r="11" />
                <circle cx="165" cy="150" r="11" />
                <circle cx="175" cy="45" r="11" />
              </g>
            </svg>
          </div>
          <div style={{ fontSize: "50px", fontWeight: 800, lineHeight: 1 }}>
            {NOM}
          </div>
        </div>

        {/* Promesse */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: "138px",
            fontWeight: 800,
            lineHeight: 0.95,
          }}
        >
          {TITRE.map((ligne) => (
            <div key={ligne}>{ligne}</div>
          ))}
        </div>

        {/*
          Les quatre formats : quatre fiches T dans leur fente. La tête porte
          le nom, le corps descend sous le bord de l'image. Le cavalier rouge
          marque la fiche par laquelle on commence.
        */}
        <div style={{ display: "flex", gap: "16px" }}>
          {FICHES.map((fiche, i) => (
            <div
              key={fiche.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  height: "64px",
                  padding: "0 18px",
                  borderRadius: "4px",
                  background: fiche.color,
                  boxShadow: "0 6px 10px rgba(22, 24, 29, 0.14)",
                  fontSize: "27px",
                  fontWeight: 800,
                  letterSpacing: "0.01em",
                  whiteSpace: "nowrap",
                }}
              >
                {fiche.label}
              </div>
              <div
                style={{
                  display: "flex",
                  height: "34px",
                  margin: "0 14px",
                  background: fiche.color,
                  borderTop: "1px solid rgba(22, 24, 29, 0.3)",
                }}
              />
              {i === 0 && (
                <svg
                  width="20"
                  height="35"
                  viewBox="0 0 16 28"
                  style={{ position: "absolute", top: "-12px", right: "22px" }}
                >
                  <path
                    d="M2 0h12a2 2 0 0 1 2 2v26l-8-6-8 6V2a2 2 0 0 1 2-2Z"
                    fill={CAVALIER}
                  />
                </svg>
              )}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Archivo", data: archivo, weight: 800, style: "normal" }],
    },
  );
}
