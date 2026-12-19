import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../ui';
export default function TabsLayout() {
  return <Tabs screenOptions={{headerShown:false,tabBarActiveTintColor:colors.ink,tabBarInactiveTintColor:colors.muted,tabBarStyle:{backgroundColor:colors.white,borderTopColor:colors.line},tabBarLabelStyle:{fontSize:13,fontWeight:'700'}}}>
    <Tabs.Screen name="index" options={{title:'Home',tabBarIcon:()=> <Text style={{fontSize:22,color:colors.ink}}>⌂</Text>}} />
    <Tabs.Screen name="menu" options={{title:'Menu',tabBarIcon:()=> <Text style={{fontSize:20,color:colors.ink}}>≡</Text>}} />
    <Tabs.Screen name="bookings" options={{title:'Bookings',tabBarIcon:()=> <Text style={{fontSize:20,color:colors.ink}}>▤</Text>}} />
  </Tabs>;
}
