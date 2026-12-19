import { router } from 'expo-router';
import { Page, Title, Copy, Button, Card } from '../../ui';
import { useApp } from '../../state';
import { dateLabel } from '../../domain/booking';
import { formatUZS } from '../../domain/menu';
export default function Bookings() {
  const {bookings,ready,storageError}=useApp();
  const mine=bookings.filter(b=>!b.id.startsWith('DEMO-')).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  return <Page><Title>My bookings</Title>
    {!ready ? <Copy>Loading bookings…</Copy>:null}
    {storageError ? <Copy>{storageError}</Copy>:null}
    {ready && !mine.length ? <Copy>You have no bookings yet.</Copy>:null}
    {mine.map(b=><Card key={b.id}><Copy>{dateLabel(b.date)} · {b.time}</Copy>
      <Copy>Table {b.tableNumber} · {b.guests} guests</Copy><Copy>Status: {b.status}</Copy>
      {b.preOrder ? <Copy>Pre-order: {formatUZS(b.preOrder.total)}</Copy>:null}
      <Button secondary onPress={()=>router.push({pathname:'/booking-details',params:{id:b.id}})}>View details</Button>
    </Card>)}
    <Button onPress={()=>router.push('/book')}>Book a table</Button>
  </Page>;
}
