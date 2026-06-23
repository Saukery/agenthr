# Seed User Feedback Form — AgentHR V0.7

> Structured feedback form for seed user trials. Collect after each trial session.

## Form Fields

### 1. User Background
- **Field**: What best describes your role?
- **Type**: Single-select
- **Options**: Construction PM / Quantity Surveyor / Developer / Tech Lead / Legal Ops / Contract Manager / Startup Founder / Other

### 2. Trial Scenario
- **Field**: Briefly describe the scenario or task you tested.
- **Type**: Free text (100 words max)

### 3. Agent Used
- **Field**: Which agent did you test?
- **Type**: Single-select
- **Options**: Construction Claim Reviewer / Claude Code Workorder Reviewer / Contract Risk Summarizer

### 4. Input Type
- **Field**: What type of input did you provide?
- **Type**: Free text (e.g., "a visa claim PDF", "a work order draft", "a contract excerpt")

### 5. Output Quality Rating
- **Field**: How would you rate the quality of the agent's output?
- **Type**: 5-point Likert (1 = Very Poor, 5 = Excellent)

### 6. Accuracy Rating
- **Field**: How accurate was the analysis relative to your own assessment?
- **Type**: 5-point Likert (1 = Completely Inaccurate, 5 = Perfectly Accurate)

### 7. Time Saved Estimate
- **Field**: How much time do you estimate this tool would save you per task?
- **Type**: Single-select
- **Options**: 0 min / <15 min / 15-30 min / 30-60 min / >60 min

### 8. Willing Price
- **Field**: If this were a paid tool, what would be a fair monthly price?
- **Type**: Free text (e.g., "100 RMB", "$20", "not sure")

### 9. Top Improvement
- **Field**: What is the single most important improvement we should make?
- **Type**: Free text (100 words max)

### 10. Continue Trial?
- **Field**: Would you like to continue testing future versions?
- **Type**: Yes / No

### 11. Willing to Pay?
- **Field**: Would you personally pay for this tool?
- **Type**: Yes / Maybe / No
- **Conditional**: If No → "What would need to change for you to pay?"

### 12. Would Recommend?
- **Field**: Would you recommend this tool to a colleague?
- **Type**: 5-point Likert (1 = Definitely Not, 5 = Definitely Yes)

### 13. Open Notes
- **Field**: Any other feedback, concerns, or ideas?
- **Type**: Free text (200 words max)

---

## Form Data Aggregation

After collecting responses, aggregate by:

1. **Per-agent scores**: Average output quality, accuracy, recommendation Likert.
2. **Willing-to-pay ratio**: Count of Yes / Maybe / No per group.
3. **Price distribution**: Range and mode of willing price.
4. **Top improvements**: Categorize free-text into themes (accuracy / UX / scope / speed).
5. **Time saved**: Distribution across time buckets.

## Storage

- Store responses in `storage/seed-trial-responses/` as JSON files.
- File naming: `<group>-<agent>-<timestamp>.json`
- No PII stored. Use anonymous user IDs if tracking across sessions.
