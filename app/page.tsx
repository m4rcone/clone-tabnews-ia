import type { CSSProperties } from "react";

import Confetti from "./confetti";

export const revalidate = 60;

const TABNEWS_URL = "https://www.tabnews.com.br";

async function getPublishedContentsCount(): Promise<number | null> {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      // Evita que o build/revalidação fique preso se a API demorar.
      { signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return null;
    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

const MAIN_STYLE: CSSProperties = {
  maxWidth: 640,
  margin: "0 auto",
  padding: "64px 16px",
  fontFamily: "system-ui, sans-serif",
  textAlign: "center",
};

const LEAD_STYLE: CSSProperties = { fontSize: "1.125rem", lineHeight: 1.6 };

export default async function Page() {
  const count = await getPublishedContentsCount();

  return (
    <main style={MAIN_STYLE}>
      <Confetti />
      <h1>Em manutenção 🚧</h1>
      <p style={LEAD_STYLE}>
        Estamos nesse exato momento reconstruindo o TabNews, uma lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p>
        {count !== null
          ? `${count.toLocaleString("pt-BR")} conteúdos publicados no TabNews`
          : "Não foi possível carregar a quantidade de conteúdos publicados no TabNews"}
      </p>
      <p>
        <a href={TABNEWS_URL}>Acesse o TabNews oficial</a>
      </p>
    </main>
  );
}
