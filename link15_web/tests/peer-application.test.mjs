import test from 'node:test'
import assert from 'node:assert/strict'
import {peerApplicationError} from '../src/lib/peerApplication.ts'
const valid={categories:['presentation'],motivation:'발표 도입부와 핵심 메시지 전달을 청중의 입장에서 함께 살펴보겠습니다.',experience:'발표 대회와 학과 튜터링 활동에서 실제 피드백을 진행한 경험이 있습니다.',evidence:[],links:['https://example.com/portfolio']}
test('missing application requirements explain why submission cannot proceed',()=>{assert.match(peerApplicationError({...valid,categories:[]}),/분야/);assert.match(peerApplicationError({...valid,motivation:'짧음'}),/20자/);assert.match(peerApplicationError({...valid,evidence:[],links:[]}),/증빙/);assert.match(peerApplicationError({...valid,links:['javascript:alert(1)']}),/https/)} )
test('applicants can submit selected areas without saving their public profile first',()=>{assert.equal(peerApplicationError(valid),null);assert.equal(peerApplicationError({...valid,evidence:['owned-file-id'],links:[]}),null)})
