-- ============================================================
-- Teacher Adeline — Supabase Setup
-- Execute no SQL Editor do Supabase (Database → SQL Editor → New query)
-- ============================================================

-- ── Tabela: Aulas Experimentais ────────────────────────────
CREATE TABLE IF NOT EXISTS trial_lessons (
  id            BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  full_name     TEXT        NOT NULL,
  age           INT         NOT NULL,
  whatsapp      TEXT        NOT NULL,
  email         TEXT        NOT NULL,
  level         TEXT        NOT NULL,
  goal          TEXT        NOT NULL,
  preferred_day TEXT        NOT NULL,
  preferred_time TEXT       NOT NULL,
  notes         TEXT,
  consent_lgpd  BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Tabela: Pré-matrículas ─────────────────────────────────
CREATE TABLE IF NOT EXISTS pre_enrollments (
  id             BIGINT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  full_name      TEXT        NOT NULL,
  age            INT         NOT NULL,
  email          TEXT        NOT NULL,
  whatsapp       TEXT        NOT NULL,
  guardian_name  TEXT,
  level          TEXT        NOT NULL,
  modality       TEXT        NOT NULL,
  goal           TEXT        NOT NULL,
  availability   TEXT        NOT NULL,
  notes          TEXT,
  consent_lgpd   BOOLEAN     NOT NULL DEFAULT FALSE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── Row Level Security (RLS) ───────────────────────────────
ALTER TABLE trial_lessons   ENABLE ROW LEVEL SECURITY;
ALTER TABLE pre_enrollments ENABLE ROW LEVEL SECURITY;

-- Permite que qualquer visitante do site INSIRA dados (sem autenticação)
CREATE POLICY "Anon insert trial_lessons"
  ON trial_lessons FOR INSERT TO anon WITH CHECK (true);

CREATE POLICY "Anon insert pre_enrollments"
  ON pre_enrollments FOR INSERT TO anon WITH CHECK (true);

-- Somente usuários autenticados (você, logada no Supabase) podem LER os dados
CREATE POLICY "Auth read trial_lessons"
  ON trial_lessons FOR SELECT TO authenticated USING (true);

CREATE POLICY "Auth read pre_enrollments"
  ON pre_enrollments FOR SELECT TO authenticated USING (true);
