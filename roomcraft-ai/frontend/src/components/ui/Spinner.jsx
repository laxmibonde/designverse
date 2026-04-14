import { T } from '../../utils/constants.js'
export default function Spinner({ size = 20, color = T.accent }) {
  return (
    <div style={{ width:size, height:size, border:`3px solid ${color}33`, borderTop:`3px solid ${color}`, borderRadius:'50%', animation:'spin 0.8s linear infinite', flexShrink:0 }} />
  )
}
