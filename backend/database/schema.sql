CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE resumes (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    raw_text TEXT,
    parsed_skills JSONB,
    match_score FLOAT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE skills (
    id SERIAL PRIMARY KEY,
    skill_name VARCHAR(100) UNIQUE NOT NULL,
    category VARCHAR(50),
    synonyms JSONB,
    demand_weight INT DEFAULT 1
);

CREATE TABLE candidate_skills (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    skill_id INTEGER REFERENCES skills(id),
    proficiency_level VARCHAR(50)
);

CREATE TABLE job_descriptions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    raw_text TEXT,
    extracted_skills JSONB,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed some skills
INSERT INTO skills (skill_name, category, demand_weight) VALUES
('Python', 'Backend', 5),
('React', 'Frontend', 5),
('FastAPI', 'Backend', 4),
('PostgreSQL', 'Database', 4),
('Docker', 'DevOps', 3),
('Kubernetes', 'DevOps', 3),
('TensorFlow', 'AI/ML', 4);
