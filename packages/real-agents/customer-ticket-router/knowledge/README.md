# Knowledge Base: Customer Ticket Router

## Reference: Classification Patterns

### Priority Classification Heuristics

#### CRITICAL Indicators
- Service/feature is completely down or blocked
- Data loss or data access issue
- Security breach or unauthorized access
- Customer has a hard deadline within hours
- Error codes suggesting system-level failure
- Repeated failures across multiple attempts

#### HIGH Indicators
- Major feature not working correctly
- Billing errors or unauthorized charges
- Order/delivery issues past due date
- Repeated issue (same problem 3+ times)
- Customer mentions escalation or legal action
- Account access issues (not password reset — actual blocking)

#### MEDIUM Indicators
- Standard how-to or configuration question
- Minor bug with workaround available
- Billing question about statement (not error)
- Account management (profile, notification settings)
- Feature request with reasonable detail

#### LOW Indicators
- General product feedback or suggestion
- Documentation request
- Inquiry about future roadmap
- Compliment or positive feedback
- Non-urgent question easily answered by FAQ

### Department Assignment Guide

| Ticket Content Signal | Primary Department |
|-----------------------|-------------------|
| "Can't log in", "error code X", "bug", "not working" | TECHNICAL_SUPPORT |
| "Refund", "charge", "invoice", "payment", "billing" | BILLING |
| "Pricing", "plan", "upgrade", "trial", "compare" | SALES |
| "How do I...", "best practice", "onboarding" | CUSTOMER_SUCCESS |
| "GDPR", "privacy", "delete my data", "terms" | LEGAL |
| "Delivery", "shipping", "order status", "tracking" | OPERATIONS |
| "I've contacted 3 times", "supervisor", "complaint" | ESCALATIONS |

### Compliance Flags Reference

| Flag Type | Trigger | Action Required |
|-----------|---------|-----------------|
| LEGAL | Data deletion, privacy rights, terms of service dispute, regulatory mention | Route to legal team, no promises |
| FINANCIAL | Refund request, charge dispute, compensation demand | Route to billing/supervisor, no promises |
| SAFETY | Physical product safety, health concerns,安全隐患 | Immediate escalation, no dismissals |
| PRIVACY | PII access request, account sharing concern, data export | Verify identity before action |
| POLICY_EXCEPTION | Customer requests exception to published policy | Escalate to supervisor |

### Response Template Matching

| Template | When to Use | Key Behavior |
|----------|-------------|--------------|
| ACKNOWLEDGMENT | CRITICAL or HIGH tickets requiring investigation | Confirm receipt, set expectations, no resolution promises |
| TECHNICAL_TROUBLESHOOT | Bug/technical issue with known fix | Step-by-step troubleshooting, escalate if persists |
| BILLING_INQUIRY | Billing or payment related | Explain charge, offer correction options, no refund decisions |
| SALES_LEAD | Pre-purchase or product inquiry | Provide information, schedule call, offer trial |
| ACCOUNT_SUPPORT | Account management | Process request or provide self-service instructions |
| FEATURE_REQUEST | Customer suggestion | Thank, explain evaluation process, no commitment |
| GENERAL_INFO | Documentation or general inquiry | Provide information or link to docs |
| POLICY_REFERENCE | Legal, privacy, terms of service | Reference policy, no interpretation, route to legal if needed |
| ESCALATION_PATH | Critical, repeated, or VIP issues | Acknowledge frustration, outline escalation process |

## Disclaimer

> **This knowledge base is for reference only. Ticket classification should be verified against your specific business rules, team structure, and company policies.**
