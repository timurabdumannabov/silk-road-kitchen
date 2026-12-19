import React, { useState } from 'react';
import { router } from 'expo-router';
import { Pressable, Text, TextInput, View } from 'react-native';
import { Page, Title, Copy, Button, Card, colors } from '../ui';
import { addDays, dateLabel, findFreeTable, localDate, nextFriday, slotDate, suggestAlternativeTime, timeSlots } from '../domain/booking';
import { useApp } from '../state';
export default function Book() {
  const {bookings,ready} = useApp();
  const [date,setDate]=useState(localDate(nextFriday()));
  const [time,setTime]=useState('19:00');
  const [guests,setGuests]=useState(4);
  const [name,setName]=useState('');
  const [phone,setPhone]=useState('');
  const [message,setMessage]=useState('');
  const [alternative,setAlternative]=useState<{date:string;time:string}>();
  function check() {
    setAlternative(undefined);
    if (!name.trim() || phone.trim().length<5) {setMessage('Enter your name and a phone number.');return;}
    if (slotDate(date,time)<=new Date()) {setMessage('Choose a future time.');return;}
    const slot={date,time,guests};
    const table=findFreeTable(slot,bookings);
    if (!table) {setMessage('No suitable table is available.');setAlternative(suggestAlternativeTime(slot,bookings));return;}
    router.push({pathname:'/preorder',params:{date,time,guests:String(guests),name:name.trim(),phone:phone.trim()}});
  }
  return <Page><Title>Book a table</Title><Copy>Choose a date and time for your visit.</Copy>
    <Card><Copy>Date · {dateLabel(date)}</Copy><View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
      {Array.from({length:14},(_,i)=>localDate(addDays(new Date(),i))).map(d=><Choice key={d} label={dateLabel(d)} selected={date===d} onPress={()=>{setDate(d);setMessage('');setAlternative(undefined);}} />)}
    </View></Card>
    <Card><Copy>Time · {time}</Copy><View style={{flexDirection:'row',flexWrap:'wrap',gap:8}}>
      {timeSlots().map(t=><Choice key={t} label={t} selected={time===t} onPress={()=>{setTime(t);setMessage('');setAlternative(undefined);}} />)}
    </View></Card>
    <Card><Copy>Guests · {guests}</Copy><View style={{flexDirection:'row',gap:12}}>
      <Button secondary onPress={()=>setGuests(g=>Math.max(1,g-1))}>−</Button>
      <Button secondary onPress={()=>setGuests(g=>Math.min(8,g+1))}>+</Button>
    </View></Card>
    <TextInput accessibilityLabel="Name" placeholder="Name" value={name} onChangeText={setName} style={input} />
    <TextInput accessibilityLabel="Phone" placeholder="Phone" keyboardType="phone-pad" value={phone} onChangeText={setPhone} style={input} />
    {message ? <Copy>{message}</Copy>:null}
    {alternative ? <Button secondary onPress={()=>{setDate(alternative.date);setTime(alternative.time);setMessage('Alternative selected.');setAlternative(undefined);}}>Choose {dateLabel(alternative.date)} {alternative.time}</Button>:null}
    <Button disabled={!ready} onPress={check}>Check availability</Button>
    <Button secondary onPress={()=>router.back()}>Back</Button>
  </Page>;
}
const input={borderWidth:1,borderColor:colors.line,backgroundColor:colors.white,borderRadius:12,padding:16,fontSize:18,color:colors.ink};
function Choice({label,selected,onPress}:{label:string;selected:boolean;onPress:()=>void}) {
  return <Pressable accessibilityRole="button" accessibilityState={{selected}} onPress={onPress} style={{padding:10,borderRadius:10,backgroundColor:selected?colors.ink:colors.white,borderWidth:1,borderColor:colors.line}}>
    <Text style={{fontSize:16,fontWeight:'600',color:selected?colors.white:colors.ink}}>{label}</Text></Pressable>;
}

