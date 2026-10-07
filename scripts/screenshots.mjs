// 메이커톤 제출용 앱 스크린샷 캡처 스크립트
// 실행: node scripts/screenshots.mjs  (dev server 필요: npm run dev)
import { mkdirSync } from 'node:fs'
import puppeteer from 'puppeteer-core'

const CHROME =
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = process.env.BASE_URL ?? 'http://localhost:5173'
const OUT = new URL('../docs/screenshots/submission/', import.meta.url).pathname
mkdirSync(OUT, { recursive: true })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
})

const page = await browser.newPage()
await page.setViewport({ width: 408, height: 932, deviceScaleFactor: 2 })

async function shot(name, path, { wait = 900, before } = {}) {
  await page.goto(`${BASE}${path}`, { waitUntil: 'networkidle0' })
  if (before) await before(page)
  await sleep(wait)
  await page.screenshot({ path: `${OUT}${name}.png` })
  console.log('saved', name)
}

// 0) 스토어 시드 + 온보딩 완료 상태로 초기화
await page.goto(`${BASE}/onboarding`, { waitUntil: 'networkidle0' })
await sleep(1200)
await page.evaluate(() => {
  const raw = localStorage.getItem('link15-store')
  if (!raw) return
  const s = JSON.parse(raw)
  s.state.onboarded = true
  localStorage.setItem('link15-store', JSON.stringify(s))
})

await shot('01-onboarding', '/onboarding')
await shot('02-home', '/home')

// 3) 요청 작성: 텍스트 입력 → AI 정리 실행
await shot('03-request', '/request', {
  before: async (p) => {
    await p.type('textarea', '내일 발표인데 발표 연습을 한번 봐줄 사람이 필요해요')
    const btns = await p.$$('button')
    for (const b of btns) {
      const t = await b.evaluate((el) => el.textContent)
      if (t?.includes('15분 활동으로 정리')) {
        await b.click()
        break
      }
    }
    await sleep(1600)
  },
})

await shot('04-match', '/match')
await shot('05-person', '/person/p1')
await shot('06-confirmed', '/match/confirmed/s-seed-1', { wait: 700 })

// 7) 체크인: 상대 자동 체크인(3.5s) 대기 → 나 체크인 → 녹음 동의
await shot('07-checkin', '/session/s-seed-1/checkin', {
  wait: 500,
  before: async (p) => {
    await sleep(3800) // 기기 스캔 + 상대 체크인 시뮬레이션
    const clickByText = async (text) => {
      const btns = await p.$$('button')
      for (const b of btns) {
        const t = await b.evaluate((el) => el.textContent)
        if (t?.includes(text)) {
          await b.click()
          return true
        }
      }
      return false
    }
    await clickByText('체크인하기')
    await sleep(300)
    await clickByText('녹음 동의')
    await sleep(400)
  },
})

// 8) 라이브 세션: 녹음 동의 상태가 저장되어 '녹음 중' 화면
await shot('08-live', '/session/s-seed-1/live', { wait: 1500 })

await shot('09-retro', '/session/s-seed-2/review', { wait: 4500 }) // AI 생성 시뮬레이션(3s) 대기
await shot('10-points', '/points')
await shot('11-sessions', '/sessions')
await shot('12-notifications', '/notifications')

await browser.close()
console.log('done')
