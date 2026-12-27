// Projects. Titles describe what is visible in each image; rename when confirmed.
// To add images to a project, add more objects to its `images` array (first = cover).
// `specs` rows are shown only when you add them, e.g. { Location: '…', Year: '…' }.
const img = (name, width, height, alt, extra = {}) => ({
  src: `/images/projects/${name}.webp`, width, height, alt, ...extra,
})

export const categories = [
  { id: 'all', label: 'All' },
  { id: '2d', label: '2D floor plans' },
  { id: '3d', label: '3D floor plans' },
  { id: 'duplex', label: 'Duplex designs' },
  { id: 'residential', label: 'Residential' },
  { id: 'interior', label: 'Interior visualization' },
]

export const projects = [
  {
    slug: 'home-with-garage-3d',
    title: 'Single-level home with two-car garage',
    categories: ['3d', 'residential', 'interior'],
    summary: 'Furnished 3D floor plan with open living, dining and kitchen areas.',
    overview: 'A cutaway view showing bedrooms around a shared living space, with terraces, planting and a two-car garage.',
    images: [img('home-with-garage-3d', 1672, 941, '3D cutaway of a furnished home with bedrooms, open kitchen, terraces and a two-car garage', { small: '/images/projects/home-with-garage-3d-800.webp' })],
    specs: {},
  },
  {
    slug: 'open-plan-home-3d',
    title: 'Open-plan home 3D floor plan',
    categories: ['3d', 'residential', 'interior'],
    summary: 'Isometric view of a furnished home with a connected living and dining area.',
    overview: 'Shows furniture layout, wardrobes, bathrooms and circulation between the shared and private rooms.',
    images: [img('open-plan-home-3d', 680, 383, 'Isometric 3D floor plan with living room, dining area, kitchen and bedrooms')],
    specs: {},
  },
  {
    slug: 'ground-floor-plan-2d',
    title: 'Ground floor plan with garage and balcony',
    categories: ['2d', 'residential'],
    summary: '2D plan with three bedrooms, two bathrooms and a two-car garage.',
    overview: 'Room arrangement, doors, fixtures and furniture, with a porch at the entry and a balcony at the rear.',
    images: [img('ground-floor-plan-2d', 680, 641, '2D ground floor plan with three bedrooms, garage, porch and balcony', { plan: true })],
    specs: { 'Overall size on drawing': '45′-2″ × 54′-5″' },
  },
  {
    slug: 'typical-floor-plan-2d',
    title: 'Typical floor plan with family room',
    categories: ['2d', 'residential'],
    summary: '2D plan with three bedrooms, a family room, stair and large balcony.',
    overview: 'A dimensioned typical floor with a master bedroom, attached bathroom and family space opening to the balcony.',
    images: [img('typical-floor-plan-2d', 680, 526, '2D typical floor plan with labelled room sizes, stair and balcony', { plan: true })],
    specs: { 'Master bedroom': '21′-7″ × 15′-0″', 'Other bedrooms': '13′-7″ × 16′-2″', 'Family room': '12′-0″ × 14′-4″' },
  },
  {
    slug: 'multi-room-floor-3d',
    title: 'Multi-room floor massing model',
    categories: ['3d'],
    summary: 'Unfurnished 3D model showing walls, windows and room divisions.',
    overview: 'A clear overhead view for reviewing partitions and window placement before furnishing.',
    images: [img('multi-room-floor-3d', 680, 409, 'White unfurnished 3D model of a floor with many rooms and windows')],
    specs: {},
  },
]
