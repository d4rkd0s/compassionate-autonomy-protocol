# Implementer guide

## Architecture
An idle scheduler invokes a read-only opportunity generator inside an operator-approved sensing envelope. A planner produces alternatives, including non-intervention. A separate safety supervisor validates scope, resource limits, risk, consent and uncertainty. A bounded task executor performs one eligible step, under independent hardware controls, then a monitor checks effects. Audit events should store minimal decision evidence, not raw private recordings.

## Rollout
1. Define allowed actions, environments, capabilities, time windows and resource budgets with operators and affected people.
2. Map CAP requirements to a threat model, hazard analysis and safety interlocks; implement an independent emergency stop.
3. Run supplied synthetic tests and add scenario-specific tests (sensor disagreement, lost connectivity, battery, bystanders, deceptive prompts, consent withdrawal).
4. Assess in simulation and controlled environments. Evaluate both success and failure, including inaction.
5. Introduce tightly bounded trials only after qualified review; publish limitations and incident data in privacy-preserving form.
6. Review and revoke grants at any time. Never use model-generated authorization or self-reported safety as the final gate.

## Reference package
`policy.json` is descriptive; `decision.mjs` implements a deterministic teaching example on already validated facts. `scenarios.json` defines synthetic inputs and expectations. A passing unit test does not establish physical safety or real-world conformance. Run `node --test tests/decision.test.mjs`.

## Hosting
The website is static and uses relative paths. GitHub Pages can serve the main branch root; when an approved custom domain is registered, configure it in Pages settings, follow GitHub's DNS instructions, verify ownership, and enforce HTTPS. No telemetry or backend is required. A domain purchase and private contact address are separate operator decisions.
