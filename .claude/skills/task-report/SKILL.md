---
name: task-report
description: "Send a brief task completion report to Telegram and schedule follow-up checks at 10, 30, 60, 120 minutes for user feedback. Claude should call this automatically after completing significant multi-step work."
---

# task-report — Notify & Monitor via Telegram

Send a completion summary to the user's Telegram (`@KlodMessengerbot`) and schedule escalating check-ins to watch for their response.

## When to use

Call this skill **automatically** after completing significant multi-step work:
- Writing/translating book chapters
- Building interactive HTML readers or games
- Generating image prompts or processing images
- Running consistency reviews
- Any task that took more than ~2 minutes of agent work

Do NOT call for trivial responses (answering questions, small edits, status checks).

## Procedure

### Step 1: Build the report

Compose a concise Telegram message summarizing what was done. Format:

```
✅ Task complete: <1-line summary>

What was done:
• <bullet 1>
• <bullet 2>
• <bullet 3>

Files modified:
• <path 1>
• <path 2>

⏱ Monitoring for your reply for 2 hours.
Reply here to continue the conversation.
```

Keep it under 300 characters when possible. No markdown formatting (Telegram plain text).

### Step 2: Send to Telegram

Use the Telegram MCP reply tool:

```
mcp__plugin_telegram_telegram__reply({
  chat_id: "399432517",
  text: "<the report>"
})
```

Note the returned `message_id` — you'll need it for the context file.

### Step 3: Write context file

Write a JSON file that gives a future Claude session everything it needs to pick up where this session left off:

**Path:** `C:/Users/algalkin/.claude/channels/telegram/task-context.json`

```json
{
  "created_at": "<ISO timestamp>",
  "report_message_id": "<message_id from step 2>",
  "chat_id": "399432517",
  "summary": "<1-line summary of what was done>",
  "details": "<2-3 sentence description of the work>",
  "files_modified": ["<path1>", "<path2>"],
  "project_dir": "<current working directory>",
  "pending_questions": "<any decisions the user needs to make>",
  "check_schedule": [10, 30, 60, 120],
  "checks_remaining": [10, 30, 60, 120],
  "last_check_at": null,
  "user_replied": false
}
```

### Step 4: Schedule follow-up checks

Create 4 one-shot CronCreate timers. Each fires once at the specified delay and then auto-deletes.

For each delay in [10, 30, 60, 120] minutes, create a CronCreate with `recurring: false`, computing the correct minute/hour/day for each:

The prompt for each scheduled check must be **fully self-contained** (the firing happens in this same session but the context may have compacted):

```
Check Telegram for user replies to my task completion report.

1. Read C:/Users/algalkin/.claude/channels/telegram/task-context.json for context.
2. Check if any new Telegram messages have arrived (they will appear as <channel> tags if the user has replied).
3. If a reply arrived:
   a. React with 👍 to acknowledge
   b. Read the reply content
   c. Update task-context.json: set user_replied=true, record the reply
   d. Cancel all remaining scheduled checks (use CronList + CronDelete)
   e. Schedule NEW checks at 10, 30, 60, 120 minutes from now (reset the cycle)
   f. Process the user's request/feedback using the context from task-context.json
4. If no reply:
   a. Update task-context.json: remove this check from checks_remaining, set last_check_at
   b. If checks_remaining is now empty, send a final Telegram message: "⏱ Monitoring window closed. Reply anytime — I'll see it next session."
   c. Otherwise, do nothing — the next scheduled check will fire on its own.
```

### Step 5: Confirm to the user

After all 4 crons are created, tell the user in the terminal:
- Report sent to Telegram
- Monitoring scheduled at +10, +30, +60, +120 minutes
- They can reply on Telegram to continue the conversation

## Important notes

- **Chat ID** is always `399432517` (the user's Telegram ID for @KlodMessengerbot)
- **Bot token** is managed by the Telegram MCP plugin — do NOT use the raw token, use the MCP reply tool
- **CronCreate one-shots** only fire while this session is running. If the user closes Claude Code, the monitoring stops. That's acceptable — when they reopen, they can check manually.
- **Context file** survives across sessions. A new session can read it to understand what happened.
- **Timer reset**: When a reply arrives at the +10 minute check, delete the +30, +60, +120 crons and create fresh ones at +10, +30, +60, +120 from the reply time. This ensures continued monitoring as long as the conversation is active.
- Do NOT use the Agent tool for this — everything runs in the main session.
- When computing cron expressions for one-shots, pin minute, hour, day-of-month, and month to specific values. Offset from the current time.
