ALTER TABLE users ADD COLUMN is_suspended INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE users ADD COLUMN password_iterations INTEGER NOT NULL DEFAULT 100000;
--> statement-breakpoint
ALTER TABLE users ADD COLUMN policy_version TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE users ADD COLUMN student_verified INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE users ADD COLUMN recovery_hash TEXT NOT NULL DEFAULT '';
--> statement-breakpoint
ALTER TABLE users ADD COLUMN deleted_at INTEGER;
--> statement-breakpoint
ALTER TABLE requests ADD COLUMN started_at INTEGER;
--> statement-breakpoint
ALTER TABLE requests ADD COLUMN requester_finished INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE requests ADD COLUMN recipient_finished INTEGER NOT NULL DEFAULT 0;
--> statement-breakpoint
ALTER TABLE requests ADD COLUMN completed_at INTEGER;
--> statement-breakpoint
CREATE TABLE student_checks(id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id),evidence_id TEXT NOT NULL REFERENCES files(id),status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','revision','rejected')),feedback TEXT NOT NULL DEFAULT '',reviewer_id TEXT REFERENCES users(id),created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE UNIQUE INDEX one_pending_student_check ON student_checks(user_id) WHERE status='pending';
--> statement-breakpoint
CREATE TABLE activity_records(request_id TEXT NOT NULL REFERENCES requests(id),user_id TEXT NOT NULL REFERENCES users(id),summary TEXT NOT NULL DEFAULT '',activities TEXT NOT NULL DEFAULT '',next_steps TEXT NOT NULL DEFAULT '[]',ai_summary TEXT,version INTEGER NOT NULL DEFAULT 1,updated_at INTEGER NOT NULL,PRIMARY KEY(request_id,user_id));
--> statement-breakpoint
CREATE TABLE peer_reviews(request_id TEXT NOT NULL REFERENCES requests(id),user_id TEXT NOT NULL REFERENCES users(id),rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),text TEXT NOT NULL,updated_at INTEGER NOT NULL,PRIMARY KEY(request_id,user_id));
--> statement-breakpoint
CREATE TABLE recording_consents(request_id TEXT NOT NULL REFERENCES requests(id),user_id TEXT NOT NULL REFERENCES users(id),consent INTEGER NOT NULL CHECK(consent IN (0,1)),updated_at INTEGER NOT NULL,PRIMARY KEY(request_id,user_id));
--> statement-breakpoint
CREATE TABLE user_blocks(user_id TEXT NOT NULL REFERENCES users(id),blocked_id TEXT NOT NULL REFERENCES users(id),created_at INTEGER NOT NULL,PRIMARY KEY(user_id,blocked_id),CHECK(user_id<>blocked_id));
--> statement-breakpoint
CREATE TABLE support_reports(id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id),target_id TEXT REFERENCES users(id),request_id TEXT REFERENCES requests(id),kind TEXT NOT NULL CHECK(kind IN ('inquiry','report')),text TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'open' CHECK(status IN ('open','resolved')),reply TEXT NOT NULL DEFAULT '',created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE ai_jobs(id TEXT PRIMARY KEY,user_id TEXT NOT NULL REFERENCES users(id),request_id TEXT NOT NULL REFERENCES requests(id),day TEXT NOT NULL,status TEXT NOT NULL DEFAULT 'processing',created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE UNIQUE INDEX one_active_ai_job ON ai_jobs(request_id,user_id) WHERE status='processing';
