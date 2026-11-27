import test from 'node:test'
import assert from 'node:assert/strict'
import {calendarDate,dateFromDraft,parseRequestTime,requestDateLabel,requestTimeText,validSpot,customSpotLabel} from '../src/lib/scheduling.ts'
test('calendar preserves explicit years, Korean dates and Korean time zone',()=>{assert.equal(calendarDate(Date.parse('2026-12-31T16:00:00Z')),'2027-01-01');assert.equal(dateFromDraft('2027-01-02','1월 2일 (토)'),'2027-01-02');assert.equal(requestDateLabel('2026-12-01'),'12월 1일 (화)');assert.equal(requestDateLabel('2028-02-29'),'2월 29일 (화)')})
test('midnight, noon, and custom venue placeholder are distinct valid inputs',()=>{assert.deepEqual(parseRequestTime('오전 12:15'),{hour:0,minute:15});assert.deepEqual(parseRequestTime('오후 12:30'),{hour:12,minute:30});assert.equal(requestTimeText(16,45),'오후 4:45');assert.equal(requestTimeText(0,0),'오전 12:00');assert.equal(validSpot(customSpotLabel),false);assert.equal(validSpot('학술정보원 2층 라운지'),true)})
