export type MenuItem = { id: string; name: string; category: string; price: number; preparationMinutes: number; description: string };
export const menu: MenuItem[] = [
  {id:'plov',name:'Plov',category:'Main dishes',price:45000,preparationMinutes:60,description:'Slow-cooked rice with beef, carrots and fragrant spices.'},
  {id:'salad',name:'Achichuk Salad',category:'Salads',price:20000,preparationMinutes:10,description:'Fresh tomatoes and onions with herbs.'},
  {id:'manti',name:'Manti',category:'Main dishes',price:35000,preparationMinutes:40,description:'Steamed dumplings filled with seasoned meat.'},
  {id:'tea',name:'Green Tea',category:'Drinks',price:10000,preparationMinutes:5,description:'A pot of fragrant green tea.'}
];
export function formatUZS(value: number) { return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' UZS'; }
export function getMenuItem(id: string) { return menu.find(item => item.id === id); }
