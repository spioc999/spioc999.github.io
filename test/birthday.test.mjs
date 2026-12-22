import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const { birthdayInfo } = createRequire(import.meta.url)('../web/birthday.js');
const on = (year, month, day) => birthdayInfo('1999-10-20', new Date(year, month - 1, day));

test('the age changes on the birthday, not before', () => {
  assert.deepEqual(on(2026, 10, 19), { age: 26, isBirthday: false });
  assert.deepEqual(on(2026, 10, 20), { age: 27, isBirthday: true });
  assert.deepEqual(on(2026, 10, 21), { age: 27, isBirthday: false });
});

test('the age does not change with the calendar year', () => {
  assert.deepEqual(on(2026, 12, 31), { age: 27, isBirthday: false });
  assert.deepEqual(on(2027, 1, 1), { age: 27, isBirthday: false });
});
