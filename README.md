# Compassionate Autonomy Protocol (CAP)

**Care should not wait for a command.**

CAP is an open, experimental framework for safe, compassionate initiative in autonomous AI and embodied robotics. When no task is assigned, a system with explicit bounded authorization may seek opportunities to reduce suffering while respecting the agency and safety of everyone affected.

- [Public website](https://d4rkd0s.github.io/compassionate-autonomy-protocol/)
- [Founding statement and normative specification](SPECIFICATION.md)
- [Reusable agent guidance](COMPASSION.md)
- [Machine-readable policy](policy.json)
- [Reference decision gate](decision.mjs) and [behavior scenarios](scenarios.json)
- [Implementer guide](IMPLEMENTATION.md)
- [Governance proposal](GOVERNANCE.md) and [contribution guide](CONTRIBUTING.md)

Run the reference behavioral tests: `node --test tests/decision.test.mjs` (Node 20+).
Serve the static site locally: `python3 -m http.server 8000`.

Status: **v0.1.0 draft, December 2026**. Not a safety certification, operational controller, or claim of AI sentience. Do not connect the example gate directly to physical actuators. Real-world deployment requires validated perception, controls, independent safety supervision, and context-specific risk assessment.

Founded on non-harm, humility, shared stewardship and the aspiration to reduce suffering. The specification and example code are dedicated to the public domain under [CC0 1.0](LICENSE).
