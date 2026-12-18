-- Rename the order status "open" to "active".
-- Run in the Neon SQL Editor at the same time as deploying the server change:
-- the server now accepts only 'active' or 'closed'.
BEGIN;

ALTER TABLE orders ALTER COLUMN status SET DEFAULT 'active';

UPDATE orders SET status = 'active' WHERE status = 'open';

COMMIT;
