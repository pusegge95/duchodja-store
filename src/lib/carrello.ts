export interface ItemCarrello {
  slug: string;
  nome: string;
  prezzo: number;
  quantita: number;
  immagine: string;
}

const KEY = 'carrello';

export function leggiCarrello(): ItemCarrello[] {
  if (typeof localStorage === 'undefined') return [];
  return JSON.parse(localStorage.getItem(KEY) || '[]');
}

export function salvaCarrello(carrello: ItemCarrello[]): void {
  localStorage.setItem(KEY, JSON.stringify(carrello));
  window.dispatchEvent(new Event('carrello-aggiornato'));
}

export function aggiungiAlCarrello(item: Omit<ItemCarrello, 'quantita'>, quantita: number): void {
  const carrello = leggiCarrello();
  const esistente = carrello.find(i => i.slug === item.slug);
  if (esistente) {
    esistente.quantita += quantita;
  } else {
    carrello.push({ ...item, quantita });
  }
  salvaCarrello(carrello);
}

export function rimuoviDalCarrello(slug: string): void {
  salvaCarrello(leggiCarrello().filter(i => i.slug !== slug));
}

export function aggiornaQuantita(slug: string, quantita: number): void {
  const carrello = leggiCarrello();
  const item = carrello.find(i => i.slug === slug);
  if (item) {
    if (quantita <= 0) {
      rimuoviDalCarrello(slug);
      return;
    }
    item.quantita = quantita;
    salvaCarrello(carrello);
  }
}

export function totaleCarrello(): number {
  return leggiCarrello().reduce((sum, i) => sum + i.prezzo * i.quantita, 0);
}
