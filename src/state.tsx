import React, { createContext, useContext, useState } from 'react';
import { type Booking, sampleBookings } from './domain/booking';
type AppState = { bookings: Booking[]; setBookings: React.Dispatch<React.SetStateAction<Booking[]>>; ready: boolean };
const Context = createContext<AppState | null>(null);
export function AppProvider({children}:{children:React.ReactNode}) {
  const [bookings,setBookings]=useState<Booking[]>(()=>sampleBookings());
  return <Context.Provider value={{bookings,setBookings,ready:true}}>{children}</Context.Provider>;
}
export function useApp() {
  const context=useContext(Context);
  if (!context) throw new Error('AppProvider is required');
  return context;
}
