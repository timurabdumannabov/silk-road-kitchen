import test from 'node:test';
import assert from 'node:assert/strict';
import { findFreeTable, sampleBookings, suggestAlternativeTime, Table } from '../src/domain/booking.ts';
test('Friday 19:00 for four has a suitable table',()=>{
  const now=new Date(2030,0,1,12);
  const bookings=sampleBookings(now);
  assert.ok(findFreeTable({date:bookings[0].date,time:'19:00',guests:4},bookings)?.seats>=4);
});
test('full slot suggests a later available time',()=>{
  const now=new Date(2030,0,1,12);
  const bookings=sampleBookings(now);
  const slot={date:bookings[0].date,time:'21:00',guests:4};
  assert.equal(findFreeTable(slot,bookings),undefined);
  assert.ok(suggestAlternativeTime(slot,bookings,now));
});
test('overlapping reservations are blocked and adjacent ones are allowed',()=>{
  const bookings=sampleBookings(new Date(2030,0,1,12));
  const table=new Table(1,2);
  assert.equal(table.isFree(bookings[0].date,'20:00',bookings),false);
  assert.equal(table.isFree(bookings[0].date,'19:30',bookings),true);
  bookings[0].status='cancelled';
  assert.equal(table.isFree(bookings[0].date,'21:00',bookings),true);
})

