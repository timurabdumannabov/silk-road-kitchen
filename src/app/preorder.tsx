import { router } from 'expo-router';
import { useState } from 'react';
import { Text, View } from 'react-native';
import { Page, Title, Copy, Button, Card, colors } from '../ui';
import { useApp } from '../state';
import { formatUZS, menu } from '../domain/menu';
import { createBooking, findFreeTable, slotDate, type OrderItem } from '../domain/booking';
export default function PreOrder() {
  const {draft,cart,setCart,bookings,setBookings,setDraft,ready}=useApp();
  const [error,setError]=useState('');
  const items:OrderItem[]=menu.filter(i=>(cart[i.id]??0)>0).map(item=>({item,quantity:cart[item.id]}));
  const total=items.reduce((sum,i)=>sum+i.item.price*i.quantity,0);
  const late=!!draft && slotDate(draft.date,draft.time).getTime()-Date.now()<120*60000;
  function quantity(id:string,delta:number) {
    setCart(c=>{const next={...c}; const n=(next[id]??0)+delta; if(n<=0) delete next[id]; else next[id]=n; return next;});
  }
  function confirm() {
    if (!draft || !ready) return;
    try {
      const booking=createBooking(draft,draft.customer,items,bookings);
      setBookings(b=>[...b,booking]); setCart({}); setDraft(null);
      router.replace({pathname:'/confirmed/[id]',params:{id:booking.id}});
    } catch(e) { setError(e instanceof Error?e.message:'Could not confirm booking.'); }
  }
  return <Page><Title>Pre-order</Title>
    {draft ? <Copy>{draft.date} · {draft.time} · {draft.guests} guests · Table {findFreeTable(draft,bookings)?.number ?? 'unavailable'}</Copy> : <Copy>Add dishes now, then choose a table.</Copy>}
    {items.map(({item,quantity:q})=><Card key={item.id}>
      <Text style={{fontSize:21,fontWeight:'700',color:colors.ink}}>{item.name}</Text>
      <Copy>{formatUZS(item.price*q)}</Copy>
      <View style={{flexDirection:'row',alignItems:'center',gap:12}}>
        <Button secondary onPress={()=>quantity(item.id,-1)}>−</Button>
        <Copy>{q}</Copy><Button secondary onPress={()=>quantity(item.id,1)}>+</Button>
      </View>
      <Button secondary onPress={()=>setCart(c=>{const next={...c};delete next[item.id];return next;})}>Remove</Button>
    </Card>)}
    <Button secondary onPress={()=>router.push('/menu')}>Add another dish</Button>
    <Title>Total: {formatUZS(total)}</Title>
    {late && items.length>0 ? <Copy>Pre-orders need 2 hours notice. Remove dishes to book the table only, or select a later time.</Copy>:null}
    {error ? <Copy>{error}</Copy>:null}
    {draft ? <><Button disabled={!ready || (late && items.length>0)} onPress={confirm}>Confirm booking</Button>
      <Button secondary onPress={()=>router.push('/book')}>Change booking time</Button></>
      : <Button onPress={()=>router.push('/book')}>Book a table</Button>}
  </Page>;
}
