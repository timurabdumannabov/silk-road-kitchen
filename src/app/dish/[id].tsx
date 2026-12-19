import { router, useLocalSearchParams } from 'expo-router';
import { Image } from 'react-native';
import { Page, Title, Copy, Button } from '../../ui';
import { getMenuItem, formatUZS } from '../../domain/menu';
import { artFor } from '../../art';
import { useApp } from '../../state';
export default function Dish() {
  const {id} = useLocalSearchParams<{id:string}>();
  const {addItem}=useApp();
  const item = getMenuItem(id);
  if (!item) return <Page><Copy>Dish not found.</Copy><Button onPress={()=>router.back()}>Back</Button></Page>;
  return <Page><Image source={artFor(item.id)} style={{width:'100%',height:240,borderRadius:18}} />
    <Title>{item.name}</Title><Copy>{item.category} · {formatUZS(item.price)}</Copy>
    <Copy>{item.description}</Copy><Copy>Preparation: {item.preparationMinutes} min</Copy>
    <Button onPress={()=>{addItem(item.id);router.push('/preorder');}}>Add to pre-order</Button>
    <Button secondary onPress={()=>router.back()}>Back</Button>
  </Page>;
}
