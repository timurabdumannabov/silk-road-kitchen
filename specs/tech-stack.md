# Tech stack
Expo React Native, TypeScript, Expo Router for tabs and screens, React Native StyleSheet for UI, AsyncStorage for on-device bookings. TypeScript sample menu and tables, simulated kitchen in memory with its receipt stored in the booking. No backend.
## Design
Warm cream, dark teal and saffron accents, large touch targets and readable prices. English interface.
## Model
Customer has many Bookings. Each Booking has one Table and at most one owned PreOrder. A PreOrder owns one or more OrderItems referencing MenuItems. BookingStatus is requested, confirmed or cancelled. Table checks availability using 90-minute intervals. PreOrder calculates total and cooking start time from the longest preparation time.
## Rules
Pre-orders require at least two hours of notice. Table-only bookings remain available. Dates and times use the device local time. Sample availability is local to the device.

