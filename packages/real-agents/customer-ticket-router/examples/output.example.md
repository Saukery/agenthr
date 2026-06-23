# Example Output — Ticket Classification

> **NOTE:** This is a purely fictional example for testing purposes only.

---

```yaml
ticket_classification:
  ticket_id: TKT-20260615-0042
  subject: "Cannot export project files — deadline today, Error E-1042"
  priority: CRITICAL
  priority_rationale: |
    Customer has a hard client deadline tomorrow. Export function is completely
    blocked. No workaround found. Error code suggests a system-level issue
    rather than user error.

  department: TECHNICAL_SUPPORT
  secondary_departments:
    - CUSTOMER_SUCCESS
  escalation_required: true
  escalation_reason: |
    CRITICAL priority with hard client deadline. Repeated troubleshooting
    attempted by customer. May need engineering team to investigate Error E-1042.

  response_suggestion:
    template: ACKNOWLEDGMENT
    key_points:
      - Acknowledge urgency and impact on client deliverable
      - Confirm Error E-1042 is being investigated
      - Do NOT promise a specific fix time
      - Offer alternative: can support team manually export and send files?
      - Confirm customer identity and account ownership before file access
      - Set expectation for next update within 1 hour
      - Escalate to engineering team for Error E-1042 investigation
    avoidance:
      - Do NOT promise that files can be recovered (unknown until investigated)
      - Do NOT say "this is a known issue" unless verified
      - Do NOT suggest workarounds already attempted by customer
      - Do NOT promise SLA or specific resolution time

  compliance_flags:
    - type: privacy
      detail: "Customer requesting manual file export — requires identity verification before granting access to project files"
      action_required: "Verify account ownership before performing manual export"

    - type: financial
      detail: "If export failure causes missed client deadline, customer may seek compensation or service credit"
      action_required: "Do not proactively offer compensation. If customer asks, escalate to supervisor."

  notes:
    - "Customer has been with the platform since March 2025 (Team Plan)."
    - "Previous tickets: password reset (resolved), billing question (resolved)."
    - "Attachments may contain project screenshots — handle with appropriate data security."
    - "Consider reaching out to customer via phone for faster resolution given urgency."
    - "If files cannot be recovered, prepare apology and goodwill options (escalation needed)."

disclaimer: |
  This classification is a suggestion only. All routing, response, and
  resolution decisions must be reviewed and approved by a human
  supervisor. This agent does not make binding decisions.
```
