
import { ImageResponse } from "next/og";

export const alt = "NOVA Language School — Aprenda de forma natural e imersiva";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
          background:
            "linear-gradient(135deg, #080b16 0%, #0d1020 55%, #090c18 100%)",
          fontFamily: "Arial",
        }}
      >
        {/* Elementos decorativos */}
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "#5146c9",
            opacity: 0.17,
            top: -115,
            right: 40,
            display: "flex",
          }}
        />

        <div
          style={{
            position: "absolute",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "#008c82",
            opacity: 0.13,
            bottom: -170,
            left: 75,
            display: "flex",
          }}
        />

        {/* Marca */}
        <div
          style={{
            position: "absolute",
            top: 45,
            left: 65,
            color: "#ffffff",
            fontSize: 27,
            fontWeight: 700,
            letterSpacing: 5,
            display: "flex",
          }}
        >
          NOVA
        </div>

        {/* Idiomas */}
        <div
          style={{
            display: "flex",
            gap: 30,
            color: "#a5a9ba",
            fontSize: 23,
            marginBottom: 22,
          }}
        >
          <span>EUA</span>
          <span>ESP</span>
          <span>ITA</span>
          <span>FRA</span>
          <span>ALE</span>
          <span>JAP</span>
        </div>

        <div
          style={{
            width: 410,
            height: 2,
            background: "#5146c9",
            marginBottom: 25,
            display: "flex",
          }}
        />

        {/* Título */}
        <div
          style={{
            color: "#ffffff",
            fontSize: 62,
            fontWeight: 700,
            letterSpacing: -2,
            display: "flex",
            textAlign: "center",
          }}
        >
          Curso de Idiomas Online
        </div>

        {/* Subtítulo */}
        <div
          style={{
            color: "#7167ff",
            fontSize: 39,
            fontWeight: 700,
            marginTop: 8,
            display: "flex",
          }}
        >
          Aprenda de forma natural e imersiva
        </div>

        {/* CTA visual */}
        <div
          style={{
            marginTop: 65,
            padding: "17px 35px",
            borderRadius: 50,
            background:
              "linear-gradient(90deg, #6257ed, #5145dc)",
            color: "#ffffff",
            fontSize: 28,
            fontWeight: 700,
            display: "flex",
            boxShadow: "0 8px 30px rgba(81, 69, 220, 0.3)",
          }}
        >
          Faça uma aula experimental gratuitamente
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
