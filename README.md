# NutriAI — Smart Food Assistant

NutriAI is an industry-grade, AI-driven personal health assistant designed to help individuals make better food choices and develop sustainable, healthier eating habits through deep contextual intelligence and seamless behavioral nudging.

## Chosen Vertical
**Personal Health & Nutrition Intelligence**

## Approach and Logic

NutriAI's core philosophy centers on **Behavioral Nudge Theory** — the idea that small, contextual interventions can influence decision-making without restricting freedom of choice. By utilizing Google Gemini Vision API, NutriAI eliminates the "friction" of manual food logging (a major barrier to habit formation) and replaces it with a simple, photo-based interaction. This immediate feedback loop — seeing high-fidelity macros and nutritional breakdowns instantly after a meal — creates a "gamified" awareness that naturally steers users toward their stated health goals.

The second pillar of our approach is **Dynamic Personalization**. Instead of static calorie targets, our Vertex AI engine continuously analyzes a rolling 30-day window of user behavior, dietary restrictions, and historical success. This results in a 7-day meal plan that doesn't just meet a number but adapts to the user's taste and past choices. Coupled with Google Maps integration, we provide real-world nutritional support by finding healthy dining options when users are away from home, ensuring "better choices" are always the path of least resistance.

## How the Solution Works

1. **Intelligent Onboarding**: Users define their dietary baseline (e.g., Vegan, Keto), allergies, and specific health goals.
2. **AI-Powered Photo Logging**: A user captures a meal; Gemini Vision identifies the ingredients, estimates portions, and predicts macros (Prot/Carbs/Fat/Fiber) with high confidence.
3. **Behavioral Dashboard**: Visualized progress through custom SVG "Nutrition Rings" provide instant clarity on daily caloric and macro-budgets.
4. **Predictive Planning**: Vertex AI generates a bespoke 7-day meal plan based on the user's profile and logging history.
5. **Real-world Discovery**: Users use the integrated Google Maps finder to locate healthy restaurants filtered by their specific dietary needs (e.g., high protein, gluten-free).
6. **Smart Engagement**: Personalized weekly digests via Resend summarize streaks and nutritional wins, reinforcing the user's healthy habit loop.
7. **Premium Gating**: Integrated Stripe subscriptions manage access to advanced tiers (Pro and Family) with secure webhook-driven lifecycle management.

## Architecture

```mermaid
graph TD
    User((User)) --> NextJS[Next.js 14 App Router]
    
    subgraph "Frontend & UI"
        NextJS --> Tailwind[Tailwind CSS & Shadcn/UI]
        NextJS --> Framer[Micro-animations]
        NextJS --> Clerk[Clerk Auth - Google OAuth]
    end

    subgraph "Google Services Ecosystem"
        NextJS --> Gemini[Gemini Vision API - Food Recognition]
        NextJS --> VertexAI[Vertex AI - Personalized Meal Planning]
        NextJS --> GMap[Google Maps Platform - Restaurant Discovery]
        NextJS --> GRun[Google Cloud Run - Deployment]
    end

    subgraph "Data & Backend"
        NextJS --> Supabase[Supabase PostgreSQL / pgvector]
        NextJS --> Resend[Resend - Health Insights Emails]
        NextJS --> Stripe[Stripe - Subscriptions]
    end
```

## Google Services Integration
- **Gemini Vision API**: Precise ingredient and caloric identification from photos.
- **Vertex AI (Gemini Pro/Flash)**: Context-aware 7-day meal plan generation.
- **Google Maps Platform**: Proximity-based healthy restaurant discovery.
- **Google Cloud Run**: Scalable, containerized deployment of the full-stack app.
- **Google Cloud Storage**: Secure, persistent storage for user food photos.
- **Google Secret Manager**: Secure handling of all API keys and secrets.

## Local Setup

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/nutriai
   cd nutriai
   ```

2. **Environment Configuration**:
   Copy `.env.example` to `.env.local` and populate with your keys.
   ```bash
   cp .env.example .env.local
   ```

3. **Install Dependencies**:
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```

5. **Execute Health Checks**:
   ```bash
   npm test          # Unit tests
   npm run test:e2e  # Playwright E2E & Accessibility tests
   ```

## Deployment

Deploy via Google Cloud SDK:
```bash
gcloud run deploy nutriai --source . --region asia-south1
```

## Assumptions
- Access to a steady internet connection for real-time AI and Map services.
- Geolocation permissions granted by the user for restaurant discovery.
- Accuracy of nutritional data via Gemini is approximated and for informational use.
