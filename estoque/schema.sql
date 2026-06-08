-- ============================================================
-- StockManager — Schema SQL para Supabase
-- Execute este script no SQL Editor do seu projeto Supabase
-- ============================================================

CREATE TABLE products (
  id               BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name             TEXT          NOT NULL,
  category         TEXT          NOT NULL,
  quantity         INTEGER       NOT NULL DEFAULT 0,
  price            NUMERIC(10,2) NOT NULL,
  minimum_quantity INTEGER       NOT NULL DEFAULT 0,
  created_at       TIMESTAMP     DEFAULT NOW()
);

-- Índices para performance nas buscas mais comuns
CREATE INDEX idx_products_category ON products (category);
CREATE INDEX idx_products_created_at ON products (created_at DESC);

-- Habilitar Row Level Security (RLS) — ajuste as policies conforme sua autenticação
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Policy permissiva para uso público (sem autenticação).
-- ATENÇÃO: em produção com usuários reais, substitua por policies baseadas em auth.uid()
CREATE POLICY "allow_all_public" ON products
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- ============================================================
-- Dados de exemplo (opcional) — remova em produção
-- ============================================================
INSERT INTO products (name, category, quantity, price, minimum_quantity) VALUES
  ('Notebook Dell Inspiron 15',  'Eletrônicos', 12,   3499.90, 5),
  ('Mouse Logitech MX Master 3', 'Eletrônicos',  3,    499.90, 10),
  ('Camiseta Polo Masculina',    'Vestuário',   45,     89.90, 20),
  ('Tênis Running Nike Air',     'Vestuário',    8,    599.90, 15),
  ('Arroz Integral 5kg',         'Alimentos',   30,     25.90, 50),
  ('Azeite Extra Virgem 500ml',  'Alimentos',   18,     39.90, 30),
  ('Shampoo Hidratante 400ml',   'Higiene',     25,     28.90, 20),
  ('Desinfetante Lavanda 2L',    'Limpeza',     10,     12.90, 25),
  ('Caderno Universitário 96fl', 'Papelaria',   60,     22.90, 30),
  ('Caneta BIC Cristal Azul',    'Papelaria',  200,      1.90, 100);
