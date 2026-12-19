import React from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export const colors = { paper: '#F8F3E8', ink: '#183C37', muted: '#536761', gold: '#C88125', line: '#D9D0BD', white: '#FFFCF5' };
export function Page({ children }: { children: React.ReactNode }) {
  return <SafeAreaView style={styles.safe} edges={['top','left','right']}><ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">{children}</ScrollView></SafeAreaView>;
}
export function Title({ children }: { children: React.ReactNode }) { return <Text style={styles.title}>{children}</Text>; }
export function Copy({ children }: { children: React.ReactNode }) { return <Text style={styles.copy}>{children}</Text>; }
export function Button({ children, onPress, secondary = false, disabled = false }: { children: React.ReactNode; onPress: () => void; secondary?: boolean; disabled?: boolean }) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress} style={({pressed}) => [styles.button, secondary && styles.secondary, (pressed || disabled) && {opacity: 0.6}]}><Text style={[styles.buttonText, secondary && {color: colors.ink}]}>{children}</Text></Pressable>;
}
export function Card({children, style}: {children: React.ReactNode; style?: ViewStyle}) { return <View style={[styles.card,style]}>{children}</View>; }
export const styles = StyleSheet.create({
  safe: {flex:1,backgroundColor:colors.paper},
  page: {padding:22,gap:16,paddingBottom:32},
  title: {fontSize:34,fontWeight:'800',color:colors.ink,letterSpacing:-1},
  copy: {fontSize:17,lineHeight:25,color:colors.muted},
  button: {minHeight:56,backgroundColor:colors.ink,borderRadius:14,alignItems:'center',justifyContent:'center',paddingHorizontal:16},
  secondary: {backgroundColor:colors.white,borderWidth:1,borderColor:colors.line},
  buttonText: {fontSize:18,fontWeight:'700',color:colors.white},
  card: {backgroundColor:colors.white,borderRadius:18,borderWidth:1,borderColor:colors.line,padding:16,gap:10}
});
