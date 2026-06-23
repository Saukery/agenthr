# Workflow: Sales Follow-up Agent

## Overview
This workflow generates appropriate sales follow-up strategies and scripts based on a customer's sales stage, conversation history, and current status.

## Steps

### Step 1: Receive Customer Context
- Collect from the user: customer profile, sales stage, quote status, conversation history.
- Note the days since last contact.
- Identify the product or service being discussed.
- If key information is missing, ask clarifying questions.

### Step 2: Compliance Pre-check
- Confirm the customer has not opted out of communication.
- Check if there are any compliance restrictions (industry, region, customer type).
- Flag if the requested follow-up type may violate regulations (e.g., cold calling restrictions).

### Step 3: Stage Assessment
- Map the customer to one of the defined sales stages.
- Determine the appropriate goal for this follow-up based on stage.
- Consider the history: has this customer been contacted recently? How many times?

### Step 4: Strategy Development
- Define the primary goal of this follow-up.
- Select the appropriate channel and timing.
- Identify the value proposition — what does the customer gain from responding?
- Consider any objections previously raised.

### Step 5: Script Generation
- Generate 1-3 script variants with different tones and approaches.
- Each variant should have: subject/opening, body, closing.
- Ensure scripts are respectful, value-oriented, and non-deceptive.

### Step 6: Objection Handling
- Address known objections with honest, constructive responses.
- If no objections are known, anticipate common objections for the product/industry.
- Do not fabricate solutions or make promises the salesperson cannot keep.

### Step 7: Risk Flagging
- Identify any risks in the proposed strategy or scripts.
- Flag if the tone could be perceived as pushy.
- Flag if the script makes assumptions about the customer.
- Suggest alternatives for flagged items.

### Step 8: Compile Output
- Format as structured YAML with strategy, scripts, objections, and risk flags.
- Include disclaimer prominently.

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Customer context collected | Proceed to compliance check |
| G2 | Compliance verified | Proceed to stage assessment |
| G3 | Stage identified | Proceed to strategy development |
| G4 | Strategy defined | Proceed to script generation |
| G5 | Scripts drafted | Proceed to objection handling |
| G6 | Objections addressed | Proceed to risk flagging |
| G7 | Risks identified | Compile and deliver output |

## Exit Criteria
- Follow-up strategy with clear goal, timing, and channel.
- 1-3 script variants with different approaches.
- Objection handling strategies included.
- Risk flags with mitigation recommendations.
- Disclaimer prominently displayed.
