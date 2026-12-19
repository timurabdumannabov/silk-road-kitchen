import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Page, Title, Copy, Button, Card } from '../../ui';
import { useApp } from '../../state';
import { dateLabel } from '../../domain/booking';
import { formatUZS } from '../../domain/menu';
export default function BookingDetails() {
  const {id}=useLocalSearchParams<{id:string}>();
  const {bookings,setBookings}=useApp();
  const [confirm,setConfirm]=useState(false);
  const b=bookings.find(x=>x.id===id);
  if (!b) return <Page><Copy>Booking not found.</Copy><Button onPress={()=>router.back()}>Back</Button></Page>;
  return <Page><Title>Booking details</Title><Card>
    <Copy>Confirmation number · {b.id}</Copy><Copy>{dateLabel(b.date)} · {b.time}</Copy>
    <Copy>Table {b.tableNumber} · {b.guests} guests</Copy><Copy>Status: {b.status}</Copy>
    {b.preOrder ? <>{b.preOrder.items.map(i=><Copy key={i.item.id}>{i.quantity} × {i.item.name} · {formatUZS(i.quantity*i.item.price)}</Copy>)}
      <Copy>Total: {formatUZS(b.preOrder.total)}</Copy></>:null}
  </Card>
  {b.status==='confirmed' && !confirm ? <Button secondary onPress={()=>setConfirm(true)}>Cancel booking</Button>:null}
  {confirm && b.status==='confirmed' ? <><Copy>Cancel this booking and release the table?</Copy>
    <Button onPress={()=>{setBookings(all=>all.map(x=>x.id===id?{...x,status:'cancelled'}:x));setConfirm(false);}}>Yes, cancel</Button>
    <Button secondary onPress={()=>setConfirm(false)}>Keep booking</Button></>:null}
  <Button secondary onPress={()=>router.back()}>Back</Button></Page>;
}
