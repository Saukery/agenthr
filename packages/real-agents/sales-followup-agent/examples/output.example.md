# Example Output — Follow-up Plan

> **NOTE:** This is a purely fictional example for testing purposes only.

---

```yaml
followup_plan:
  customer_name: TechFlow Solutions Ltd.
  contact_person: Sarah Chen
  current_stage: QUOTE_SENT
  days_since_last_contact: 6
  recommended_action: Gentle follow-up confirming receipt, addressing migration concerns

  strategy:
    goal: Confirm quote receipt, address unspoken migration concern, offer next step
    timing: Send within 1-2 days (day 7-8 after quote)
    channel: Email (primary), followed by LinkedIn message if no response in 5 days
    value_proposition: Offer a migration planning session to reduce switching friction

  script:
    - variant: "Standard — Professional"
      tone: professional
      subject_or_opening: "Quick check on your Team Plan quote"
      body: |
        Hi Sarah,

        I wanted to follow up on the Team Plan quote I sent last week and see if you had any questions.

        A few things that came to mind after our demo:
        - We've helped several teams migrate from tools like Asana — most complete the transition within 2-3 weeks with no data loss.
        - Our API team can do a technical call with your engineers to walk through the Jira integration requirements.
        - The role-based permissions support exactly the contractor access model you mentioned.

        Would it be helpful to set up a short migration planning session? No commitment — just a chance to see how the transition would work for your team.
      closing: |
        Let me know what works best for you. Happy to jump on a call or answer via email.

        Best regards,
        [Your name]

    - variant: "Value-focused — Consultative"
      tone: consultative
      subject_or_opening: "Migration planning for TechFlow — a quick proposal"
      body: |
        Hi Sarah,

        Hope the past week has been productive.

        After our demo, I spent some time thinking about the migration from Asana and the API integration with your Jira instance. I've put together a quick migration outline that addresses the key areas we discussed.

        Here's what I'd suggest as a starting point:
        1. A 30-minute technical call between our API team and your engineers
        2. A data mapping session for your existing Asana projects
        3. A sandbox environment for testing before full rollout

        No strings attached — I'd like you to feel confident about the transition before making any decision.

        Would you be open to a 15-minute call this week to walk through this?
      closing: |
        Looking forward to your thoughts.

        Best,
        [Your name]

    - variant: "Light-touch — Friendly"
      tone: friendly
      subject_or_opening: "Quick question about the demo"
      body: |
        Hi Sarah,

        Just checking in — did you get a chance to review the quote? Happy to clarify anything or adjust if needed.

        Also, one thing I forgot to mention in the demo: we offer a 30-day migration assistance period at no extra cost. Might help with the transition planning.

        Let me know if you'd like a quick call to discuss!
      closing: |
        Cheers,
        [Your name]

  objections_addressed:
    - objection: "Migration effort from Asana is too high"
      response_strategy: "Offer a structured migration plan with timeline. Share anonymized case study of similar-sized company that migrated. Offer sandbox trial for parallel run."
      sample_response: "Most teams our size complete the migration in 2-3 weeks. We provide a dedicated migration specialist during the first 30 days. Would a sandbox trial help your team evaluate the transition risk?"

    - objection: "High cost compared to current tool"
      response_strategy: "Reinforce ROI from improved reporting and API integration. ROI from reduced manual reporting alone often offsets the cost difference within 3 months."
      sample_response: "The reporting and API capabilities typically save engineering teams 5-10 hours per week in manual reporting. At $1,550/mo, if it saves just 5 hours of engineering time, it pays for itself."

    - objection: "Need more time to evaluate"
      response_strategy: "Offer extended trial period. Suggest specific evaluation criteria. Respect their timeline while keeping the conversation warm."
      sample_response: "Totally understand. Would a 14-day extended trial with your own data help with the evaluation? I can set that up anytime."

  risk_flags:
    - risk: "Sarah may be comparing multiple quotes. This follow-up should add value, not pressure."
      recommendation: "Lead with the migration planning offer rather than asking for a decision."

    - risk: "The 'Quick question' variant may feel like a generic check-in."
      recommendation: "Use the consultative variant for higher-value perception."

    - risk: "Technical decision may involve Sarah's team leads, not just Sarah."
      recommendation: "Offer to include the team leads in the technical call."

  notes:
    - "Quote expires 2026-07-14 — no urgency needed yet."
    - "If no response in 5 days, try LinkedIn message or call."
    - "Prepare a one-pager on migration case studies as backup."
    - "Track open rates and click-throughs if using email tracking."
    - "Do NOT mention competitors or discount unless Sarah brings it up."

disclaimer: |
  This follow-up plan is a suggestion only. All scripts must be reviewed
  by human sales professionals before use. The agent does not send any
  communications or contact customers directly.
```
