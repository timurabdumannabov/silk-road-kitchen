import React, { createContext, useContext, useState } from 'react';
import { type Booking, type Customer, type Slot, sampleBookings } from './domain/booking';
type Draft = Slot & { customer: Customer };
type AppState = {
  bookings: Booking[]; setBookings: React.Dispatch<React.SetStateAction<Booking[]>>; ready: boolean;
  draft: Draft | null; setDraft: React.Dispatch<React.SetStateAction<Draft | null>>;
  cart: Record<string,number>; setCart: React.Dispatch<React.SetStateAction<Record<string,number>>>;
  addItem: (id:string)=>void;
};
const Context = createContext<AppState | null>(null);
export function AppProvider({children}:{children:React.ReactNode}) {
  const [bookings,setBookings]=useState<Booking[]>(()=>sampleBookings());
  const [draft,setDraft]=useState<Draft|null>(null);
  const [cart,setCart]=useState<Record<string,number>>({});
  function addItem(id:string) { setCart(c=>({...c,[id]:(c[id]??0)+1})); }
  return <Context.Provider value={{bookings,setBookings,ready:true,draft,setDraft,cart,setCart,addItem}}>{children}</Context.Provider>;
}
export function useApp() {
  const context=useContext(Context);
  if (!context) throw new Error('AppProvider is required');
  return context;
}
