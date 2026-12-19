import { router } from 'expo-router';
import { Image, Pressable, Text } from 'react-native';
import { Page, Title, Card, Copy, colors } from '../../ui';
import { menu, formatUZS } from '../../domain/menu';
import { artFor } from '../../art';
export default function Menu() {
  return <Page><Title>Menu</Title><Copy>Explore our kitchen favorites.</Copy>
    {[...new Set(menu.map(item=>item.category))].map(category=><Card key={category}>
      <Text style={{fontSize:23,fontWeight:'800',color:colors.ink}}>{category}</Text>
      {menu.filter(item=>item.category===category).map(item=><Pressable key={item.id} accessibilityRole="button" onPress={()=>router.push({pathname:'/dish-details',params:{id:item.id}})} style={{gap:8}}>
        <Image source={artFor(item.id)} style={{width:'100%',height:150,borderRadius:12}} resizeMode="cover" />
        <Text style={{fontSize:20,fontWeight:'700',color:colors.ink}}>{item.name}</Text><Copy>{formatUZS(item.price)} · {item.preparationMinutes} min</Copy>
      </Pressable>)}
    </Card>)}
  </Page>;
}
