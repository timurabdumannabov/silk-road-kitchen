export const dishArt = {
  plov: require('../assets/plov.png'),
  salad: require('../assets/salad.png'),
  manti: require('../assets/manti.png'),
  tea: require('../assets/tea.png')
} as const;
export function artFor(id: string) { return dishArt[id as keyof typeof dishArt] ?? dishArt.plov; }
