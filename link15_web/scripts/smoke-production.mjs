// Read-only: never creates accounts, changes data or prints authentication values.
const target = new URL(process.argv[2] || 'https://saitgak.vercel.app')
if (!['https:', 'http:'].includes(target.protocol) || target.username || target.password) throw new Error('HTTP(S) origin required')
const checks = [
  ['/api/health', data => data.ok === true],
  ['/api/me', data => Object.hasOwn(data, 'user') && data.user === null],
]
for (const [path, validate] of checks) {
  const response = await fetch(new URL(path, target.origin), { redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { Accept: 'application/json' } })
  if (response.status !== 200 || !response.headers.get('content-type')?.includes('application/json')) throw new Error(`${path}: HTTP ${response.status}; API routing or deployment protection needs attention`)
  if (!validate(await response.json())) throw new Error(`${path}: unexpected response`)
  console.log(`PASS ${target.origin}${path}`)
}
const denied = await fetch(new URL('/api/me', target.origin), { method: 'PATCH', redirect: 'manual', signal: AbortSignal.timeout(20000), headers: { Origin: 'https://untrusted.example', 'Sec-Fetch-Site': 'cross-site', 'Content-Type': 'application/json' }, body: '{}' })
if (denied.status !== 403) throw new Error(`Cross-site mutation guard: expected 403, got ${denied.status}`)
console.log('PASS untrusted mutation rejected')
