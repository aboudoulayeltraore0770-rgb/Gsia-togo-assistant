CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE IF NOT EXISTS users (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), full_name VARCHAR(120) NOT NULL,
 email VARCHAR(190) NOT NULL UNIQUE, phone VARCHAR(30), password_hash TEXT NOT NULL,
 role VARCHAR(20) NOT NULL DEFAULT 'citizen' CHECK (role IN ('citizen','admin')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(), updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS procedures (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), slug VARCHAR(80) NOT NULL UNIQUE,
 title VARCHAR(160) NOT NULL, category VARCHAR(80) NOT NULL,
 short_description TEXT NOT NULL, status VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published')),
 created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
INSERT INTO procedures(slug,title,category,short_description,status) VALUES
('passeport','Demande de passeport','Identité','Accompagnement pour comprendre les étapes d’une demande de passeport.','published'),
('carte-identite','Carte nationale d’identité','Identité','Orientation pour une demande ou un renouvellement de carte nationale d’identité.','published'),
('certificat-nationalite','Certificat de nationalité','Nationalité','Orientation pour une demande de certificat de nationalité.','published'),
('casier-judiciaire','Casier judiciaire','Justice','Orientation pour une demande de bulletin de casier judiciaire.','published'),
('acte-naissance','Acte de naissance','État civil','Orientation concernant les démarches liées aux actes de naissance.','published'),
('legalisation','Légalisation de documents','Administration','Orientation générale sur les démarches de légalisation.','published')
ON CONFLICT(slug) DO NOTHING;
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_procedures_status ON procedures(status);
