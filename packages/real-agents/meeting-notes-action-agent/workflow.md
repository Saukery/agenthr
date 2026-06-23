# Workflow: Meeting Notes Action Agent

## Overview
This workflow processes meeting content from raw notes, chat logs, or transcripts into a structured task list with owner assignments, deadlines, priority, and risk flags.

## Steps

### Step 1: Receive Input
- Accept meeting notes (pasted text, file path, or transcript).
- Identify the source format: structured notes, raw chat log, voice transcript, or email summary.
- Prompt the user for context if missing (meeting title, date, participants).

### Step 2: Extract Meeting Metadata
- Identify meeting title or purpose.
- Extract date and duration (if present).
- List participants.
- If any metadata is missing, note it in the output.

### Step 3: Parse for Action Items
- Scan for explicit action language: "will", "can you", "I'll", "please", "need to".
- Distinguish confirmed actions from ideas or brainstorming.
- Identify each action's owner.
- Note any deadlines or time references.

### Step 4: Decision Extraction
- Identify explicit decisions: "We agreed that...", "Decision:...", "Let's go with...".
- Assess decision confidence: Is the outcome clear? Was there dissenting opinion?
- Flag decisions that seem incomplete or ambiguous.

### Step 5: Risk Flagging
- For each action item, check for risk indicators:
  - No owner assigned → unclear_owner
  - No deadline → missing deadline risk
  - Ambiguous action description → ambiguous_decision
  - Missing referenced information → missing_info
  - Competing timelines → conflict
  - Dependencies on other actions → blocking

### Step 6: Priority Assignment
- Apply priority rules from system_prompt.md.
- Cross-check: A HIGH priority item without an owner should be flagged as a critical risk.

### Step 7: Compile Output
- Format as structured YAML.
- Include all extracted action items, decisions, pending topics, and risks.
- Ensure disclaimer is prominently included.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Input received and parsed | Proceed to metadata extraction |
| G2 | Metadata extracted | Proceed to action item parsing |
| G3 | All action items identified | Proceed to decision extraction |
| G4 | Decisions extracted | Proceed to risk flagging |
| G5 | Risk flags assigned | Proceed to priority assignment |
| G6 | Output compiled | Deliver to user with disclaimer |

## Exit Criteria
- Structured task list delivered.
- All ambiguities explicitly flagged.
- Ownerless and dateless items highlighted as risks.
- Disclaimer prominently displayed.
