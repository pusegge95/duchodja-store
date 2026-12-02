// src/pages/api/carrello.ts
import type { APIRoute } from 'astro';

interface ItemCarrello {
  slug: string;
  quantita: number;
}

export const POST: APIRoute = async ({ request, locals }) => {
  const { env } = locals.runtime;
  const DB = env.DB;

  try {
    const body = await request.json();
    const azione = body.azione;
    const item: ItemCarrello = body.item;
    const utenteId = 'test-user-123';

    if (azione === 'aggiungi') {
      const prodotto = await DB.prepare('SELECT giacenza FROM prodotti WHERE slug = ?').bind(item.slug).first();
      if (!prodotto || prodotto.giacenza < item.quantita) {
        return new Response(JSON.stringify({ errore: 'Giacenza insufficiente' }), { status: 400 });
      }

      await DB.prepare(`
        INSERT INTO carrello (utente_id, prodotto_slug, quantita)
        VALUES (?, ?, ?)
        ON CONFLICT(utente_id, prodotto_slug) DO UPDATE SET quantita = quantita + excluded.quantita
      `).bind(utenteId, item.slug, item.quantita).run();

      return new Response(JSON.stringify({ successo: true }), { status: 200 });
    }

    return new Response(JSON.stringify({ errore: 'Azione non valida' }), { status: 400 });

  } catch (e) {
    return new Response(JSON.stringify({ errore: 'Errore del server' }), { status: 500 });
  }
};
