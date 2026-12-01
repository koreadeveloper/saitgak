import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { api } from '../server/api.mjs'
import { createLocalEnv } from '../server/local-bindings.mjs'

test('Vercel root and web deployments route API before SPA fallback', async () => {
  for (const file of ['../vercel.json', 'vercel.json']) {
    const config = JSON.parse(await readFile(file, 'utf8'))
    assert.equal(config.rewrites[0].source, '/api/:path*')
    assert.equal(config.rewrites[0].destination, 'https://link15-campus-test.jake337733.chatgpt.site/api/:path*')
    assert.match(config.rewrites[1].source, /\?!api/)
    assert.match(config.buildCommand, /check/)
  }
})

test('production proxy preserves login/session and still rejects untrusted origins', async () => {
  const env = createLocalEnv({})
  const upstream = 'https://link15-campus-test.jake337733.chatgpt.site'
  const origin = 'https://saitgak.vercel.app'
  async function call(path, data, source = origin, site = 'same-origin', cookie) {
    return api(new Request(upstream + '/api' + path, {
      method: 'POST', headers: { Origin: source, 'Sec-Fetch-Site': site, 'Content-Type': 'application/json', ...(cookie ? { Cookie: cookie } : {}) },
      body: JSON.stringify(data),
    }), env)
  }
  try {
    const user = { username: 'proxytest', password: 'ProxyTestPassword123!', name: '연결 검증', acceptTerms: true }
    assert.equal((await call('/signup', user)).status, 201)
    const login = await call('/login', user)
    assert.equal(login.status, 200)
    const cookieHeader = login.headers.get('set-cookie')
    assert.match(cookieHeader, /^link15_session=/)
    assert.match(cookieHeader, /HttpOnly/)
    assert.match(cookieHeader, /Secure/)
    assert.match(cookieHeader, /SameSite=Lax/)
    assert.doesNotMatch(cookieHeader, /Domain=/i)
    const cookie = cookieHeader.split(';')[0]
    const me = await api(new Request(upstream + '/api/me', { headers: { Cookie: cookie } }), env)
    assert.equal((await me.json()).user.username, user.username)
    for (const source of ['https://evil.example', 'https://saitgak.vercel.app.evil.example', 'https://preview.vercel.app', 'http://saitgak.vercel.app']) {
      assert.equal((await call('/login', user, source)).status, 403)
    }
    assert.equal((await call('/login', user, origin, 'cross-site')).status, 403)
    assert.equal((await call('/logout', {}, origin, 'same-origin', cookie)).status, 200)
    const after = await api(new Request(upstream + '/api/me', { headers: { Cookie: cookie } }), env)
    assert.equal((await after.json()).user, null)
  } finally { env.close() }
})
