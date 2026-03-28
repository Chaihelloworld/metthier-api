-- Create enum type
CREATE TYPE task_status AS ENUM ('todo', 'in_progress', 'done');

-- Create tasks table
CREATE TABLE tasks (
    id              SERIAL PRIMARY KEY,
    title           VARCHAR(255) NOT NULL,
    description     VARCHAR(255) NOT NULL DEFAULT '',
    status          task_status NOT NULL DEFAULT 'todo',
    "createdAt"     TIMESTAMP NOT NULL DEFAULT NOW(),
    "updatedAt"     TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Index
CREATE INDEX idx_tasks_status ON tasks (status);
CREATE INDEX idx_tasks_created_at ON tasks ("createdAt" DESC);
