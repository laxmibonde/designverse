import { T, WALL_COLORS, FLOOR_COLORS } from '../utils/constants.js'
import SliderField from './ui/SliderField.jsx'
import ColorPicker from './ui/ColorPicker.jsx'

export default function RoomForm({ room, onChange }) {
  return (
    <div style={{ display:'flex', flexDirection:'column', gap:22 }}>
      <SliderField label="Width"  value={room.width}  min={150} max={800} onChange={v => onChange({ width:v  })} />
      <SliderField label="Depth"  value={room.depth}  min={150} max={800} onChange={v => onChange({ depth:v  })} />
      <SliderField label="Height" value={room.height} min={200} max={450} onChange={v => onChange({ height:v })} />

      <div>
        <p style={{ fontSize:12, color:T.muted, fontWeight:600, marginBottom:10 }}>Wall Color</p>
        <ColorPicker colors={WALL_COLORS}  active={room.wallColor}  onSelect={c => onChange({ wallColor:c  })} />
      </div>
      <div>
        <p style={{ fontSize:12, color:T.muted, fontWeight:600, marginBottom:10 }}>Floor Color</p>
        <ColorPicker colors={FLOOR_COLORS} active={room.floorColor} onSelect={c => onChange({ floorColor:c })} />
      </div>
    </div>
  )
}
