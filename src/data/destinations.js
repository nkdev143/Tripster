export const destinations = [
  {
    id: 'd1', city: 'Santorini', country: 'Greece', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?q=80&w=800',
    price: 890, duration: '5 Days', rating: 4.9,
    blurb: 'Whitewashed cliffs, blue domes and Aegean sunsets.',
  },
  {
    id: 'd2', city: 'Kyoto', country: 'Japan', type: 'Mountain',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800',
    price: 1240, duration: '7 Days', rating: 4.8,
    blurb: 'Ancient temples, bamboo groves and cherry blossoms.',
  },
  {
    id: 'd3', city: 'Bali', country: 'Indonesia', type: 'Honeymoon',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800',
    price: 760, duration: '6 Days', rating: 4.7,
    blurb: 'Rice terraces, sea temples and jungle waterfalls.',
  },
  {
    id: 'd4', city: 'Interlaken', country: 'Switzerland', type: 'Adventure',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800',
    price: 1560, duration: '8 Days', rating: 4.9,
    blurb: 'Paragliding, alpine lakes and snowy peaks.',
  },
  {
    id: 'd5', city: 'Marrakech', country: 'Morocco', type: 'Adventure',
    image: 'https://images.unsplash.com/photo-1489493585363-d69421e0edd3?q=80&w=800',
    price: 640, duration: '5 Days', rating: 4.6,
    blurb: 'Souks, desert dunes and riad courtyards.',
  },
  {
    id: 'd6', city: 'Maldives', country: 'Maldives', type: 'Beach',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?q=80&w=800',
    price: 1980, duration: '6 Days', rating: 5.0,
    blurb: 'Overwater villas above turquoise lagoons.',
  },
  {
    id: 'd7', city: 'Banff', country: 'Canada', type: 'Mountain',
    image: 'https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=800',
    price: 1340, duration: '7 Days', rating: 4.8,
    blurb: 'Glacial lakes and the Canadian Rockies.',
  },
  {
    id: 'd8', city: 'Paris', country: 'France', type: 'Honeymoon',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800',
    price: 990, duration: '5 Days', rating: 4.7,
    blurb: 'Cobblestone streets, cafes and the Eiffel Tower.',
  },
]

export const countries = [...new Set(destinations.map((d) => d.country))]
export const cities = [...new Set(destinations.map((d) => d.city))]
export const categories = ['Adventure', 'Beach', 'Mountain', 'Honeymoon']
