export const T = {
  bg:         '#0a0a0f',
  surface:    '#12121a',
  card:       '#1a1a26',
  cardHover:  '#1f1f30',
  border:     '#2a2a3f',
  accent:     '#6c63ff',
  accentDim:  '#6c63ff44',
  accentGlow: '#6c63ff22',
  gold:       '#f5c842',
  green:      '#22d3a0',
  red:        '#ff5f6d',
  text:       '#e8e8f0',
  muted:      '#6b6b88',
  white:      '#ffffff',
}

export const FURNITURE_LIBRARY = [
  { id:'sofa',           name:'Sofa',            emoji:'🛋️', w:220, d:90,  h:85,  color:'#6b7280', category:'seating'  },
  { id:'loveseat',       name:'Loveseat',         emoji:'🛋️', w:140, d:85,  h:82,  color:'#7c8590', category:'seating'  },
  { id:'armchair',       name:'Armchair',         emoji:'🪑', w:90,  d:90,  h:80,  color:'#d97706', category:'seating'  },
  { id:'bed_king',       name:'King Bed',         emoji:'🛏️', w:200, d:210, h:50,  color:'#9ca3af', category:'bedroom'  },
  { id:'bed_queen',      name:'Queen Bed',        emoji:'🛏️', w:160, d:210, h:50,  color:'#8b97a3', category:'bedroom'  },
  { id:'bed_single',     name:'Single Bed',       emoji:'🛏️', w:100, d:200, h:45,  color:'#7a8c99', category:'bedroom'  },
  { id:'wardrobe',       name:'Wardrobe',         emoji:'🗄️', w:180, d:60,  h:200, color:'#1f2937', category:'bedroom'  },
  { id:'nightstand',     name:'Nightstand',       emoji:'🪑', w:50,  d:45,  h:60,  color:'#374151', category:'bedroom'  },
  { id:'dining_table',   name:'Dining Table',     emoji:'🍽️', w:160, d:90,  h:75,  color:'#92400e', category:'dining'   },
  { id:'dining_chair',   name:'Dining Chair',     emoji:'🪑', w:45,  d:45,  h:90,  color:'#78350f', category:'dining'   },
  { id:'desk',           name:'Desk',             emoji:'🖥️', w:140, d:70,  h:75,  color:'#4c1d95', category:'office'   },
  { id:'office_chair',   name:'Office Chair',     emoji:'🪑', w:60,  d:60,  h:110, color:'#1f2937', category:'office'   },
  { id:'bookshelf',      name:'Bookshelf',        emoji:'📚', w:90,  d:30,  h:180, color:'#78350f', category:'decor'    },
  { id:'tv_unit',        name:'TV Unit',          emoji:'📺', w:180, d:45,  h:55,  color:'#111827', category:'living'   },
  { id:'coffee_table',   name:'Coffee Table',     emoji:'☕', w:110, d:60,  h:40,  color:'#b45309', category:'living'   },
  { id:'plant_large',    name:'Large Plant',      emoji:'🌿', w:50,  d:50,  h:140, color:'#166534', category:'decor'    },
  { id:'plant_small',    name:'Small Plant',      emoji:'🪴', w:30,  d:30,  h:60,  color:'#16a34a', category:'decor'    },
  { id:'rug',            name:'Area Rug',         emoji:'🟫', w:200, d:140, h:2,   color:'#92400e', category:'decor'    },
  { id:'lamp_floor',     name:'Floor Lamp',       emoji:'💡', w:40,  d:40,  h:160, color:'#f59e0b', category:'lighting' },
  { id:'kitchen_island', name:'Kitchen Island',   emoji:'🍳', w:180, d:90,  h:90,  color:'#e5e7eb', category:'kitchen'  },
]

export const WALL_COLORS = [
  '#f5f0e8','#e8e0d0','#d4c5b0','#c4a882',
  '#b8d4e8','#a8c5d8','#8fb8d0','#6a9fb5',
  '#d4e8d0','#b8d4b5','#9ac49a','#7aad7a',
  '#e8d4d4','#d4b8b8','#c49a9a','#ad7a7a',
  '#2a2a3a','#1a1a2a','#0a0a1a','#15151f',
]

export const FLOOR_COLORS = [
  '#c8b89a','#b5a280','#a08c6a','#8a7355',
  '#e0d0b0','#d0bc98','#bc9f77','#a08055',
  '#d0d0d0','#b8b8b8','#9a9a9a','#7a7a7a',
  '#3a2a1a','#2a1a0a','#1a0a00','#4a3a2a',
]

export const ROOM_TYPES    = ['Living Room','Bedroom','Kitchen','Home Office','Dining Room','Studio']
export const DESIGN_STYLES = ['Modern','Minimalist','Bohemian','Industrial','Scandinavian','Luxury','Mid-Century','Rustic']

export const DEFAULT_ROOM  = { width:500, depth:400, height:280, wallColor:'#f5f0e8', floorColor:'#c8b89a' }
export const CANVAS_SCALE  = 0.6   // px per cm
