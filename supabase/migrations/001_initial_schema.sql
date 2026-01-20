-- Create prizes table
CREATE TABLE IF NOT EXISTS prizes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  symbol TEXT NOT NULL,
  name_en TEXT NOT NULL,
  name_ja TEXT NOT NULL,
  image_url TEXT,
  winner_name TEXT,
  won_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_prizes_winner_name ON prizes(winner_name);
CREATE INDEX IF NOT EXISTS idx_prizes_available ON prizes(winner_name) WHERE winner_name IS NULL;

-- Create RPC function for atomic prize drawing
-- Uses FOR UPDATE SKIP LOCKED to prevent race conditions
CREATE OR REPLACE FUNCTION draw_random_prize(p_winner_name TEXT)
RETURNS JSON
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_prize_id UUID;
  v_prize JSON;
BEGIN
  -- Select a random available prize and lock it
  SELECT id INTO v_prize_id
  FROM prizes
  WHERE winner_name IS NULL
  ORDER BY random()
  LIMIT 1
  FOR UPDATE SKIP LOCKED;

  -- Check if a prize was found
  IF v_prize_id IS NULL THEN
    RAISE EXCEPTION 'No prizes available';
  END IF;

  -- Update the prize with winner info
  UPDATE prizes
  SET winner_name = p_winner_name,
      won_at = now()
  WHERE id = v_prize_id;

  -- Return the updated prize
  SELECT row_to_json(p) INTO v_prize
  FROM (
    SELECT id, symbol, name_en, name_ja, image_url, winner_name, won_at
    FROM prizes
    WHERE id = v_prize_id
  ) p;

  RETURN v_prize;
END;
$$;

-- Enable RLS (Row Level Security)
ALTER TABLE prizes ENABLE ROW LEVEL SECURITY;

-- Policy: Allow anyone to read prizes (for the legend)
CREATE POLICY "Allow public read access to prizes"
ON prizes FOR SELECT
USING (true);

-- Policy: Only service role can insert/update/delete
-- (API routes use service role key)
CREATE POLICY "Allow service role full access"
ON prizes FOR ALL
USING (auth.role() = 'service_role')
WITH CHECK (auth.role() = 'service_role');

-- Prize data
INSERT INTO prizes (symbol, name_en, name_ja, image_url) VALUES
  ('🍮', 'Creme Brulee Tart', 'クレームブリュレタルト', '/prizes/1.png'),
  ('🍮', 'Creme Brulee Tart', 'クレームブリュレタルト', '/prizes/1.png'),
  ('🥧', 'Brulee Cream Tarte', 'ブリュレクリームタルト', '/prizes/2.png'),
  ('🥧', 'Brulee Cream Tarte', 'ブリュレクリームタルト', '/prizes/2.png'),
  ('🌳', 'Sugar Butter Sandwich Tree', 'シュガーバターサンドの木', '/prizes/3.png'),
  ('🥜', 'Pistachio Sand', 'ピスタチオサンド', '/prizes/4.png'),
  ('🍫', 'Brulee Chocolat Tarte', 'ブリュレショコラタルト', '/prizes/5.png'),
  ('🥐', 'Brulee Millefeuille', 'ブリュレミルフィーユ', '/prizes/6.png'),
  ('🥔', 'JAGA BOULDE', 'じゃがボルダ', '/prizes/7.png');
