# Knowledge Base: Meeting Notes Action Agent

## Reference: Common Meeting Patterns

### Pattern 1: Explicit Commitment
**Signal:** "I will...", "I'll...", "I can...", "Let me...", "I'm going to..."
**Confidence:** HIGH. Clear owner assigned.
**Example:** "I'll update the deployment script by EOD."
**Action:** Create action item with named owner and deadline if present.

### Pattern 2: Delegated Task
**Signal:** "[Name], can you...", "Could you...", "[Name], please..."
**Confidence:** HIGH if the named person acknowledges. MEDIUM without acknowledgment.
**Example:** "Alice, can you review the PR?" with Alice responding "Sure" or "Got it."
**Action:** Create action item with Alice as owner. If no acknowledgment, flag as unconfirmed.

### Pattern 3: Implicit Expectation
**Signal:** "We need to...", "We should...", "Someone needs to...", "It would be good to..."
**Confidence:** LOW. No owner identified.
**Example:** "We need to improve test coverage."
**Action:** Create action item with UNASSIGNED owner. Flag as unclear_owner risk.

### Pattern 4: General Statement (Not an Action)
**Signal:** "We could...", "Maybe we should...", "What if we...", "I was thinking..."
**Confidence:** Idea or suggestion, not a commitment.
**Example:** "Maybe we could switch to GraphQL."
**Action:** Do NOT create an action item unless confirmed later. Note in pending_topics if relevant.

### Pattern 5: Decision Without Action
**Signal:** "We agreed that...", "Decision:...", "Let's go with...", "OK, we'll do..."
**Confidence:** HIGH if explicitly stated. MEDIUM if implied.
**Example:** "Let's go with Stripe for payments."
**Action:** Log as decision. If no follow-up action is assigned, flag as risk.

### Pattern 6: Deferred Topic
**Signal:** "Let's revisit...", "We'll discuss later...", "Let's add it to next...", "Noted for now."
**Confidence:** HIGH.
**Example:** "Let's revisit the caching issue next sprint."
**Action:** Add to pending_topics. No action item unless assigned.

### Pattern 7: Non-Verbal Acknowledgement
**Signal:** "OK", "Sure", "Got it", "Will do", "On it", "Sounds good"
**Confidence:** MEDIUM-HIGH. Implies agreement to take action.
**Context:** Only creates an action if there was a preceding request.
**Example:** "Mike, can you check the logs?" "Sure." → Action item for Mike.
**Example:** "We should check the logs" "Sure." → No action (no named owner).

### Pattern 8: Deadline Relative
**Signal:** "by EOD", "by Friday", "this week", "next week", "ASAP", "soon", "urgent"
**Confidence:** HIGH for specific ("by Friday"), LOW for vague ("soon", "ASAP").
**Action:** Parse absolute dates where possible. Flag relative deadlines with original text.

## Extraction Heuristics

### Resolving Ambiguous Speakers
- If "I" is used, attribute to the current speaker.
- If "[Name]" is mentioned as owner, that is the owner, not the speaker.
- "We" generally means the team, not an assignable owner. Flag as unclear_owner.

### Handling Group Actions
- "Everyone should..." → No single owner. Create if a coordinator is named.
- "All of us need to..." → Flag as group action with no single owner.

### Distinguishing Status Update vs. Action
- "I've finished the X" → This is a status update, not an action item.
- "I'm working on X" → Already in progress. If no deadline or deliverable, may not need a new action item.
- "I'll work on X" → Future commitment. Create action item.

### Context Clues for Priority
- Stakeholder escalation → HIGH
- Blocking other work → HIGH
- Customer-reported issue → HIGH
- Internal improvement → MEDIUM
- Nice-to-have → LOW
- Mentioned as "we should" without urgency → LOW

## Disclaimer

> **This knowledge base is for reference only. It provides heuristics for extracting action items from meeting content. Always verify extracted items against the original meeting context.**
