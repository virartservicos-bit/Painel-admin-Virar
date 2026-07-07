-- RECRIAR TABELA PARTNERS
-- Este script deleta a tabela existente e cria novamente com a estrutura completa

-- Deletar a tabela existente (se houver)
DROP TABLE IF EXISTS public.partners CASCADE;

-- Criar a tabela partners com TODAS as colunas
CREATE TABLE public.partners (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  partner_code TEXT NOT NULL UNIQUE,
  partner_name TEXT NOT NULL,
  partner_email TEXT,
  commission_percentage NUMERIC(5,2) DEFAULT 0.00 CHECK (commission_percentage >= 0 AND commission_percentage <= 100),
  total_referrals INTEGER DEFAULT 0 CHECK (total_referrals >= 0),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Criar índices para melhor performance
CREATE INDEX idx_partners_code ON public.partners(partner_code);
CREATE INDEX idx_partners_active ON public.partners(is_active);
CREATE INDEX idx_partners_created_at ON public.partners(created_at DESC);

-- Adicionar constraint para garantir que partner_code seja uppercase e sem espaços
ALTER TABLE public.partners 
  ADD CONSTRAINT partner_code_format 
  CHECK (partner_code ~ '^[A-Z0-9]+$' AND LENGTH(partner_code) BETWEEN 4 AND 20);

-- Função para atualizar updated_at automaticamente
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = timezone('utc'::text, now());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para atualizar updated_at
CREATE TRIGGER update_partners_updated_at
  BEFORE UPDATE ON public.partners
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;

-- Política: Permitir SELECT para usuários autenticados
CREATE POLICY "Permitir SELECT para usuários autenticados"
  ON public.partners
  FOR SELECT
  TO authenticated
  USING (true);

-- Política: Permitir INSERT para usuários autenticados
CREATE POLICY "Permitir INSERT para usuários autenticados"
  ON public.partners
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Política: Permitir UPDATE para usuários autenticados
CREATE POLICY "Permitir UPDATE para usuários autenticados"
  ON public.partners
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Política: Permitir DELETE para usuários autenticados
CREATE POLICY "Permitir DELETE para usuários autenticados"
  ON public.partners
  FOR DELETE
  TO authenticated
  USING (true);

-- Política: Permitir SELECT público apenas para códigos ativos (para validação no signup)
CREATE POLICY "Permitir SELECT público para códigos ativos"
  ON public.partners
  FOR SELECT
  TO anon
  USING (is_active = true);

-- Função para incrementar total_referrals quando um código é usado
CREATE OR REPLACE FUNCTION increment_partner_referrals(p_partner_code TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE public.partners
  SET total_referrals = total_referrals + 1
  WHERE partner_code = UPPER(p_partner_code) AND is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Conceder permissões de execução da função
GRANT EXECUTE ON FUNCTION increment_partner_referrals(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION increment_partner_referrals(TEXT) TO authenticated;
