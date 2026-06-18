---
name: image-search
description: "Search and download images from multiple sources (Pexels, Unsplash, Pixabay, CivitAI, Danbooru, Gelbooru) for use in games, books, and trainers. Supports tag-based and text-based search."
---

# image-search — Multi-Source Image Search & Download

Search for images across stock photo APIs and AI art communities, preview results, and download selected images to a project folder.

## When to use

Trigger when the user asks to:
- find/search for images
- download reference images or game assets
- "image search", "find me pictures of", "search for illustrations"
- look for scene illustrations, character references, or backgrounds

## Available Sources

### Stock Photos (text query)
- **Pexels** — `PEXELS_API_KEY` in `.mcp.json` env
- **Unsplash** — `UNSPLASH_ACCESS_KEY` in `.mcp.json` env
- **Pixabay** — `PIXABAY_API_KEY` in `.mcp.json` env (family-friendly only)

### AI Art Communities (tag-based)
- **CivitAI** — No key needed for SFW. Key needed for NSFW content (set `CIVITAI_API_KEY` env var or pass as `?token=`). Get key at https://civitai.com/user/account
- **Danbooru** — No key needed (2 tag limit anonymous, 6 with free account)
- **Gelbooru** — No key needed

## API Keys

Read keys from `Q:\ai\works\langbooks\.mcp.json` env block (stock-images server):
```python
PEXELS_KEY = "7iqNZ8NNLiq6BQZcvobkqUHCHguufuiVpJkGCTogMM0Z8C3rZ2vKH1ih"
UNSPLASH_KEY = "te71WPhMSGUOqEoOxwjz0YkHz7xNRVov77waISvIEss"
PIXABAY_KEY = "56216280-0c4d2c8300c5eabbd2bb5920f"
```

## Search Commands

Use `curl` via Bash for all searches. Parse JSON results with Python.

### Pexels
```bash
curl -s -H "Authorization: <PEXELS_KEY>" \
  "https://api.pexels.com/v1/search?query=<QUERY>&per_page=<N>&orientation=<portrait|landscape|square>"
```
Response: `photos[].{id, url, src.{original, large, medium, small, tiny}, photographer, alt}`

### Unsplash
```bash
curl -s -H "Authorization: Client-ID <UNSPLASH_KEY>" \
  "https://api.unsplash.com/search/photos?query=<QUERY>&per_page=<N>&orientation=<portrait|landscape|squarish>"
```
Response: `results[].{id, urls.{raw, full, regular, small, thumb}, user.name, description, alt_description}`

### Pixabay
```bash
curl -s "https://pixabay.com/api/?key=<PIXABAY_KEY>&q=<QUERY>&per_page=<N>&orientation=<horizontal|vertical>&image_type=photo"
```
Response: `hits[].{id, pageURL, largeImageURL, webformatURL, previewURL, user, tags, imageWidth, imageHeight}`

### CivitAI

**Text search** (uses Meilisearch — this is the primary method):
```bash
curl -s "https://search.civitai.com/indexes/images_v6/search" -X POST \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer 8c46eb2508e21db1e9828a97968d91ab1ca1caa5f70a00e88a2ba1e286603b61" \
  -d '{"q":"<SEARCH QUERY>","limit":<N>,"filter":"nsfwLevel <= 28"}'
```
Response: `hits[].{id, prompt, tagNames, url, nsfwLevel, width, height, postId}`

nsfw levels: 1=SFW, 2=suggestive, 4=mild, 8=moderate, 16=explicit, 32=extreme. Filter `nsfwLevel <= 28` includes everything up to explicit.

**Browse by model** (v1 API — for finding images from a specific LoRA/checkpoint):
```bash
curl -s "https://civitai.com/api/v1/images?modelId=<ID>&limit=<N>&nsfw=true&browsingLevel=28&token=00964863af2984b4cf5b10a283f7e518"
```
Response: `items[].{id, url, width, height, nsfw, nsfwLevel, meta.{prompt, negativePrompt, sampler, cfgScale, seed}, username, baseModel}`

**Search models/LoRAs by name**:
```bash
curl -s "https://civitai.com/api/v1/models?query=<NAME>&types=LORA&limit=5&sort=Most+Downloaded&nsfw=true&token=00964863af2984b4cf5b10a283f7e518"
```

Image URL: prepend `https://image.civitai.com/xG1nkqKTMzGDvpLrqFT7WA/` to the `url` field.
For thumbnails: append `?width=400` to the URL.

### Danbooru — ⛔ BLOCKED (kept for future, do not use)
```bash
curl -s "https://danbooru.donmai.us/posts.json?tags=<TAG1>+<TAG2>&limit=<N>"
```
Tag syntax: `tag1+tag2` (AND), `-tag` (NOT), `rating:general` (SFW), `rating:explicit` (NSFW), `order:score`, `score:>100`

Response: `[].{id, file_url, large_file_url, preview_file_url, tag_string, rating, score, source, image_width, image_height}`

### Gelbooru — ⛔ BLOCKED (kept for future, do not use)
```bash
curl -s "https://gelbooru.com/index.php?page=dapi&s=post&q=index&json=1&tags=<TAG1>+<TAG2>&limit=<N>&pid=0"
```
Same tag syntax as Danbooru. Response: `post[].{id, file_url, sample_url, preview_url, tags, rating, score, width, height}`

## Procedure

### 1. Understand the request

Parse what the user wants:
- **Subject** — "dark office", "ball gag", "woman in office clothes"
- **Style** — realistic photo, AI art, anime illustration
- **Orientation** — portrait (game scenes), landscape (backgrounds)
- **Count** — how many results to show (default: 5-10)

### 2. Choose sources

| Need | Best source(s) |
|------|---------------|
| Realistic photos | Pexels, Unsplash |
| AI-generated art (any style) | CivitAI |
| Anime/illustration | CivitAI (anime models), Danbooru/Gelbooru (BLOCKED) |
| Specific SDXL model output | CivitAI with modelId filter |
| Family-friendly only | Pixabay, Safebooru |

### 3. Search & present results

Run the search, then present results in a clear table:

```
Found 8 results on Pexels:

#  Preview URL                              Size        Photographer
1  pexels.com/photo/8587257                  4000x6000   Artist Name
2  pexels.com/photo/8587267                  6000x4000   Artist Name
...

Which ones should I download? (numbers, or "all")
```

For CivitAI results, also show: base model, prompt (first 80 chars), and reaction count.

### 4. Download selected images

```bash
curl -s -L -o "<output_path>" "<image_url>"
```

Save to the project's image directory. Convert to WebP if needed:
```python
from PIL import Image
img = Image.open("input.jpg")
img.save("output.webp", "WEBP", quality=85)
```

### 5. Report

List downloaded files, sizes, and sources. Remind the user about attribution requirements:
- **Pixabay**: No attribution needed
- **Pexels**: Credit photographer
- **Unsplash**: Attribution appreciated
- **CivitAI/Danbooru/Gelbooru**: Check individual image source/license

## Important notes

- **Don't download more than 20 images at once** without asking. Respect rate limits.
- **Danbooru limits anonymous users to 2 tags per query.** For complex searches, chain multiple queries or suggest the user create a free account.
- **CivitAI tag search is two-step**: search tag name → get tag ID → search images by tag ID.
- **CivitAI geo-filtering**: Some regions silently filter NSFW. Using an API key + `nsfw=true` + `browsingLevel=28` helps.
- **Always show the user results before downloading** — let them pick which images they want.
- **For game assets**, prefer portrait orientation (832x1216 matches the Untangle game format).
