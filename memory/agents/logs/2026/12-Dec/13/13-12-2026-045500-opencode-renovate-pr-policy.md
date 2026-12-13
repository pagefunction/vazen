| Field | Value |
| --- | --- |
| when | 13-12-2026 04:55 AM UTC / 13-12-2026 10:25 AM IST |
| agent | opencode |
| ask | Make Renovate open PRs only for security and patch, keep minor and major on the dashboard, then harden the config until it was prod ready |
| did | Gated minors behind dashboard approval with a vulnerability force exception, turned on security automerge with its own branch, added strict cooldown checks, config migration and action digest pins, moved lane tags to addLabels, added a 0.x patch manual lane, split actions minor into approval then automerge, sorted rules automatic to manual, and dropped pinDigest from the age-less rule; AGENTS.md and the moderation doc now match |
| outcome | Security and patch open PRs, minors and majors wait on the dashboard, security automerges on its own branch once every check is green, and config plus docs validate |
