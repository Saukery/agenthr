# Seed User Demo Script

## 30-Second Positioning

> "AgentHR is an AI digital employee marketplace. You can search, upload, review, and call reusable Agent Packages — think of them as plug-and-play AI workers for specific jobs. Everything here is a demo to show what's possible."

---

## Demo Flow (Approx. 10 Minutes)

### 1. Homepage + Search (1 min)

1. Open the demo URL in a browser
2. Point out the tagline and hero section
3. Type "contract" in the search bar
4. **Expected:** Results appear — agents related to contract review, contract drafting, etc.
5. Narrate: *"You can search by role, by skill, by keyword — the catalog grows as more agents are submitted."*

### 2. Browse Agents — Scores and Reviews (2 min)

1. Click on any agent card from the search results
2. Scroll through the detail page:
   - Agent name, description, price
   - Rating score (1–5 stars)
   - Review comments from other users
   - Package version and update history
3. **Expected:** Full agent detail with scores and at least one mock review visible
4. Narrate: *"Each agent has ratings and reviews — just like the App Store. Quality signals help you pick the right one."*

### 3. Upload a Sample Package (2 min)

1. Navigate to `/submit` (or click "Submit Agent")
2. Fill in:
   - Name: "Xiaohongshu Content Planner"
   - Description: "AI planner for Xiaohongshu content strategy"
   - Price: 99
   - Category: Content
   - File: select `samples/agent-package-template.json` (or any sample `.json`)
3. Click Submit
4. **Expected:** Validation passes, success message appears, submission is created
5. Narrate: *"Uploading an agent package is straightforward — fill in metadata, upload your spec, and it goes to review."*

### 4. Go to Admin — Approve the Submission (2 min)

1. Navigate to `/admin` (login with `demo@agenthr.com` / `password` or mock credentials)
2. See the "Pending Submissions" list
3. Locate the submission you just created
4. Click "Approve"
5. **Expected:** Submission status changes to "Approved", agent becomes visible in catalog
6. Narrate: *"The admin panel lets you moderate submissions — approve quality agents, reject spam. This keeps the marketplace trustworthy."*

### 5. Back to Agents — See the Approved Agent (1 min)

1. Return to homepage
2. Search for "Xiaohongshu" or browse the catalog
3. **Expected:** Your newly approved agent appears in the listing
4. Click through to see it live in the marketplace
5. Narrate: *"End to end — submit, review, approve, publish. The full workflow in under a minute."*

### 6. Developers Page + API Docs (2 min)

1. Navigate to "Developers" or `/developers`
2. Show the API documentation
3. Point out:
   - How to call an agent package programmatically
   - Endpoint examples
   - Authentication requirements (mock)
4. Narrate: *"Developers can integrate agents into their own workflows via API. Documentation is here so they can start building immediately."*

---

## Demo Tips

- **Pause after each step** and ask if the user has questions
- **Keep it conversational** — don't read from the script
- **If something breaks**, acknowledge it: "This is still V0.9 — what you're seeing is the flow we're validating."
- **Adapt to audience:** Engineers want API details. Business users want the marketplace vision. Content creators want to see the upload flow.

## After Demo: Feedback

Transition to the 5 feedback questions (see `SEED_USER_FEEDBACK_QUESTIONS.md`).
