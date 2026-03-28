-- Add soft delete column
ALTER TABLE tasks ADD COLUMN "deletedAt" TIMESTAMP DEFAULT NULL;

-- Index for filtering active records
CREATE INDEX idx_tasks_deleted_at ON tasks ("deletedAt");
