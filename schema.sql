-- Tabella prodotti
CREATE TABLE IF NOT EXISTS prodotti (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  nome TEXT NOT NULL,
  categoria TEXT NOT NULL,
  descrizione TEXT,
  prezzo REAL NOT NULL,
  giacenza INTEGER NOT NULL DEFAULT 0,
  immagine TEXT,
  attivo INTEGER NOT NULL DEFAULT 1,
  creato_il TEXT DEFAULT CURRENT_TIMESTAMP,
  aggiornato_il TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Tabella ordini
CREATE TABLE IF NOT EXISTS ordini (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  stripe_session_id TEXT UNIQUE NOT NULL,
  email TEXT,
  nome TEXT,
  indirizzo TEXT,
  totale REAL,
  stato TEXT DEFAULT 'pagato',
  creato_il TEXT DEFAULT CURRENT_TIMESTAMP
);

-- Tabella righe ordine
CREATE TABLE IF NOT EXISTS righe_ordine (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ordine_id INTEGER NOT NULL,
  prodotto_id INTEGER NOT NULL,
  quantita INTEGER NOT NULL,
  prezzo_unitario REAL NOT NULL,
  FOREIGN KEY (ordine_id) REFERENCES ordini(id),
  FOREIGN KEY (prodotto_id) REFERENCES prodotti(id)
);

-- Dati placeholder (8 prodotti, 1 per categoria)
INSERT OR IGNORE INTO prodotti (slug, nome, categoria, descrizione, prezzo, giacenza, immagine) VALUES
('olio-evo-bio', 'Olio EVO Bio 500ml', 'Alimentari', 'Olio extravergine di oliva biologico, produzione italiana.', 18.50, 24, '/img/placeholder.jpg'),
('chianti-classico', 'Chianti Classico DOCG', 'Vini e Liquori', 'Vino rosso toscano DOCG, annata 2021.', 22.00, 12, '/img/placeholder.jpg'),
('parmigiano-24m', 'Parmigiano Reggiano 24 mesi', 'Formaggi e Salumi', 'Parmigiano Reggiano DOP stagionato 24 mesi, 500g.', 16.00, 30, '/img/placeholder.jpg'),
('panettone-artigianale', 'Panettone Artigianale', 'Dolci e Pasticceria', 'Panettone artigianale con lievito madre, 750g.', 28.00, 8, '/img/placeholder.jpg'),
('caffe-espresso', 'Caffè Espresso Blend', 'Caffè e Tè', 'Miscela di caffè espresso 100% arabica, 1kg.', 12.00, 50, '/img/placeholder.jpg'),
('ciotola-ceramica', 'Ciotola Ceramica Decorata', 'Artigianato', 'Ciotola in ceramica dipinta a mano, made in Italy.', 35.00, 5, '/img/placeholder.jpg'),
('borsa-pelle', 'Borsa Pelle Artigianale', 'Moda e Accessori', 'Borsa in pelle italiana, lavorazione artigianale.', 89.00, 3, '/img/placeholder.jpg'),
('crema-oliva', 'Crema Viso all''Oliva', 'Cosmetici', 'Crema viso idratante a base di olio d''oliva, 50ml.', 24.00, 15, '/img/placeholder.jpg');
