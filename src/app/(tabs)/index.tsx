import { router } from 'expo-router';
import { Image, Text } from 'react-native';
import { Button, Copy, Page, Title, colors } from '../../ui';
export default function Home() {
  return <Page>
    <Text style={{color:colors.gold,fontSize:13,fontWeight:'800',letterSpacing:3}}>TASHKENT · FAMILY RESTAURANT</Text>
    <Title>Silk Road Kitchen</Title>
    <Image source={require('../../../assets/restaurant.png')} accessibilityLabel="Illustration of a traditional dining table" style={{width:'100%',height:220,borderRadius:20}} resizeMode="cover" />
    <Copy>Open daily · 11:00–23:00</Copy>
    <Copy>Gather around the table for Uzbek favorites, prepared with care.</Copy>
    <Button onPress={()=>router.push('/book')}>Book a table</Button>
    <Button secondary onPress={()=>router.navigate('/menu')}>View menu</Button>
  </Page>;
}
