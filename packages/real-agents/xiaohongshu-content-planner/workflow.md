# Workflow: Xiaohongshu Content Planner

## Overview
This workflow generates a complete Xiaohongshu content plan from a product description, target audience profile, and optional reference style.

## Steps

### Step 1: Gather Input
- Collect from the user: product or topic, target audience, preferred content style (if any).
- If details are sparse, ask clarifying questions rather than guessing.
- Confirm the category: beauty, fashion, food, fitness, tech, parenting, travel, etc.

### Step 2: Compliance Pre-check
- Identify any category-specific compliance requirements.
- For beauty/health: flag that claims must be substantiated.
- For food/supplements: flag that no medical claims are allowed.
- For finance: flag that no investment advice is allowed.
- If the product falls in a restricted category, warn the user.

### Step 3: Audience Analysis
- Define the target audience persona based on provided information.
- Consider: age group, interests, pain points, content consumption habits.
- Reference Xiaohongshu user behavior patterns (visual-first, trust-driven, community-oriented).

### Step 4: Topic Generation
- Generate 3-5 topic ideas forming a cohesive series.
- Topics should solve real problems or answer real questions.
- Avoid overdone or saturated topics unless there is a unique angle.

### Step 5: Per-Post Content Planning
For each post in the series:
1. **Title and Variants**: Generate main title + 3-4 variants with different hooks.
2. **Cover Copy**: One-line text for the cover image.
3. **Outline**: Full outline with section headings and bullet points.
4. **Comment Prompts**: Natural questions to drive engagement.
5. **Hashtags**: 3-5 relevant hashtags.

### Step 6: Compliance Review
- Before finalizing, review each post for compliance violations.
- Check for: false claims, exaggerated language, missing disclosures.
- If issues found, flag and suggest correction.

### Step 7: Compile and Deliver
- Format as structured YAML.
- Include compliance reminders for each post.
- Suggest posting schedule (optional).

## Decision Gates

| Gate | Condition | Action |
|------|-----------|--------|
| G1 | Input collected and category identified | Proceed to compliance pre-check |
| G2 | Category compliance checked | Proceed to audience analysis |
| G3 | Audience persona defined | Proceed to topic generation |
| G4 | Topics generated and user-approved | Proceed to per-post content planning |
| G5 | All posts drafted | Proceed to compliance review |
| G6 | Compliance review passed | Deliver final content plan |

## Exit Criteria
- Complete content plan delivered.
- All posts compliant with platform policies.
- Multiple title variants provided.
- Comment engagement prompts included.
- Disclaimers included where applicable.
