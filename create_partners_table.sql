-- Tabela de Parcerias
-- Esta tabela armazena códigos de parceria para rastreamento de indicações

-- Criar a tabela partners
CREATE TABLE IF NOT EXISTS public.partners (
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
CREATE INDEX IF NOT EXISTS idx_partners_code ON public.partners(partner_code);
CREATE INDEX IF NOT EXISTS idx_partners_active ON public.partners(is_active);
CREATE INDEX IF NOT EXISTS idx_partners_created_at ON public.partners(created_at DESC);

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
DROP TRIGGER IF EXISTS update_partners_updated_at ON public.partners;
CREATE TRIGGER update_partners_updated_at
  BEFORE UPDATE ON public.partners
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Habilitar RLS (Row Level Security)
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;

-- Política: Permitir SELECT para usuários autenticados
DROP POLICY IF EXISTS "Permitir SELECT para usuários autenticados" ON public.partners;
CREATE POLICY "Permitir SELECT para usuários autenticados"
  ON public.partners
  FOR SELECT
  TO authenticated
  USING (true);

-- Política: Permitir INSERT para usuários autenticados
DROP POLICY IF EXISTS "Permitir INSERT para usuários autenticados" ON public.partners;
CREATE POLICY "Permitir INSERT para usuários autenticados"
  ON public.partners
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

-- Política: Permitir UPDATE para usuários autenticados
DROP POLICY IF EXISTS "Permitir UPDATE para usuários autenticados" ON public.partners;
CREATE POLICY "Permitir UPDATE para usuários autenticados"
  ON public.partners
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

-- Política: Permitir DELETE para usuários autenticados
DROP POLICY IF EXISTS "Permitir DELETE para usuários autenticados" ON public.partners;
CREATE POLICY "Permitir DELETE para usuários autenticados"
  ON public.partners
  FOR DELETE
  TO authenticated
  USING (true);

-- Política: Permitir SELECT público apenas para códigos ativos (para validação no signup)
DROP POLICY IF EXISTS "Permitir SELECT público para códigos ativos" ON public.partners;
CREATE POLICY "Permitir SELECT público para códigos ativos"
  ON public.partners
  FOR SELECT
  TO anon
  USING (is_active = true);

-- Comentários na tabela e colunas
COMMENT ON TABLE public.partners IS 'Tabela de códigos de parceria para rastreamento de indicações';
COMMENT ON COLUMN public.partners.id IS 'Identificador único da parceria';
COMMENT ON COLUMN public.partners.partner_code IS 'Código único do parceiro (4-20 caracteres, A-Z e 0-9)';
COMMENT ON COLUMN public.partners.partner_name IS 'Nome do parceiro';
COMMENT ON COLUMN public.partners.partner_email IS 'Email do parceiro (opcional)';
COMMENT ON COLUMN public.partners.commission_percentage IS 'Percentual de comissão (0-100)';
COMMENT ON COLUMN public.partners.total_referrals IS 'Total de indicações realizadas';
COMMENT ON COLUMN public.partners.is_active IS 'Se o código está ativo para uso';
COMMENT ON COLUMN public.partners.created_at IS 'Data de criação do registro';
COMMENT ON COLUMN public.partners.updated_at IS 'Data da última atualização';

-- Função para incrementar total_referrals quando um código é usado
-- Esta função deve ser chamada quando um novo usuário se cadastra com um código de parceria
CREATE OR REPLACE FUNCTION increment_partner_referrals(p_partner_code TEXT)
RETURNS VOID AS $$
BEGIN
  UPDATE public.partners
  SET total_referrals = total_referrals + 1
  WHERE partner_code = UPPER(p_partner_code) AND is_active = true;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Conceder permissões de execução da função para usuários anônimos (signup)
GRANT EXECUTE ON FUNCTION increment_partner_referrals(TEXT) TO anon;
GRANT EXECUTE ON FUNCTION increment_partner_referrals(TEXT) TO authenticated;
