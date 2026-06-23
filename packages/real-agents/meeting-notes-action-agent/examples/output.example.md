# Example Output — Structured Task List

> **NOTE:** This is a purely fictional example for testing purposes only.

---

```yaml
meeting_summary:
  title: Product Sprint Planning
  date: 2026-06-20
  participants:
    - Alice (PM)
    - Bob (Dev)
    - Carol (Design)
    - Dave (QA)
  duration: Not stated

action_items:
  - id: A1
    action: Get marketing approval for login page redesign mockups
    owner: Carol
    deadline: Monday (2026-06-23)
    priority: HIGH
    flags: []
    depends_on: []

  - id: A2
    action: API integration for new login flow
    owner: Bob
    deadline: 2026-06-27 (next Friday)
    priority: HIGH
    flags:
      - type: blocking
        detail: "Blocked on auth endpoint specs from backend team"
    depends_on: [A4]

  - id: A3
    action: Ping backend team for auth endpoint specs
    owner: Alice
    deadline: NO DEADLINE SPECIFIED
    priority: HIGH
    flags:
      - type: missing_info
        detail: "Need to talk to backend lead after this meeting"
    depends_on: []

  - id: A4
    action: Provide auth endpoint specs to Bob
    owner: Alice
    deadline: NO DEADLINE SPECIFIED
    priority: HIGH
    flags: []
    depends_on: []

  - id: A5
    action: Run regression test suite for payment module
    owner: Dave
    deadline: This week (2026-06-21 week)
    priority: MEDIUM
    flags: []
    depends_on: []

  - id: A6
    action: Fix currency conversion bug
    owner: Bob
    deadline: Before next release (2026-06-30)
    priority: MEDIUM
    flags:
      - type: conflicting_priorities
        detail: "Assigned after API integration (A2) but both assigned to Bob"
    depends_on: [A2]

  - id: A7
    action: Escalate staging deployment pipeline failure with infra lead
    owner: Alice
    deadline: NO DEADLINE SPECIFIED
    priority: HIGH
    flags:
      - type: blocking
        detail: "Blocking staging deployments"
    depends_on: []

  - id: A8
    action: Document deployment pipeline issue in incident tracker
    owner: Dave
    deadline: After meeting
    priority: HIGH
    flags: []
    depends_on: []

  - id: A9
    action: Compile customer feedback summary for leadership team
    owner: Carol
    deadline: Thursday (2026-06-26)
    priority: HIGH
    flags:
      - type: missing_info
        detail: "Needs raw data from CS team"
    depends_on: []

  - id: A10
    action: Create ticket for caching issue
    owner: Dave
    deadline: NO DEADLINE SPECIFIED
    priority: LOW
    flags:
      - type: ambiguous_decision
        detail: "Added to backlog for next sprint but no priority or requirements defined"
    depends_on: []

  - id: A11
    action: Send daily updates to Slack channel
    owner: ALL PARTICIPANTS
    deadline: EOD (2026-06-20)
    priority: MEDIUM
    flags: []
    depends_on: []

decisions:
  - topic: Sprint priorities
    outcome: "API integration first, currency conversion fix second, caching issue deferred to next sprint"
    confidence: clear
  - topic: Dashboard redesign
    outcome: "Deferred until user research findings are finalized"
    confidence: clear
  - topic: Currency conversion bug ownership
    outcome: "Assigned to Bob after API work completes"
    confidence: partial

pending_topics:
  - topic: Dashboard redesign start date
    reason: Deferred; awaiting user research findings
  - topic: Caching issue
    reason: Deferred to next sprint; ticket to be created

risks:
  - risk: "A2 (API integration) blocked on A4 (backend specs). Alice's commitment to talk to backend lead has no deadline."
    severity: HIGH
  - risk: "A6 (currency conversion fix) conflicts with A2 (API integration) — both assigned to Bob with sequential priority but tight timeline."
    severity: MEDIUM
  - risk: "A7 (pipeline escalation) has no deadline; blocking issue may go unaddressed."
    severity: MEDIUM
  - risk: "A9 (customer feedback summary) depends on CS team data Carol does not yet have."
    severity: MEDIUM

disclaimer: |
  This task list is automatically extracted from meeting notes.
  Verify all items with participants before acting.
  No task assignments are legally binding.
```
