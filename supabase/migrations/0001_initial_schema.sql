-- Enable pgvector for embeddings
CREATE EXTENSION IF NOT EXISTS vector;

-- users_profile table
-- Since we are using Clerk, id should be text and we cannot strictly reference Supabase's auth.users table 
-- as Clerk users aren't automatically populated there.
CREATE TABLE users_profile (
  id text PRIMARY KEY,
  dietary_restrictions text[],
  health_goals text[],
  allergies text[],
  daily_calorie_target int,
  stripe_customer_id text,
  stripe_plan text DEFAULT 'free',
  onboarding_complete bool DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE users_profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own profile" ON users_profile FOR SELECT USING (auth.uid()::text = id);
CREATE POLICY "Users can update own profile" ON users_profile FOR UPDATE USING (auth.uid()::text = id);
CREATE POLICY "Users can insert own profile" ON users_profile FOR INSERT WITH CHECK (auth.uid()::text = id);

-- food_logs table
CREATE TABLE food_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text REFERENCES users_profile(id) ON DELETE CASCADE NOT NULL,
  logged_at timestamptz DEFAULT now(),
  food_name text NOT NULL,
  calories int NOT NULL,
  protein_g float NOT NULL,
  carbs_g float NOT NULL,
  fat_g float NOT NULL,
  fiber_g float NOT NULL,
  image_url text,
  source text CHECK (source IN ('ai', 'manual', 'search')),
  embedding vector(1536)
);

ALTER TABLE food_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own logs" ON food_logs FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Users can insert own logs" ON food_logs FOR INSERT WITH CHECK (auth.uid()::text = user_id);
CREATE POLICY "Users can update own logs" ON food_logs FOR UPDATE USING (auth.uid()::text = user_id);
CREATE POLICY "Users can delete own logs" ON food_logs FOR DELETE USING (auth.uid()::text = user_id);

-- Full text search and vector indices
CREATE INDEX food_logs_name_idx ON food_logs USING GIN (to_tsvector('english', food_name));
CREATE INDEX food_logs_embedding_idx ON food_logs USING hnsw (embedding vector_cosine_ops);

-- meal_plans table
CREATE TABLE meal_plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id text REFERENCES users_profile(id) ON DELETE CASCADE NOT NULL,
  week_start date NOT NULL,
  plan_json jsonb NOT NULL,
  generated_by text DEFAULT 'vertex-ai',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE meal_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own meal plans" ON meal_plans FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Users can insert own meal plans" ON meal_plans FOR INSERT WITH CHECK (auth.uid()::text = user_id);
CREATE POLICY "Users can delete own meal plans" ON meal_plans FOR DELETE USING (auth.uid()::text = user_id);

-- streaks table
CREATE TABLE streaks (
  user_id text PRIMARY KEY REFERENCES users_profile(id) ON DELETE CASCADE,
  current_streak int DEFAULT 0,
  longest_streak int DEFAULT 0,
  last_logged_date date
);

ALTER TABLE streaks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own streaks" ON streaks FOR SELECT USING (auth.uid()::text = user_id);
CREATE POLICY "Users can update own streaks" ON streaks FOR UPDATE USING (auth.uid()::text = user_id);
CREATE POLICY "Users can insert own streaks" ON streaks FOR INSERT WITH CHECK (auth.uid()::text = user_id);
