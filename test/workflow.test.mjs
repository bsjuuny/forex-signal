import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const body = fs.readFileSync(new URL('../.github/workflows/data_update.yml', import.meta.url), 'utf8').replace(/\r\n/g, '\n');

test('FX-01: self-hosted job 은 꺼져 있고 자동 트리거가 없다(러너 서비스 제거는 별도 확인)', () => {
    assert.doesNotMatch(body, /runs-on:\s*self-hosted/);
    assert.match(body, /^    if: false$/m);
    assert.doesNotMatch(body, /^  (push|schedule|pull_request):/m);
});

test('FX-01 부분 완화: 쓰기 권한은 job 에만 있다', () => {
    assert.doesNotMatch(body, /^\s*pull_request/m);
    assert.match(body, /^permissions: \{\}$/m);
});

test('FX-02: 액션은 커밋 해시로 고정돼 있다', () => {
    const refs = [...body.matchAll(/uses:\s*[^@\s]+@(\S+)/g)].map((m) => m[1]);
    assert.equal(refs.length, 3);
    for (const ref of refs) assert.match(ref, /^[0-9a-f]{40}$/);
});
