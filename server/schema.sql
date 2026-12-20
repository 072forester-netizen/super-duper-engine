-- Cơ sở dữ liệu D1 cho máy chủ xếp hạng + đồng bộ của web trò chơi /choi.
-- Chạy một lần trong Cloudflare > D1 > (cơ sở dữ liệu) > Console. Chạy lại cũng không hỏng (IF NOT EXISTS).
CREATE TABLE IF NOT EXISTS players (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code_hash TEXT NOT NULL UNIQUE,   -- băm SHA-256 của mã khôi phục, không lưu mã gốc
  name TEXT NOT NULL,               -- biệt danh, không có thông tin cá nhân nào khác
  created INTEGER NOT NULL,
  last_run INTEGER NOT NULL DEFAULT 0,
  last_score INTEGER NOT NULL DEFAULT 0,
  sync TEXT,                        -- tiến trình trò chơi (JSON), tối đa 256 KB
  sync_t INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS runs (   -- vé ván chơi: máy chủ tự ghi giờ bắt đầu
  id TEXT PRIMARY KEY,
  player INTEGER NOT NULL,
  t0 INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS runs_t0 ON runs (t0);
CREATE TABLE IF NOT EXISTS best (   -- điểm tốt nhất: period = 'all' hoặc số tuần
  player INTEGER NOT NULL,
  game TEXT NOT NULL,
  key TEXT NOT NULL,
  period TEXT NOT NULL,
  score INTEGER NOT NULL,
  t INTEGER NOT NULL,
  PRIMARY KEY (player, game, key, period)
);
CREATE INDEX IF NOT EXISTS best_board ON best (game, key, period, score);
CREATE TABLE IF NOT EXISTS hits (   -- giới hạn số người chơi mới mỗi giờ theo địa chỉ mạng (chỉ lưu bản băm)
  k TEXT PRIMARY KEY,
  n INTEGER NOT NULL,
  t INTEGER NOT NULL
);
