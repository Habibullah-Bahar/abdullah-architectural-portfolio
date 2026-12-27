import { Ruler, Box, Home, LayoutGrid, Building2, PenTool, Sofa, View } from 'lucide-react'

// Connects the icon names used in the data files to real icons.
const icons = { Ruler, Box, Home, LayoutGrid, Building2, PenTool, Sofa, View }

export default function Icon({ name, ...props }) {
  const Component = icons[name] || Ruler
  return <Component aria-hidden="true" {...props} />
}
