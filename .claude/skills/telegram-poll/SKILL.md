# telegram-poll — Check Telegram for Feedback & Act on It

Poll the Telegram bot for new user replies to sent artifacts, parse feedback, and act on it.

## When to use

Trigger when the user asks to:
- check Telegram for replies/feedback
- "poll telegram", "check telegram", "any telegram feedback?"
- Via `/loop` for continuous monitoring: `/loop telegram-poll`

## Configuration

- **Bot token**: `8786471300:AAHvivfgImQzSNZkumeZipCMSBGtPeRxG9Y`
- **Chat ID**: `399432517`
- **Message registry**: `Q:/ai/works/langbooks/.claude/telegram-registry.json`

## Procedure

### Step 1: Fetch new messages

Use `getUpdates` with offset from the registry's `last_update_id + 1`:

```python
PYTHONUTF8=1 python3 -c "
import requests, json

TOKEN = '8786471300:AAHvivfgImQzSNZkumeZipCMSBGtPeRxG9Y'
REGISTRY = 'Q:/ai/works/langbooks/.claude/telegram-registry.json'

try:
    reg = json.load(open(REGISTRY, 'r', encoding='utf-8'))
except:
    reg = {'messages': [], 'last_update_id': 0}

offset = reg.get('last_update_id', 0) + 1
r = requests.get(f'https://api.telegram.org/bot{TOKEN}/getUpdates', params={'offset': offset, 'limit': 20})
data = r.json()
print(json.dumps(data, ensure_ascii=False, indent=2))
"
```

### Step 2: Parse each update

For each message in the response:

1. **Check if it's a reply** to one of our sent messages:
   - Look at `message.reply_to_message.message_id`
   - Match against `messages[].message_id` in the registry

2. **If it's a reply to a known artifact**:
   - Extract the `ref` (e.g., `maskerade/epub`), `book`, and `file_type` from the registry entry
   - The user's message text is the **feedback/instruction**
   - Categorize the feedback:
     - **Content fix**: "chapter 6 feels short", "expand the dance scene", "fix typo in chapter 3"
     - **Regenerate**: "rebuild", "update", "regenerate"
     - **Question**: "how many words?", "which chapters have Natasha?"
     - **General comment**: "looks good", "love it", anything without an actionable request

3. **If it's NOT a reply** (standalone message):
   - Treat as a general instruction/question
   - Check if the message text contains a `#ref:` tag or book name for context

### Step 3: Act on feedback

Based on the categorized feedback:

| Category | Action |
|---|---|
| **Content fix** | Read the relevant chapter(s), apply the fix, rebuild artifacts, re-send via `telegram-send` |
| **Regenerate** | Rebuild the artifact (run build_epub.py or build-reader.py), re-send |
| **Question** | Answer via `sendMessage` to the chat |
| **General comment** | Acknowledge via `sendMessage`, no file changes |

To send a text reply:
```python
requests.post(f'{API}/sendMessage', data={
    'chat_id': CHAT_ID,
    'text': '<response>',
    'reply_to_message_id': <original_message_id>
})
```

### Step 4: Update registry

After processing all updates, set `last_update_id` to the highest `update_id` seen:

```python
reg['last_update_id'] = max(u['update_id'] for u in updates)
save_registry(reg)
```

### Step 5: Report

Print a summary of what was found and done:
```
Telegram poll: 3 new messages
  - Reply to maskerade/epub: "chapter 6 dance scene too short" → expanding chapter 6
  - Reply to maskerade/html: "looks great!" → acknowledged
  - Standalone: "send me controlled-dreaming epub" → sending via telegram-send
```

## Feedback Examples

User replies to `maskerade.epub` with:
> "Chapter 6 dance scene feels rushed, expand Alisa's dialogue and add more of Katya's internal monologue about being led"

Action:
1. Identify: reply to `maskerade/epub`, book=`maskerade`, affects chapter 6
2. Read `Q:/ai/works/langbooks/maskerade/ru/chapters/chapter_06.md`
3. Read `Q:/ai/works/langbooks/maskerade/plot/arcs.md` (chapter 6 arc)
4. Spawn an agent (model: `sonnet` for targeted rewrite) to expand the dance scene
5. Rebuild EPUB: `python build_epub.py`
6. Re-send via `telegram-send` skill
7. Reply to user's message: "✅ Chapter 6 expanded — new EPUB sent"

## Monitoring Mode

**Prefer `/schedule` over `/loop`** — long-running `/loop` sessions accumulate memory and eventually crash Bun on Windows. The `telegram-send` skill automatically creates a 4-hour scheduled monitor after sending artifacts.

If invoked via `/loop telegram-poll` anyway, use dynamic pacing:
- If feedback was found and acted on → wake in **120s** (stay in cache, check for follow-up)
- If no new messages → wake in **1200s** (20 min idle check)
- Report each cycle: "No new messages" or "Processed N messages"

## Important Notes

- **Always update `last_update_id`** after processing — otherwise you'll re-process the same messages
- **Always reply to the user's message** (using `reply_to_message_id`) so they see the response in context
- For content fixes, use the **cheapest appropriate model**: `haiku` for simple edits, `sonnet` for rewrites, `opus` only for creative expansion
- After any file change, always rebuild artifacts AND re-send to Telegram
- Do NOT use the Agent tool for polling itself — only spawn agents for actual content work
