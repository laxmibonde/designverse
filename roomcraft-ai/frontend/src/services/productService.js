/**
 * productService.js  (FREE VERSION)
 * All requests go to the local FastAPI backend.
 * Zero paid APIs — no Anthropic, no OpenAI.
 */

const BASE = '/api'

async function post(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `Request failed (${res.status})`)
  }
  return res.json()
}

export const productService = {
  /**
   * Parse Amazon URL → { name, width, depth, height, color, emoji, category }
   * Backend scrapes the page for free; falls back to keyword estimation.
   */
  async parseAmazonUrl(url) {
    return post('/product/parse', { url })
  },

  /**
   * Get 3 rule-based layout suggestions.
   * Free — pure Python logic engine, no AI API.
   */
  async getSuggestions({ roomType, style, room, items }) {
    return post('/product/suggestions', {
      room_type: roomType || 'Living Room',
      style:     style    || 'Modern',
      room_w:    room?.width  || 500,
      room_d:    room?.depth  || 400,
      items:     items || [],
    }).then(r => r.suggestions)
  },

  /**
   * Generate a full algorithmic room layout.
   * Free — pre-defined templates scaled to room dimensions.
   */
  async autoLayout({ roomType, style, room }) {
    return post('/product/auto-layout', {
      room_type: roomType || 'Living Room',
      style:     style    || 'Modern',
      room_w:    room?.width  || 500,
      room_d:    room?.depth  || 400,
    }).then(r => r.layout)
  },
}
