export interface Prodotto {
  id: number;
  slug: string;
  nome: string;
  categoria: string;
  descrizione: string;
  prezzo: number;
  giacenza: number;
  immagine: string;
  attivo: number;
}

export async function getProdotti(): Promise<Prodotto[]> {
  const { env } = await import('cloudflare:workers');
  const result = await (env as any).DB.prepare(
    'SELECT * FROM prodotti WHERE attivo = 1 ORDER BY categoria, nome'
  ).all();
  return (result.results || []) as Prodotto[];
}

export async function getProdotto(slug: string): Promise<Prodotto | null> {
  const { env } = await import('cloudflare:workers');
  const result = await (env as any).DB.prepare(
    'SELECT * FROM prodotti WHERE slug = ? AND attivo = 1'
  ).bind(slug).first();
  return (result as Prodotto) || null;
}
