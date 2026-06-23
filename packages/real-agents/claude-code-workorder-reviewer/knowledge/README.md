# Knowledge Base: Claude Code Workorder Reviewer

## Reference: Common Work Order Patterns

### Pattern 1: The Drive-By Request
```
Can you fix this bug? It's in the dashboard somewhere.
```
**Risk:** No scope, no file paths, no verification. Always FAIL.
**Mitigation:** Require at minimum: bug description, file path, expected behavior, verification step.

### Pattern 2: The "Quick" Change
```
Just update this config file real quick.
```
**Risk:** "Quick" often means skipping red lines and verification. Config files often have production impact.
**Mitigation:** Require explicit red lines (what NOT to change), backup/rollback step, and verification.

### Pattern 3: The All-Inclusive Task
```
Refactor the entire auth module and update the dashboard and fix the API and add tests.
```
**Risk:** Scope too large. High chance of errors, missed requirements, or partial implementation.
**Mitigation:** Split into separate work orders. Each work order should do ONE thing.

### Pattern 4: The Missing-Authorization Task
```
Fix the bug and commit and push.
```
**Risk:** No Boss authorization gate. Agent commits and pushes without review.
**Mitigation:** Always flag missing authorization. Require Boss sign-off before commit/push.

## Red Line Categories

### File System Red Lines
| Expression | Meaning |
|-----------|---------|
| "Do NOT modify files outside src/" | Boundary protection |
| "Do NOT delete any files" | Deletion guard |
| "Do NOT create new directories" | Structure protection |
| "Do NOT modify .env files" | Credential protection |
| "Do NOT touch configuration files" | Config protection |

### Operational Red Lines
| Expression | Meaning |
|-----------|---------|
| "Do NOT run database migrations" | Schema protection |
| "Do NOT deploy to production" | Deployment guard |
| "Do NOT start/stop services" | Service guard |
| "Do NOT make network calls" | Network guard |
| "Do NOT execute shell commands" | Execution guard |

### Content Red Lines
| Expression | Meaning |
|-----------|---------|
| "Do NOT print or expose credentials" | Secret protection |
| "Do NOT send real emails/notifications" | External send guard |
| "Do NOT modify real user data" | Data protection |
| "Do NOT call external APIs" | Integration guard |

## Boss Authorization Flow

```
Work Order Received
    |
    v
[OPTIONAL] Agent reviews with Workorder Reviewer
    |
    v
Boss reviews work order -> APPROVED or REVISED
    |
    v (if APPROVED)
Agent executes changes
    |
    v
Agent presents diff for review
    |
    v
Boss reviews changes -> APPROVED or REJECTED
    |
    v (if APPROVED)
Agent commits
    |
    v
Boss reviews commit -> APPROVED
    |
    v
Agent pushes (if authorized)
```

## Common Pitfalls

1. **Assuming implicit permissions.** Claude Code does NOT have implicit permissions. Everything must be stated.
2. **Skipping verification.** "Looks good" is not a verification step. Always specify commands.
3. **One work order, many tasks.** Split into multiple work orders. Each should have a single objective.
4. **No rollback plan.** Any change that could break something should have a documented rollback.
5. **Production changes without staging.** Always require staging first for production-impacting changes.
6. **PDF/image attachments.** Claude Code cannot read binary attachments. Always provide text.
7. **Vague file references.** "Find the config file" risks modifying wrong files. Always specify exact paths.

## Reference: Commit Message Conventions

| Type | Use Case | Example |
|------|----------|---------|
| feat | New feature | `feat(auth): add OAuth2 login` |
| fix | Bug fix | `fix(api): handle null user profile` |
| chore | Maintenance | `chore(deps): update lodash to 4.17.21` |
| refactor | Code restructuring | `refactor(dashboard): extract chart component` |
| docs | Documentation | `docs(readme): update installation steps` |
| perf | Performance | `perf(render): memoize expensive computations` |
| test | Testing | `test(login): add edge cases for empty input` |
