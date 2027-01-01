import test from 'node:test'
import assert from 'node:assert/strict'

import { POST } from './route.ts'

test('sentra-assist answers 503 DISABLED and calls nothing, also when a key is configured', async () => {
  const originalFetch = globalThis.fetch
  const originalKey = process.env.GEMINI_API_KEY
  let calls = 0
  globalThis.fetch = async () => { calls++; throw new Error('no outbound call expected') }
  process.env.GEMINI_API_KEY = 'test-only'
  try {
    const response = await POST(new Request('http://localhost/api/sentra-assist', {
      method: 'POST',
      body: JSON.stringify({ messages: [{ role: 'user', text: 'uji' }] }),
    }))
    assert.equal(response.status, 503)
    assert.equal((await response.json()).status, 'DISABLED')
    assert.equal(calls, 0)
  } finally {
    globalThis.fetch = originalFetch
    if (originalKey === undefined) delete process.env.GEMINI_API_KEY
    else process.env.GEMINI_API_KEY = originalKey
  }
})
