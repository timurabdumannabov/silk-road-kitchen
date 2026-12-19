import { router, useLocalSearchParams } from 'expo-router';
import { Page, Title, Copy, Button, Card } from '../../ui';
import { useApp } from '../../state';
import { dateLabel } from '../../domain/booking';
import { formatUZS } from '../../domain/menu';
export default function Confirmed() {
  const {id}=useLocalSearchParams<{id:string}>();
  const {bookings}=useApp();
  const b=bookings.find(x=>x.id===id);
  if (!b) return <Page><Copy>Booking not found.</Copy><Button onPress={()=>router.replace('/bookings')}>My bookings</Button></Page>;
  return <Page><Title>Booking confirmed</Title><Card>
    <Copy>Confirmation number · {b.id}</Copy><Copy>{dateLabel(b.date)} · {b.time}</Copy>
    <Copy>Table {b.tableNumber} · {b.guests} guests</Copy><Copy>{b.customer.name}</Copy>
    {b.preOrder ? <><Copy>Pre-order: {formatUZS(b.preOrder.total)}</Copy><Copy>Kitchen receipt: {b.kitchenReceipt}</Copy></>:null}
  </Card>
  <Button onPress={()=>router.replace('/bookings')}>My bookings</Button>
  <Button secondary onPress={()=>router.replace('/')}>Home</Button></Page>;
}
