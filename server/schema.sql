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
CREATE TABLE IF NOT EXISTS duels (  -- solo 1 đấu 1: phòng bằng mã, đấu trực tiếp (v5.11.0)
  code TEXT PRIMARY KEY,
  game TEXT NOT NULL,
  opts TEXT NOT NULL,
  seed INTEGER NOT NULL,
  a INTEGER NOT NULL,
  b INTEGER,
  sa INTEGER,
  sb INTEGER,
  t INTEGER NOT NULL,
  ra INTEGER NOT NULL DEFAULT 0,    -- đấu trực tiếp: A, B đã sẵn sàng
  rb INTEGER NOT NULL DEFAULT 0,
  start INTEGER,                    -- giờ máy chủ bắt đầu ván chung (ms)
  oka INTEGER NOT NULL DEFAULT 0,   -- tiến độ lúc đang chơi: số câu đúng / số câu đã trả lời
  na INTEGER NOT NULL DEFAULT 0,
  okb INTEGER NOT NULL DEFAULT 0,
  nb INTEGER NOT NULL DEFAULT 0,
  rated INTEGER NOT NULL DEFAULT 0, -- đã tính điểm solo (Elo) chưa
  da INTEGER,                       -- điểm solo A, B được cộng/trừ sau trận
  db INTEGER
);
CREATE INDEX IF NOT EXISTS duels_a ON duels (a, t);
CREATE INDEX IF NOT EXISTS duels_b ON duels (b, t);
CREATE TABLE IF NOT EXISTS elo (    -- điểm solo kiểu Elo: bắt đầu 1000, thắng cộng, thua trừ (v5.11.0)
  player INTEGER PRIMARY KEY,
  r INTEGER NOT NULL DEFAULT 1000,
  w INTEGER NOT NULL DEFAULT 0,
  l INTEGER NOT NULL DEFAULT 0,
  d INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS elo_r ON elo (r);
CREATE TABLE IF NOT EXISTS duel_rounds ( -- solo Hỗn hợp: điểm từng vòng (v5.11.0)
  code TEXT NOT NULL,
  side TEXT NOT NULL,
  i INTEGER NOT NULL,
  score INTEGER NOT NULL,
  PRIMARY KEY (code, side, i)
);
CREATE TABLE IF NOT EXISTS duel_ff (   -- ai đầu hàng trong trận (thua, bị trừ gấp đôi điểm solo)
  code TEXT PRIMARY KEY,
  side TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS renames (   -- lần đổi tên gần nhất: mỗi người 1 lần / 30 ngày
  player INTEGER PRIMARY KEY,
  t INTEGER NOT NULL
);
