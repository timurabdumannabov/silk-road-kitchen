import test from 'node:test';
import assert from 'node:assert/strict';
import { createBooking, sampleBookings } from '../src/domain/booking.ts';
import { menu } from '../src/domain/menu.ts';
const now=new Date(2030,0,1,12);
const bookings=sampleBookings(now);
const date=bookings[0].date;
const customer={name:'Test Guest',phone:'1234567'};
const items=[{item:menu[0],quantity:1},{item:menu[1],quantity:2}];
test('Friday 19:00, four guests, plov and two salads confirms for 85000 UZS',()=>{
  const b=createBooking({date,time:'19:00',guests:4},customer,items,bookings,now);
  assert.equal(b.status,'confirmed');
  assert.equal(b.preOrder.total,85000);
  assert.equal(b.preOrder.items[1].quantity,2);
  assert.ok(b.kitchenReceipt);
  assert.ok(b.id);
});
test('full slot cannot be confirmed',()=>{
  assert.throws(()=>createBooking({date,time:'21:00',guests:4},customer,items,bookings,now),/no longer available/);
});
test('late pre-orders are rejected but table-only bookings work',()=>{
  const soon=new Date(date+'T18:00:00');
  const slot={date,time:'19:00',guests:4};
  assert.throws(()=>createBooking(slot,customer,items,bookings,soon),/2 hours/);
  assert.equal(createBooking(slot,customer,[],bookings,soon).status,'confirmed');
});
