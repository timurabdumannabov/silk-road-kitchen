import type { MenuItem } from './menu';
export type Customer = { name: string; phone: string };
export type BookingStatus = 'requested' | 'confirmed' | 'cancelled';
export type OrderItem = { item: MenuItem; quantity: number };
export type PreOrder = { items: OrderItem[]; total: number; startCookingAt: string };
export type Booking = {
  id: string; customer: Customer; tableNumber: number; date: string; time: string;
  guests: number; status: BookingStatus; preOrder?: PreOrder; kitchenReceipt?: string;
};
export type Slot = { date: string; time: string; guests: number };
export const DURATION_MINUTES = 90;
export function localDate(date: Date) {
  return [date.getFullYear(),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')].join('-');
}
export function slotDate(date: string, time: string) { return new Date(date+'T'+time+':00'); }
export function addDays(date: Date, count: number) { const result = new Date(date); result.setDate(result.getDate()+count); return result; }
export function nextFriday(now = new Date()) {
  let days=(5-now.getDay()+7)%7;
  if (days===0 && now.getHours()>=19) days=7;
  return addDays(now,days);
}
export function dateLabel(date: string) { return slotDate(date,'12:00').toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'}); }
export function timeSlots() {
  return Array.from({length:22},(_,i)=>String(11+Math.floor(i/2)).padStart(2,'0')+':'+(i%2?'30':'00'));
}
export class Table {
  number: number; seats: number;
  constructor(number: number, seats: number) { this.number=number; this.seats=seats; }
  isFree(date: string, time: string, bookings: Booking[]) {
    const start = slotDate(date,time).getTime();
    const end = start+DURATION_MINUTES*60000;
    return !bookings.some(b=>{
      if (b.tableNumber!==this.number || b.status!=='confirmed') return false;
      const other=slotDate(b.date,b.time).getTime();
      return start < other+DURATION_MINUTES*60000 && other < end;
    });
  }
}
export const tables = [new Table(1,2),new Table(2,2),new Table(3,4),new Table(4,4),new Table(5,6),new Table(6,8)];
export function findFreeTable(slot: Slot, bookings: Booking[]) {
  return tables.find(t=>t.seats>=slot.guests && t.isFree(slot.date,slot.time,bookings));
}
export function suggestAlternativeTime(slot: Slot, bookings: Booking[], now = new Date()) {
  for (let day=0;day<7;day++) {
    const date=localDate(addDays(slotDate(slot.date,'12:00'),day));
    for (const time of timeSlots()) {
      const when=slotDate(date,time);
      if (when<=slotDate(slot.date,slot.time) || when<=now) continue;
      if (findFreeTable({...slot,date,time},bookings)) return {date,time};
    }
  }
  return undefined;
}
export function sampleBookings(now = new Date()): Booking[] {
  const date=localDate(nextFriday(now));
  return tables.map(t=>({id:'DEMO-'+t.number,customer:{name:'Sample guest',phone:'000'},tableNumber:t.number,date,time:'21:00',guests:t.seats,status:'confirmed'}));
}



export function makePreOrder(items: OrderItem[], date: string, time: string): PreOrder | undefined {
  if (!items.length) return undefined;
  if (items.some(i=>!Number.isInteger(i.quantity) || i.quantity<1)) throw new Error('Invalid quantity.');
  const minutes=Math.max(...items.map(i=>i.item.preparationMinutes));
  return {
    items:items.map(i=>({...i,item:{...i.item}})),
    total:items.reduce((sum,i)=>sum+i.item.price*i.quantity,0),
    startCookingAt:new Date(slotDate(date,time).getTime()-minutes*60000).toISOString()
  };
}
export function sendPreOrderToKitchen(bookingId: string, preOrder: PreOrder) {
  // Local simulation. The receipt and complete order are saved with the booking.
  return {receipt:'KITCHEN-'+bookingId, accepted:true, items:preOrder.items, startCookingAt:preOrder.startCookingAt};
}
export function createBooking(slot: Slot, customer: Customer, items: OrderItem[], bookings: Booking[], now = new Date()): Booking {
  const when=slotDate(slot.date,slot.time).getTime();
  if (!Number.isFinite(when) || when<=now.getTime() || !timeSlots().includes(slot.time)) throw new Error('Choose a valid future time.');
  if (!Number.isInteger(slot.guests) || slot.guests<1 || slot.guests>8) throw new Error('Choose between 1 and 8 guests.');
  if (!customer.name.trim() || customer.phone.trim().length<5) throw new Error('Enter your name and phone.');
  if (items.length && when-now.getTime()<120*60000) throw new Error('Pre-orders require at least 2 hours notice. Remove dishes or choose a later time.');
  const table=findFreeTable(slot,bookings);
  if (!table) throw new Error('This table is no longer available. Please choose another time.');
  const id=now.getTime().toString(36).toUpperCase()+'-'+Math.random().toString(36).slice(2,6).toUpperCase();
  const preOrder=makePreOrder(items,slot.date,slot.time);
  const kitchen=preOrder ? sendPreOrderToKitchen(id,preOrder) : undefined;
  return {...slot,id,customer:{name:customer.name.trim(),phone:customer.phone.trim()},tableNumber:table.number,status:'confirmed',preOrder,kitchenReceipt:kitchen?.receipt};
}
