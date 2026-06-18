---
name: unattended
description: "Toggle unattended mode. When on, Claude sends task reports and questions to Telegram (@KlodMessengerbot) so the user can respond remotely. Use /unattended on|off|status."
---

# unattended — Remote Monitoring Mode

Toggle unattended mode on/off. When enabled, Claude mirrors important output to Telegram so the user can monitor and respond while away from the terminal.

## When to use

Trigger when the user says:
- `/unattended on` — enable remote monitoring
- `/unattended off` — disable it
- `/unattended` or `/unattended status` — show current state
- "I'm going away", "going AFK", "monitor via Telegram"

## State file

`C:/Users/algalkin/.claude/channels/telegram/unattended.json`

```json
{
  "enabled": true,
  "since": "2026-06-08T12:00:00",
  "chat_id": "399432517"
}
```

## Procedure

### `on`

1. Write the state file with `enabled: true` and current ISO timestamp.
2. Send a confirmation to Telegram via the MCP reply tool:
   ```
   mcp__plugin_telegram_telegram__reply({
     chat_id: "399432517",
     text: "🟢 Unattended mode ON\nI'll send you reports and questions here.\nReply to any message to respond."
   })
   ```
3. Confirm in terminal: "Unattended mode enabled. Reports and questions will be forwarded to Telegram."

### `off`

1. Write the state file with `enabled: false`.
2. Send a notification to Telegram:
   ```
   mcp__plugin_telegram_telegram__reply({
     chat_id: "399432517",
     text: "🔴 Unattended mode OFF\nBack at the terminal."
   })
   ```
3. Confirm in terminal: "Unattended mode disabled."

### `status` (or no args)

1. Read the state file. If missing or `enabled: false`, report "Unattended mode is OFF."
2. If `enabled: true`, report "Unattended mode is ON since <timestamp>."

## Important notes

- The state file persists across sessions. A new session should check it and continue forwarding if enabled.
- The chat_id `399432517` is the user's Telegram ID for @KlodMessengerbot (the status/messenger bot, NOT the artifacts bot @Klod26Bot).
- Do NOT use the `telegram-send` skill for this — that's for artifacts via a different bot. Use the Telegram MCP reply tool directly.
- This skill only toggles the state. The actual forwarding behavior is defined in CLAUDE.md under "Unattended Mode."
