# telegram-send — Send Files to Telegram

Send book artifacts (EPUBs, HTML readers, images) to a private Telegram chat with tracked message IDs for reply-based feedback.

## When to use

Trigger when the user asks to:
- send files to Telegram
- share artifacts via Telegram
- "telegram send", "send to telegram", "share on telegram"

Also callable from other skills after building artifacts.

## Configuration

- **Bot token**: `8786471300:AAHvivfgImQzSNZkumeZipCMSBGtPeRxG9Y`
- **Chat ID**: `399432517`
- **Bot username**: `@Klod26Bot`
- **Message registry**: `Q:/ai/works/langbooks/.claude/telegram-registry.json`

## Procedure

1. Identify the file(s) to send. Accept:
   - Explicit file paths from the user
   - A book name (look up artifacts: `<book>/*.epub`, `<book>/interactive/*.html`)
   - "all new" — find artifacts modified since last send

2. For each file, gather metadata:
   - **Book title** from `plot/book.yaml` (`title:` field)
   - **File type**: EPUB / Interactive Reader / Image
   - **Chapter count**: count `chapter_*.md` files in the chapters directory
   - **Word count**: sum of whitespace-split tokens across all chapter files
   - **Language**: from `book.yaml` (`languages.source:` field)
   - **Generated date**: file's **last-modified timestamp** (NOT current time) formatted as `YYYY-MM-DD HH:MM`
   - **File size**: in KB or MB

3. Build a caption per file. Include a `#ref:<book>/<type>` tag for tracking:

   For an EPUB:
   ```
   📚 Маскарад — EPUB
   13 chapters · ~78K words · Russian
   Generated: 2026-05-31 10:05
   #ref:maskerade/epub
   ```

   For an interactive reader:
   ```
   📖 Маскарад — Interactive Reader
   13 chapters · standalone HTML · 893 KB
   Generated: 2026-05-31 09:55
   #ref:maskerade/html
   ```

4. Send using Python `requests` (NOT curl — curl on Windows mangles Unicode captions). Always set `PYTHONUTF8=1`.

5. **After each successful send**, record the returned `message_id` in the message registry (`Q:/ai/works/langbooks/.claude/telegram-registry.json`):

   ```json
   {
     "messages": [
       {
         "message_id": 5,
         "ref": "maskerade/epub",
         "book": "maskerade",
         "file_type": "epub",
         "file_path": "Q:/ai/works/langbooks/maskerade/maskerade.epub",
         "caption": "📚 Маскарад — EPUB\n13 chapters · ~78K words · Russian\nGenerated: 2026-05-31 10:05\n#ref:maskerade/epub",
         "sent_at": "2026-05-31T10:06:00"
       }
     ],
     "last_update_id": 381801105
   }
   ```

6. Report success/failure for each file.

7. **Schedule reply monitoring** — After all files are sent successfully, create a scheduled remote agent to monitor for replies for 4 hours at 15-minute intervals. Use the `schedule` skill (or `RemoteTrigger` tool directly) with:

   - **Cron**: `*/15 * * * *` (every 15 minutes)
   - **Max duration**: 4 hours (set `--max-turns` or let it auto-expire)
   - **Prompt**: A self-contained prompt that includes ALL context the new session needs to understand and act on replies. The prompt must include:

   ```
   You are monitoring Telegram replies for recently sent book artifacts.
   
   ## What was sent
   <For each file sent, include:>
   - File: <full path>
   - Book: <book name>
   - Ref: <ref tag, e.g. maskerade/epub>
   - Message ID: <telegram message_id>
   - Caption: <the caption that was sent>
   
   ## Book context
   - Book folder: <full path to book folder>
   - Book type: <standard | language-immersion | detective-textbook>
   - Source language: <language>
   - Chapter count: <N>
   - Plot folder: <full path to plot/>
   - Build script: <path to build_epub.py or build-reader.py if applicable>
   
   ## Your task
   1. Poll Telegram for new replies using the telegram-poll skill procedure:
      - Bot token: 8786471300:AAHvivfgImQzSNZkumeZipCMSBGtPeRxG9Y
      - Chat ID: 399432517
      - Registry: Q:/ai/works/langbooks/.claude/telegram-registry.json
      - Use getUpdates with offset = last_update_id + 1 from the registry
   2. Check if any reply is to one of the message IDs listed above
   3. If feedback is found, act on it:
      - Content fix → read the chapter, apply fix, rebuild artifact, re-send, reply with confirmation
      - Regenerate → rebuild and re-send
      - Question → answer via sendMessage
      - General comment → acknowledge via sendMessage
   4. Update last_update_id in the registry after processing
   5. If no new messages, do nothing (the schedule will fire again in 15 min)
   ```

   This ensures each scheduled invocation is a **fresh process** (no memory leak / Bun crash risk) with enough context to act autonomously on any feedback received.

## Implementation

Use a single Python script via Bash to send a file and update the registry atomically:

```python
PYTHONUTF8=1 python3 -c "
import requests, os, json, datetime

TOKEN = '8786471300:AAHvivfgImQzSNZkumeZipCMSBGtPeRxG9Y'
CHAT_ID = '399432517'
API = f'https://api.telegram.org/bot{TOKEN}'
REGISTRY = 'Q:/ai/works/langbooks/.claude/telegram-registry.json'

def load_registry():
    try:
        with open(REGISTRY, 'r', encoding='utf-8') as f:
            return json.load(f)
    except:
        return {'messages': [], 'last_update_id': 0}

def save_registry(reg):
    with open(REGISTRY, 'w', encoding='utf-8') as f:
        json.dump(reg, f, ensure_ascii=False, indent=2)

def send_file(path, caption, ref, book, file_type):
    reg = load_registry()
    with open(path, 'rb') as f:
        r = requests.post(f'{API}/sendDocument',
            data={'chat_id': CHAT_ID, 'caption': caption},
            files={'document': f})
    resp = r.json()
    if resp.get('ok'):
        msg_id = resp['result']['message_id']
        reg['messages'].append({
            'message_id': msg_id,
            'ref': ref,
            'book': book,
            'file_type': file_type,
            'file_path': path,
            'caption': caption,
            'sent_at': datetime.datetime.now().isoformat()
        })
        save_registry(reg)
        print(f'OK: {os.path.basename(path)} (msg_id={msg_id})')
    else:
        print(f'FAIL: {os.path.basename(path)} - {resp}')

send_file('<path>', '<caption>', '<ref>', '<book>', '<type>')
"
```

## File Size Limits

Telegram Bot API allows files up to **50 MB**. If a file exceeds this, warn the user and skip it.

## Important Notes

- **Always use Python `requests`** — curl on Windows cannot handle Unicode in `-F` caption fields
- Always set `PYTHONUTF8=1` environment variable before the python call
- The caption must use the file's **actual last-modified time**, NOT the current time
- **Always include the `#ref:` tag** in captions — this is how `telegram-poll` matches replies to artifacts
- **Always update the registry** after sending — this is how `telegram-poll` resolves `reply_to_message` references
- For batch sends, send files sequentially (not parallel) to avoid Telegram rate limits
- Do NOT use the Agent tool — this is a simple send operation
- **Always schedule monitoring** after sending — never use `/loop` for Telegram polling (long-running loops crash Bun). Use `/schedule` with a self-contained prompt instead.
- The scheduled monitoring prompt must be **fully self-contained** — the new session has zero memory of this session, so include file paths, message IDs, book metadata, and full instructions
