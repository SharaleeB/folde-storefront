export type CoverOption = { id: string; name: string; colour: string; material: 'Vegan leather' | 'Genuine leather'; price: number };
export const covers: CoverOption[] = [
  { id: 'oxblood', name: 'Oxblood', colour: '#642b3b', material: 'Vegan leather', price: 0 },
  { id: 'powder', name: 'Powder blue', colour: '#b9d4e5', material: 'Vegan leather', price: 0 },
  { id: 'cocoa', name: 'Cocoa', colour: '#705348', material: 'Vegan leather', price: 0 },
  { id: 'stone', name: 'Soft stone', colour: '#d8cfc1', material: 'Vegan leather', price: 0 },
  { id: 'rose', name: 'Rose', colour: '#d9bfc0', material: 'Vegan leather', price: 0 },
  { id: 'leather', name: 'Classic leather', colour: '#8a5b3f', material: 'Genuine leather', price: 0 },
];
export const capacities = [
  { id: 'three', name: 'The Three', detail: 'A little space to begin', price: 0 },
  { id: 'five', name: 'The Five', detail: 'Room for all your tabs', price: 0 },
  { id: 'many', name: 'The Many', detail: 'For a mind full of plans', price: 0 },
];
export const elastics = [
  { id: 'burgundy', name: 'Burgundy', colour: '#69283d' },
  { id: 'blue', name: 'Powder blue', colour: '#a8cce1' },
  { id: 'chocolate', name: 'Chocolate', colour: '#51382f' },
  { id: 'ivory', name: 'Ivory', colour: '#eee5d8' },
  { id: 'rose', name: 'Soft rose', colour: '#d9aaaa' },
  { id: 'black', name: 'Black', colour: '#262424' },
];
export const extras = [
  { id: 'pen-loop', label: 'Pen holder', price: 0 },
  { id: 'clip', label: 'Metal clip', price: 0 },
  { id: 'charm', label: 'A little charm', price: 0 },
  { id: 'emboss', label: 'Name / initials embossing', price: 0 },
];
// Draft design choices for the first prototype; final range and names still need confirmation.
// Prices intentionally remain unset until product costing and supplier quotes are approved.
