# Compliance Boundary — AgentHR

## Legal Disclaimer

AgentHR V0.1 is a **directory-only MVP**. All data is mock seed data for technical evaluation purposes only. AgentHR does not execute, deploy, or operate any AI agent.

## Industry-Specific Boundaries

### Finance / Insurance
- AgentHR agents in this category provide **information organization and data analysis only**
- **Do not** constitute investment advice, financial planning, or trading recommendations
- Any agent involving real financial transactions requires full regulatory compliance review and registration before deployment
- Mock agents tagged R4 in this category are explicitly marked as "Disabled" in V0.1

### Healthcare / Pharma
- AgentHR agents in this category provide **information retrieval and document formatting only**
- **Do not** provide medical diagnosis, treatment recommendations, or prescriptions
- Any healthcare-related agent deployment must comply with HIPAA, GDPR, and local health data regulations
- Mock agents tagged R4 in this category are explicitly marked as "Disabled" in V0.1

### Legal / Compliance
- AgentHR agents in this category provide **document drafting assistance and regulation lookup only**
- **Do not** provide legal opinions, legal conclusions, or substitute for licensed attorney review
- Final legal judgments must be made by qualified legal professionals
- Mock agents tagged R3/R4 in this category are explicitly marked as "Coming Soon" or "Disabled" in V0.1

## Risk Level Boundaries

| Level | V0.1 Status | Condition for Production Use |
|-------|-------------|------------------------------|
| R0 Prompt Only | Available (mock) | Content review |
| R1 Read-only | Available (mock) | Permission audit |
| R2 Workspace Write | Available (mock) | Sandbox + resource limits |
| R3 External Action | **Coming Soon** | Authentication + audit log + human approval |
| R4 Regulated/High Risk | **Disabled** | Full compliance review + regulatory filing + professional supervision |

## Agent Package Safety (Future)

When AgentHR supports user-uploaded Agent Packages:

- All packages must be validated against the Agent Package Spec
- Unknown scripts or binaries must not be executed
- Risk level assessment must be automated with manual review for R3/R4
- API keys must never be stored in Agent Package metadata
- Source of uploaded packages must be verifiable

## Never-Built Guarantees

AgentHR will never build or enable:
- Fully autonomous financial trading agents
- Medical diagnosis or prescription agents
- Legal conclusion or judgment agents
- Agents that bypass human oversight for R3/R4 operations
