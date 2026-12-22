# Projects content audit

Reviewed December 22, 2026. This records content evidence and selection decisions; it is not an assertion that every remote backend was tested.

## Selection

Independent, in order: Startup Street, ThreadCounty, CSES Enhanced, Last Man Standing 4.0.
Collaborative: FleetTrack, InterviewIQ, 3D ULPIN, TantraFiesta.
HostelChef, CheetahType, and Elevate are excluded by owner choice. No records for these existed in the portfolio data. CommerceOS's existing record and metadata remain in the data array with `collection: 'unlisted'` because it is under development.

## Evidence and limits

- **Startup Street:** owner confirmed independent development for E-Summit, stack, double-entry PostgreSQL ledger, immutable postings, database-controlled wallet balances, Google OAuth, participant wallets, QR transactions, and event controls. Supplied repository https://github.com/tushar-313/Startup_street returns public 404, including the GitHub API. No public source link or demo is rendered. No capacity claims. Stack and architecture are owner-confirmed, not independently source-verified.
- **ThreadCounty:** https://github.com/tushar-313/ThreadCounty . Reviewed README, frontend/package.json, frontend/next.config.ts, backend/app/api/routes/uploads.py, reports.py, and backend/app/services/ai_analysis.py. The analysis service generates simulated values and suggestions from filename and file size; it does not inspect image pixels. The portfolio explicitly labels this. Frontend upload/page.tsx uses Tesseract.js and image compression; history/page.tsx implements browser speech recognition and report downloads. Supabase authentication, records, storage integration, and PWA configuration exist. Public homepage renders; authenticated workflows were not exercised. Homepage marketing claims are not evidence of accuracy or usage and are not repeated in this portfolio.
- **CSES Enhanced:** https://github.com/tushar-313/CSES-extension . Reviewed README, package.json, source tree, and src/shared/idb.ts for local drafts and five-version history. Genuine screenshot: docs/screenshots/workspace-light.jpg, copied unchanged into public/images/projects/cses-workspace.jpg. No separate hosted demo or verified store listing. Source inspection is not a completed extension interoperability test.
- **LMS:** https://github.com/tushar-313/LMS_4.0 . Reviewed README, package.json, src/questions/question-bank.ts and src/persistence/backup-manager.ts. Question deduplication and validated backups are implemented; persistence and game test suites exist (not run in this audit). Independent ownership, TantraFiesta '26 usage, 20 teams and 80 participants were confirmed by owner. Screenshot captured from https://lms-4-0-one.vercel.app/ using a local browser session; no remote event records were changed.
- **FleetTrack:** https://github.com/tushar-313/Hacksagon_FleetTrack_TeamFlux . README and root/server/src/services/socketService.js show tenant-scoped Socket.IO updates driven by a simulation. No real GPS or production claims. Commit 313aac8756ce085f452974f7515781df3825ab59 attributed to tushar-313 adds the user model. Commit ebb611238d46ab506dfdbf324d2fbed3f8dbcef8 modifies frontend styling and tracking UI. Contribution wording is limited to backend user model and frontend interface. Public site renders; authenticated workflows untested.
- **InterviewIQ:** https://github.com/tushar-313/InterviewIQ . README, source tree and backend/app/api/v1/endpoints/mock_interview.py support interview practice, Groq integration, FastAPI and Supabase. Session/chat history uses in-memory stores, so durable interview history is not claimed. Commit feabf47720e9465b3a4b93d35096b09e41d18016 attributed to tushar-313 adds pypdf résumé extraction; content describes that specific contribution. Advertised https://start-eosin-nu.vercel.app/ returns 404 and is omitted.
- **3D ULPIN:** https://github.com/tushar-313/3D_ULPIN_SIH . README, requirements.txt, backend/main.py, backend/database.py and backend/routers/topology.py establish FastAPI, SQLite parcel records and spatial validation wiring. Seeded title/party records are simulated. Do not claim official government endorsement, legal compliance, production adoption, or independently validated model accuracy. Author-filtered commits did not establish specific feature responsibility; use team member only. No verified demo.
- **TantraFiesta:** https://www.tantrafiesta.in/ and https://www.tantrafiesta.in/developers render successfully. Credits identify Tushar Agarwal as Full Stack Developer among the team. Next.js asset paths and Flight payloads establish the deployed React/Next.js frontend; other technologies and specific backend responsibilities remain unverified. No repository link was supplied.

## Layout and implementation

Project data remains in src/data/portfolio.ts. The collection field controls selection without deleting unlisted records. FeaturedProject renders independent rows; ProjectCard renders compact team entries; ProjectLinks shares accessible links. Only real CSES and LMS screenshots are displayed. Other featured rows use engineering notes, without simulated product interfaces. Site palette, typography, unrelated content and shared styles are unchanged.

Remote links use “Visit site” rather than promising a fully functioning backend demo. Repository links and public sites are checked separately from source-level feature verification.

## Verification results

- TypeScript: `./node_modules/.bin/tsc --noEmit` passed.
- Production: `npm run build` passed.
- `git diff --check` passed. The project has no configured lint script.
- Headless Chrome: 390×844, 820×1180 and 1440×1000; no horizontal overflow; four featured rows and four collaborative cards; 1/2/3 collaborative columns respectively; both local screenshots loaded. Desktop cards measured equal heights.
- Inspected responsive screenshots. Focused links have a visible solid outline. Reduced-motion mode keeps content visible; no added project motion beyond colour transitions. No browser console/page errors during the responsive checks.
- All 11 rendered external URLs returned HTTP 200: six repository URLs, ThreadCounty, LMS, FleetTrack, TantraFiesta, and developer credits. Public homepages were inspected in Chrome; authenticated backend workflows were not tested.
- No dependencies installed, commits created, deployments made, or unrelated sections edited.

## Files changed for this refinement

- src/data/portfolio.ts
- src/types/portfolio.ts
- src/components/sections/ProjectsSection.tsx
- src/components/sections/ProjectCard.tsx
- src/components/sections/FeaturedProject.tsx (new)
- src/components/sections/ProjectLinks.tsx (new)
- public/images/projects/cses-workspace.jpg (new)
- public/images/projects/lms-dashboard.webp (new)
- docs/projects-audit.md (new)
