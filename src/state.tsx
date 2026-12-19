import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Booking, type Customer, type Slot, sampleBookings } from './domain/booking';
type Draft = Slot & { customer: Customer };
type AppState = {
  bookings: Booking[]; setBookings: React.Dispatch<React.SetStateAction<Booking[]>>; ready: boolean; storageError: string;
  draft: Draft | null; setDraft: React.Dispatch<React.SetStateAction<Draft | null>>;
  cart: Record<string,number>; setCart: React.Dispatch<React.SetStateAction<Record<string,number>>>;
  addItem: (id:string)=>void;
};
const Context = createContext<AppState | null>(null);
const KEY='silk-road-bookings-v1';
export function AppProvider({children}:{children:React.ReactNode}) {
  const canPersist=useRef(true);
  const [bookings,setBookings]=useState<Booking[]>([]);
  const [ready,setReady]=useState(false);
  const [storageError,setStorageError]=useState('');
  const [draft,setDraft]=useState<Draft|null>(null);
  const [cart,setCart]=useState<Record<string,number>>({});
  useEffect(()=>{
    let active=true;
    AsyncStorage.getItem(KEY).then(raw=>{
      if (!active) return;
      const data=raw ? JSON.parse(raw) : sampleBookings();
      if (!Array.isArray(data)) throw new Error('Invalid saved bookings');
      setBookings([...sampleBookings(),...data.filter((b:Booking)=>!b.id.startsWith('DEMO-'))]);
    }).catch(()=>{
      if (active) {canPersist.current=false;setBookings(sampleBookings());setStorageError('Saved bookings could not be loaded.');}
    }).finally(()=>{if(active) setReady(true);});
    return ()=>{active=false;};
  },[]);
  useEffect(()=>{
    if (ready && canPersist.current) AsyncStorage.setItem(KEY,JSON.stringify(bookings.filter(b=>!b.id.startsWith('DEMO-')))).catch(()=>setStorageError('Bookings could not be saved on this device.'));
  },[bookings,ready]);
  function addItem(id:string) { setCart(c=>({...c,[id]:(c[id]??0)+1})); }
  return <Context.Provider value={{bookings,setBookings,ready,storageError,draft,setDraft,cart,setCart,addItem}}>{children}</Context.Provider>;
}
export function useApp() {
  const context=useContext(Context);
  if (!context) throw new Error('AppProvider is required');
  return context;
}
