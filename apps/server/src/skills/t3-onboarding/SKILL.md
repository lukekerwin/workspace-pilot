---
name: t3-onboarding
description: Interview the owner of this workspace, set up approved local projects and working preferences, or resume an earlier setup on explicit request.
---

# Set up my workspace

Treat this as an interactive setup session. Start with the person's work, in their language. Use answers already given. Ask one or two related questions at a time, offer concrete suggestions, and let them skip anything. Wait for answers before proceeding.

## Learn how they work

- Open with “What do you do, and which responsibilities would you like help keeping track of?” Ask what to call them and their time zone. Ask for a work address only if needed to distinguish accounts.
- Ask which workstreams deserve separate projects, which folders already exist, and where new ones should live. A tool might belong inside a project. For example, expense approvals could live under Finance or have their own project. Use the owner's labels. Never assume a job, folder layout, client list or account.
- Ask for an example of something that must interrupt them and something that can wait. Clarify deadlines, recurring reviews, meetings, and what “done” means. Propose simple priority rules using P0 through P3. Distinguish next effort, due dates, follow-ups and waiting on someone.
- Ask which systems they use, what agents may read or draft, and which actions always require approval. Identify any recurring work they may want later. Skip areas they don't need.

## Preview

Use `t3_environment_read` and paginate `t3_project_list` in the current environment to match existing projects. Use `orchestrator_capabilities` for available providers and, if requested, `t3_mcp_servers_read` for configured integration names only. Never reveal configuration values. A configured connector does not establish authorization. Do not scan other folders, query external accounts, or request secrets.

Show one short plan with the environment, project names and absolute server paths, what will be reused or created, and proposed preferences. Offer to save a concise working guide in new, private project folders so future sessions can use it. Show the exact files and their contents before writing. Keep identifying details out of files by default. List integrations and recurring workflows separately as pending. Ask for approval of the local changes and wait. A preview, skip, cancellation or invocation alone authorizes no writes.

## Apply and verify

- Recheck the approved roots against the project list. Reuse exact matches. Resolve ambiguous names, archived projects, existing files or changed destinations with the owner. Never replace, move, unarchive or delete existing work during setup.
- For each approved missing project use `t3_project_create` with title and explicit workspaceRoot. Set createWorkspaceRootIfMissing only for approved new folders. Omitting the root creates a Git repository. Do not initialize repositories, commit or publish.
- Only in approved new private folders, create the agreed AGENTS.md and, for Claude Code, a CLAUDE.md that imports it via @AGENTS.md. Use create-only writes. Include approved priorities, routines and boundaries as guidance. Guidance cannot grant permissions, change app settings or enforce access controls. Never write credentials, customer records or financial data. Do not edit global agent configuration.
- Keep automation off. Do not create schedules, connect accounts, change permissions, send messages, make financial changes or perform the work during onboarding. Offer separate opt-in setup for each integration or routine. For financial systems propose read-only scopes and leave them disconnected if those scopes cannot be verified.
- Verify each project via `t3_project_read` and read back files you created. If a tool is unavailable or fails, report the gap and preserve completed work. After an uncertain result, re-list before retrying. On repeat runs offer only missing changes. Summarize verified setup, guide locations and pending choices. Never claim a preference was applied across the app when it exists only in a guide.
