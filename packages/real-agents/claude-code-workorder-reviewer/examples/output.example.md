# Example Review Report (Output)

> **NOTE:** This is a fictional example for testing purposes only.

---

```yaml
assessment: FAIL
summary: Work order is missing red lines, modification scope, verification commands, commit strategy, and authorization. Attachment (brand guide PDF) is unreadable by Claude Code.

checks:
  objective_clarity: NEEDS_WORK - "Update dashboard chart colors" is clear but success is subjective ("looks good"). No measurable acceptance criteria.
  red_lines: FAIL - No red lines specified. Chart color config path not identified. Risk of modifying unrelated chart components or production configs.
  modification_scope: FAIL - No files or directories specified for modification. Agent must guess where chart config lives. Risk of scope creep.
  verification: FAIL - No verification commands. "Make sure they look good" is not verifiable. No build/test/lint commands.
  commit_strategy: FAIL - "Commit and push" without commit message convention, scope definition, or sign-off requirement.
  risk_assessment: FAIL - Brand guide is a PDF attachment, which Claude Code cannot read. Chart config could be in production. No rollback plan.
  authorization: FAIL - No mention of Boss authorization for commit/push. No approval gate defined.

findings:
  - severity: HIGH
    finding: Brand guide is attached as PDF. Claude Code cannot read PDF attachments. Request hex values in text form.
  - severity: HIGH
    finding: No red lines defined. Agent could accidentally modify production chart configs, CSS frameworks, or unrelated components.
  - severity: HIGH
    finding: No verification step. Color changes might break accessibility contrast ratios, dark mode, or print stylesheets.
  - severity: MEDIUM
    finding: No file paths provided. Agent must search for chart config, increasing risk of modifying wrong files.
  - severity: MEDIUM
    finding: "Commit and push" without review step bypasses normal code review process.
  - severity: LOW
    finding: No priority context - is this a hotfix for production or a scheduled update?

revised_workorder: |
  ## Work Order: Update Dashboard Chart Color Palette

  ### Objective
  Replace the chart color hex values in `src/components/dashboard/charts/chartConfig.ts`
  with the new brand palette listed below. Do NOT modify any other files.

  ### Brand Colors (New)
  - Primary: #2A6B9C
  - Secondary: #E8913A
  - Accent: #5CB85C
  - Background: #F8F9FA
  - Text: #333333
  - Error: #D9534F
  - Warning: #F0AD4E

  ### Red Lines (DO NOT)
  - Do NOT modify any file outside `src/components/dashboard/charts/`
  - Do NOT modify CSS, theme, or global style files
  - Do NOT modify backend or API files
  - Do NOT deploy or push to production
  - Do NOT create new files unless necessary for testing

  ### Modification Scope
  - ALLOWED: Edit `src/components/dashboard/charts/chartConfig.ts`
  - ALLOWED: Create `src/components/dashboard/charts/__tests__/chartConfig.test.ts` for verification
  - READ-ONLY: All other files in the repository

  ### Verification
  1. Run: `npm run typecheck` (ensure types are correct)
  2. Run: `npm test -- --testPathPattern=charts` (chart tests pass)
  3. Run: `npm run build` (full build succeeds)
  4. Manual: Confirm contrast ratios meet WCAG AA standards using the new colors

  ### Commit Strategy
  - Commit message format: `feat(dashboard): update chart color palette to new brand guidelines`
  - Commit scope: ONLY the changed config file + any new test file
  - Do NOT commit lockfiles, build artifacts, or unrelated changes
  - Require Boss authorization before commit

  ### Authorization
  - Step 1: Boss authorization required BEFORE starting execution
  - Step 2: Boss authorization required BEFORE commit
```
