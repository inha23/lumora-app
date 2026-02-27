# Lumora

## Overview

Lumora is a premium mobile-first app for Instagram content strategy. Built with Expo (React Native SDK 54), it helps entrepreneurs and content creators generate strategies, posts (Reels, Carousels, Stories, Captions), sales scripts, 30-day content calendars, complete sales funnels, and paid traffic campaigns. Content generation is powered by real AI (OpenAI via Replit AI Integrations, gpt-4.1-nano) with a performance learning system that tracks results and adjusts content generation weights automatically.

The AI engine is enriched with world-class marketing intelligence: neuromarketing (Kahneman, Ariely), StoryBrand (Donald Miller), copywriting masters (Halbert, Ogilvy, Schwartz, Sugarman, Hopkins, Ray Edwards), Cialdini's 7 principles, emotional intelligence in sales (Goleman), funnel frameworks (Brunson, Walker, Deiss), branding (Sinek, Ries & Trout, Jung archetypes), and paid traffic strategies (Meta/Google/TikTok Ads).

The name "Lumora" combines *Lum* (light/clarity) and *Ora* (action/execution): **strategic clarity + fast execution + sales focus**.

## User Preferences

- Communication: Simple, everyday language (Portuguese-focused content)
- NO emojis in app UI — use @expo/vector-icons only
- Dark theme: midnight navy (#0A0E1A) + gold (#F0A500)
- Poppins font family throughout
- Code identifiers kept WITHOUT accents
- User-visible strings in Portuguese should have correct accents (direct UTF-8, never unicode escapes)

## System Architecture

### Frontend (Expo / React Native)

- **Framework**: Expo SDK 54, Expo Router v6 (file-based routing)
- **Navigation**: NativeTabs with liquid glass (iOS 26+), BlurView fallback for older iOS, solid background for web/Android
- **State**: ProfileContext (React Context + AsyncStorage) for user profile; @tanstack/react-query for server state
- **UI**: expo-linear-gradient, expo-blur, expo-glass-effect, react-native-reanimated (FadeInDown/FadeInUp animations), expo-haptics
- **Font**: Poppins via @expo-google-fonts/poppins
- **Colors**: constants/colors.ts — LUMORA object with midnight, deepBlue, gold, coral, purple, teal + gradient presets
- **Error handling**: components/ErrorBoundary.tsx wraps entire app

### Routing

```
app/
  _layout.tsx        -> Root Stack (providers, fonts, StatusBar, DrawerProvider, AppDrawer)
  index.tsx          -> Splash/redirect (checks profile -> onboarding or tabs)
  onboarding.tsx     -> 6-step profile wizard
  (tabs)/
    _layout.tsx      -> 4 visible bottom tabs (Início, Conteúdo, Calendário, Performance) + 5 hidden (href:null)
    index.tsx        -> Home dashboard: quick actions, bio generator, niche insights, hashtag strategy
    strategy.tsx     -> Strategy engine (AI positioning, StoryBrand, editorial pillars) [drawer only]
    content.tsx      -> Content engine (AI Reel/Carrossel/Story/Legenda with neuromarketing hooks) [bottom tab]
    sales.tsx        -> Sales engine (AI DM scripts, PASTOR framework, objection handling) [drawer only]
    funnel.tsx       -> Funnel engine (AI complete funnel: TOFU/MOFU/BOFU, WhatsApp scripts, sales page, follow-up, upsell) [drawer only]
    traffic.tsx      -> Traffic engine (AI paid campaigns: Meta/Google/TikTok Ads, A/B tests, optimization) [drawer only]
    calendar.tsx     -> AI 30-day content calendar with Customer Value Journey distribution [bottom tab]
    tools.tsx        -> Tools: viral predictor, compliance checker, competitor analysis, profile import [drawer only]
    performance.tsx  -> Performance tracking: weights, patterns, feedback, learning history [bottom tab]
components/
  AppDrawer.tsx      -> Slide-out drawer with sections (PRINCIPAL, CRIAR, CRESCER, PLANEJAR), animated overlay
  HamburgerHeader.tsx -> Hamburger button component, shown on all screens
context/
  DrawerContext.tsx   -> Open/close/toggle state for the drawer
```

### AI Engine (server/ai-engine.ts)

- Dual AI integration:
  - OpenAI via Replit AI Integrations (gpt-4.1-nano) — FREE
  - Groq API (Llama 3.1 8B) — Free alternative, enabled via `USE_GROQ=true` and `GROQ_API_KEY`
- 9 generation endpoints: strategy, content, sales, calendar, funnel, traffic, viral-score, compliance-check, competitor-analysis
- All prompts enriched with:
  - Performance data from historical posts (learned patterns, emotion weights, top hooks)
  - Marketing intelligence knowledge base (neuromarketing, StoryBrand, copywriting frameworks, Cialdini, EQ)
  - Context-specific knowledge selection based on content type
- Pipeline: DADOS → PADRAO → HIPOTESE → TESTE MENTAL → DECISAO ESTRATEGICA
- Automatic post saving on content generation for performance tracking
- Graceful fallback: If Groq fails or is disabled, falls back to OpenAI; if OpenAI fails, falls back to local engine.

### Offline Fallback System

- **AI Fallback**: If OpenAI is unavailable (quota exceeded, offline, etc.), ALL 6 main routes automatically fall back to local generation engine (lib/content-engine.ts):
  - /api/ai/strategy → localGenerateStrategy()
  - /api/ai/content → localGenerateContent()
  - /api/ai/sales → localGenerateSales()
  - /api/ai/calendar → localGenerateCalendar()
  - /api/ai/funnel → localGenerateFunnel()
  - /api/ai/traffic → localGenerateTraffic()
- **Database Fallback**: If PostgreSQL is unavailable, performance-engine.ts uses in-memory arrays for posts and weights. All CRUD operations (save, update, query) have try/catch wrapping the DB call with in-memory fallback.
- **Local Content Engine** (lib/content-engine.ts): Complete local generation for strategy, content, sales, calendar, funnel, and traffic — uses the full knowledge base (knowledge-base.ts, strategic-brain.ts, posts-database.ts, marketing-intelligence.ts) without any external API calls.
- The app NEVER shows an error to the user when external services are down — it gracefully degrades to local intelligence.

### Marketing Intelligence (lib/marketing-intelligence.ts)

- NEUROMARKETING: Limbic system, dopamine loops, loss aversion (Kahneman), anchoring, priming, mirror neurons, cognitive biases
- STORYBRAND: 7-part framework (Character→Problem→Guide→Plan→CTA→Avoid Failure→Success), one-liners
- COPYWRITING MASTERS: Schwartz awareness levels, Halbert principles, Ogilvy headlines, Sugarman slippery slide, PASTOR framework, Hopkins scientific advertising
- PERSUASION: Aristotle (Ethos/Pathos/Logos), Monroe Sequence, Cialdini 7 principles, NLP patterns
- EMOTIONAL INTELLIGENCE: Goleman framework applied to sales, empathy mapping, objection psychology
- PAID TRAFFIC: Meta/Google/TikTok platform-specific strategies, campaign structures, budget allocation
- FUNNEL FRAMEWORKS: Brunson Value Ladder, Walker PLF, Deiss CVJ, tripwire/webinar/challenge/quiz funnels
- BRANDING: Sinek Golden Circle, 12 Jung archetypes, Ries & Trout positioning

### Performance Engine (server/performance-engine.ts)

- 5-layer intelligence system: Onboarding -> Strategy -> Patterns -> Content -> Learning
- Score calculation: engajamento * 0.3 + salvamentos * 0.3 + comentarios * 0.1 + conversoes * 0.3
- Pattern extraction from top posts per niche (emotion, structure, type, framework)
- Dynamic weight adjustment per niche
- AI prompts include learned patterns to improve over time

### Knowledge Base (lib/knowledge-base.ts)

- 15 copywriting frameworks (PAS, AIDA, ADP, GHO, EHS, FVB, 4U, DSF, PASTOR, BAB+, QUEST, SLAP, PPPP, SCH, 4P)
- 17+ mental triggers including Cialdini + cognitive biases
- NEURO_HOOKS: pattern interrupt, open loops, curiosity gaps, identity statements, contrarian hooks, future pacing
- OBJECOES_UNIVERSAIS: 5 universal objection scripts with neuro-responses
- 10+ niches database with pains, desires, vocabulary, objections
- Instagram algorithm insights, tone adaptations, hashtag strategies

### Strategic Brain (lib/strategic-brain.ts)

- StoryBrand elements for each objective
- Buyer psychology stages (Schwartz 5 awareness levels)
- Emotional selling framework (Goleman EQ)
- Funnel stage strategies (TOFU/MOFU/BOFU with neuro-principles)
- Traffic integration strategies (organic + paid synergy)
- 18 marketing angles, 8 frameworks per objective, tone calibration

### Posts Database (lib/posts-database.ts)

- 56+ reference posts across 15+ niches
- Categories: funnel, storybrand, neuromarketing, traffic_creative, sales, general
- Funnel stage classification (TOFU/MOFU/BOFU)
- Neuro-principles tracking per post
- Utility functions: filter by niche, type, funnel stage, category, neuro-principle

### Database (PostgreSQL via Drizzle ORM)

- `performance_posts`: Generated content with engagement metrics and computed score
- `nicho_weights`: Per-niche learned weights, dominant patterns, performance stats
- `users`: Placeholder for future auth

### Backend (Express.js)

- Express 5 on port 5000, serves APIs and static landing page
- AI routes: POST /api/ai/strategy, /content, /sales, /calendar, /funnel, /traffic, /viral-score, /compliance-check, /competitor-analysis
- Performance routes (all POST): /api/performance/feedback, /patterns, /history, /import-posts
- Rate limiting: 10 req/min per IP on all AI routes
- Drizzle ORM + PostgreSQL

### Development

- Frontend: port 8081 (Expo dev server with HMR)
- Backend: port 5000
- Workflows: "Start Frontend" and "Start Backend"
- Environment: EXPO_PUBLIC_DOMAIN auto-set from Replit

## Key Dependencies

| Dependency | Purpose |
|---|---|
| expo-router | File-based routing |
| @expo-google-fonts/poppins | Typography |
| expo-linear-gradient | Gradient backgrounds/buttons |
| expo-blur / expo-glass-effect | Tab bar effects |
| react-native-reanimated | Entry animations |
| expo-haptics | Tactile feedback |
| expo-clipboard | Copy to clipboard |
| @tanstack/react-query | Data fetching |
| AsyncStorage | Local profile storage |
| @expo/vector-icons | Ionicons, Feather icons |
| openai | AI content generation |
| drizzle-orm / pg | Database ORM |
| @octokit/rest | GitHub integration |

### GitHub Integration

- Repository: https://github.com/inha23/lumora-app
- GitHub client: server/github.ts (Replit connector with token refresh)
- Push script: scripts/push-to-github.ts (pushes all project files to GitHub)
- Run `npx tsx scripts/push-to-github.ts` to sync latest code to GitHub
