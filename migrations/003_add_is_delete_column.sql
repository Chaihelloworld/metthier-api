-- Add is_delete column with default false (safe: no data loss)
ALTER TABLE tasks ADD COLUMN "isDelete" BOOLEAN NOT NULL DEFAULT false;

-- Index for filtering active records
CREATE INDEX idx_tasks_is_delete ON tasks ("isDelete");
