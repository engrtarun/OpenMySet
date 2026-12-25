# Security

## Threat Model

### Overview

OpenMySet is a reusable issue-first GitHub workflow kit. It ships repository
governance files (issue forms, PR template, label catalog, branch ruleset
setup) and a PR gate that validates linked issues, milestones, and labels.
Nothing in the kit runs as a hosted service.

### Local and CI Scripts

- `apply-workflow.mjs` copies kit files into a target repository and merges
  marked sections of `AGENTS.md` and `.github/copilot-instructions.md`.
- `sync-labels.mjs` and `setup-ruleset.mjs` change repository configuration
  only when you run them with your own `gh` authentication.
- The `Issue & label gate` workflow runs
  `.github/scripts/validate-pr-governance.mjs` from the trusted base branch with
  read-only `contents`, `issues`, and `pull-requests` permissions. It reads PR,
  issue, label, and milestone metadata; it does not write to the repository.

### Out of Scope

| Category                       | Rationale                                                                 |
| ------------------------------ | ------------------------------------------------------------------------- |
| Adopting project code          | The kit governs workflow metadata; it does not audit project application code |
| Forked or edited workflow files | Downstream copies are controlled by their own maintainers                 |
| Compromised tokens or runners  | Local `gh` sessions, `GITHUB_TOKEN`, and GitHub-hosted runners are outside our trust boundary |
| Social engineering             | Reports that rely on manipulating maintainers are not vulnerabilities     |

---

# Reporting Security Issues

We appreciate your efforts to responsibly disclose your findings, and will make every effort to acknowledge your contributions.

To report a security issue, please use the GitHub Security Advisory ["Report a Vulnerability"](https://github.com/engrtarun/OpenMySet/security/advisories/new) tab.

The maintainer will send a response indicating the next steps in handling your report. After the initial reply to your report, you will be kept informed of the progress towards a fix and full announcement, and may be asked for additional information or guidance.

## Escalation

If you do not receive an acknowledgement of your report within 6 business days, you may send an email to engr.tarundilwal@gmail.com
