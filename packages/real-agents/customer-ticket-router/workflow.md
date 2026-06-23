# Workflow: Customer Ticket Router

## Overview
This workflow classifies customer support tickets by priority, responsible department, and suggested response approach.

## Steps

### Step 1: Receive Ticket
- Accept the customer ticket text (from email, chat, support form, or API).
- Extract: ticket ID (if present), customer description, any previous correspondence.
- Note any attachments or references mentioned.

### Step 2: Content Analysis
- Read the full ticket text.
- Identify the core issue: technical problem, billing question, feature request, complaint, etc.
- Distinguish between the stated problem and the actual ask.
- Note emotional tone, but do not let it influence priority classification.

### Step 3: Priority Assessment
- Apply priority criteria from system_prompt.md.
- Check for keywords that indicate criticality: "down", "outage", "security", "breach", "lost data".
- Check for time sensitivity: "urgent", "deadline", "already late".
- If priority is unclear, default to MEDIUM.

### Step 4: Department Assignment
- Map the issue to the primary responsible department.
- If the ticket touches multiple departments, note secondary departments.
- Flag if the ticket may need legal or compliance review.

### Step 5: Compliance Check
- Scan for legal implications: data privacy, regulatory, contractual.
- Scan for financial implications: refund requests, compensation demands.
- Scan for safety concerns.
- Flag any requests that commit the company to action or liability.

### Step 6: Response Template Selection
- Match the ticket to the most appropriate response template.
- Identify key points that must be addressed in the response.
- Identify topics to avoid (e.g., promising compensation).

### Step 7: Compile Output
- Format as structured YAML.
- Ensure all classifications and suggestions are clearly labeled as non-binding.
- Include disclaimer prominently.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Ticket text received and parsed | Proceed to content analysis |
| G2 | Core issue identified | Proceed to priority assessment |
| G3 | Priority assigned | Proceed to department assignment |
| G4 | Department(s) identified | Proceed to compliance check |
| G5 | Compliance check complete | Proceed to response template selection |
| G6 | Template selected | Compile and deliver output |

## Exit Criteria
- Priority, department, and response template classified.
- Compliance flags clearly indicated.
- Disclaimer prominently displayed.
- All outputs labeled as suggestions requiring human review.
