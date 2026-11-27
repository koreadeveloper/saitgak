CREATE TABLE users (id TEXT PRIMARY KEY, username TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, salt TEXT NOT NULL, name TEXT NOT NULL, major TEXT NOT NULL DEFAULT '', photo_id TEXT, bio TEXT NOT NULL DEFAULT '', categories TEXT NOT NULL DEFAULT '[]', availability TEXT NOT NULL DEFAULT '', role TEXT NOT NULL DEFAULT 'student' CHECK(role IN ('student','admin')), is_peer INTEGER NOT NULL DEFAULT 0, points INTEGER NOT NULL DEFAULT 10000, escrow INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE auth_sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), expires_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX sessions_user ON auth_sessions(user_id);
--> statement-breakpoint
CREATE TABLE rate_limits (key TEXT PRIMARY KEY, count INTEGER NOT NULL, window_end INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE files (id TEXT PRIMARY KEY, owner_id TEXT NOT NULL REFERENCES users(id), kind TEXT NOT NULL CHECK(kind IN ('profile','evidence')), name TEXT NOT NULL, content_type TEXT NOT NULL, size INTEGER NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE applications (id TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES users(id), categories TEXT NOT NULL, motivation TEXT NOT NULL, experience TEXT NOT NULL, evidence TEXT NOT NULL, links TEXT NOT NULL DEFAULT '[]', status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','approved','revision','rejected')), feedback TEXT NOT NULL DEFAULT '', reviewer_id TEXT REFERENCES users(id), created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE UNIQUE INDEX one_pending_application ON applications(user_id) WHERE status = 'pending';
--> statement-breakpoint
CREATE TABLE requests (id TEXT PRIMARY KEY, requester_id TEXT NOT NULL REFERENCES users(id), recipient_id TEXT NOT NULL REFERENCES users(id), category TEXT NOT NULL, text TEXT NOT NULL, date_label TEXT NOT NULL, time_label TEXT NOT NULL, start_at INTEGER NOT NULL, end_at INTEGER NOT NULL, spot TEXT NOT NULL, reward INTEGER NOT NULL DEFAULT 0, status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending','accepted','rejected','cancelled','done')), requester_checkin INTEGER NOT NULL DEFAULT 0, recipient_checkin INTEGER NOT NULL DEFAULT 0, transition_id TEXT, created_at INTEGER NOT NULL, updated_at INTEGER NOT NULL, CHECK(requester_id <> recipient_id), CHECK(start_at < end_at));
--> statement-breakpoint
CREATE INDEX requests_sender ON requests(requester_id,created_at);
--> statement-breakpoint
CREATE INDEX requests_recipient ON requests(recipient_id,created_at);
--> statement-breakpoint
CREATE TABLE admin_setup (id INTEGER PRIMARY KEY CHECK(id=1), user_id TEXT NOT NULL REFERENCES users(id), used_at INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE audit_log (id TEXT PRIMARY KEY, actor_id TEXT NOT NULL REFERENCES users(id), operation TEXT NOT NULL, target_id TEXT NOT NULL, created_at INTEGER NOT NULL);
--> statement-breakpoint
