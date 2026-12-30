import test from 'node:test';
import assert from 'node:assert/strict';
import { startApp } from './helper.js';

test('Red 1: giờ kết thúc không sau giờ bắt đầu bị từ chối (400)', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const resEqual = await app.book('2030-01-16', '10:00', '10:00');
  assert.equal(resEqual.status, 400);
  const resReverse = await app.book('2030-01-16', '11:00', '10:00');
  assert.equal(resReverse.status, 400);
  assert.equal((await app.list()).length, 0);
});

test('Red 2: hủy lại lịch đã hủy bị từ chối (409)', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const created = await app.book('2030-01-16', '09:00', '10:00');
  assert.equal(created.status, 201);
  assert.equal((await app.cancel(created.body.id)).status, 200);

  const secondCancel = await app.cancel(created.body.id);
  assert.equal(secondCancel.status, 409);
});

test('Red 3: đặt lại đúng khung giờ sau khi lịch cũ đã hủy được chấp nhận (201)', async (t) => {
  const app = await startApp(t, '2030-01-15T10:00');
  const first = await app.book('2030-01-16', '09:00', '10:00');
  assert.equal(first.status, 201);
  assert.equal((await app.cancel(first.body.id)).status, 200);

  const second = await app.book('2030-01-16', '09:00', '10:00');
  assert.equal(second.status, 201);
  assert.equal((await app.list()).length, 2);
});
