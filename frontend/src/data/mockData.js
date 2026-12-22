import heroElectrician from '../assets/hero-electrician.jpg'
import tradeCleaning from '../assets/trade-cleaning.jpg'
import tradeAppliance from '../assets/trade-appliance.jpg'
import tradeGarden from '../assets/trade-garden.jpg'

export { heroElectrician }

export const CATEGORIES = [
  'All',
  'Electrical',
  'Plumbing',
  'Home cleaning',
  'Appliance repair',
  'Painting',
  'Garden care',
]

export const SERVICES = [
  {
    id: 1,
    title: 'Home wiring safety check',
    description: 'Room-by-room inspection of sockets, switches, and the distribution board.',
    category: 'Electrical',
    provider: 'James Miller',
    duration_min: 60,
    duration: '1 hr',
    price: 180,
    rating: 4.9,
    is_active: true,
    image: heroElectrician,
    imagePosition: 'object-[78%_30%]',
  },
  {
    id: 2,
    title: 'Socket and light installation',
    description: 'Safe replacement or fitting of sockets, pendants, and ceiling fixtures.',
    category: 'Electrical',
    provider: 'James Miller',
    duration_min: 45,
    duration: '45 min',
    price: 150,
    rating: 4.9,
    is_active: true,
    image: heroElectrician,
    imagePosition: 'object-[72%_45%]',
  },
  {
    id: 3,
    title: 'Tap and leak repair',
    description: 'Fast leak detection, faucet replacement, and under-sink pipe sealing.',
    category: 'Plumbing',
    provider: 'David Brooks',
    duration_min: 60,
    duration: '1 hr',
    price: 120,
    rating: 4.8,
    is_active: true,
    iconType: 'plumbing',
  },
  {
    id: 4,
    title: 'Apartment deep cleaning',
    description: 'Thorough cleaning of kitchens, bathrooms, floors, and upholstered furniture.',
    category: 'Home cleaning',
    provider: 'Daniel Carter',
    duration_min: 150,
    duration: '2.5 hr',
    price: 220,
    rating: 4.9,
    is_active: true,
    image: tradeCleaning,
    imagePosition: 'object-center',
  },
  {
    id: 5,
    title: 'Washing machine repair',
    description: 'Diagnostics and repair for drainage issues, sensors, seals, and belts.',
    category: 'Appliance repair',
    provider: 'Michael Bennett',
    duration_min: 90,
    duration: '1.5 hr',
    price: 160,
    rating: 4.7,
    is_active: true,
    image: tradeAppliance,
    imagePosition: 'object-center',
  },
  {
    id: 6,
    title: 'Interior wall painting',
    description: 'Surface preparation and clean two-coat roller finish for rooms and halls.',
    category: 'Painting',
    provider: 'Robert Hayes',
    duration_min: 180,
    duration: '3 hr',
    price: 340,
    rating: 4.8,
    is_active: true,
    iconType: 'painting',
  },
  {
    id: 7,
    title: 'Hedge trimming & garden care',
    description: 'Seasonal pruning, hedge shaping, and tidy green-waste clean-up.',
    category: 'Garden care',
    provider: 'Thomas Walker',
    duration_min: 120,
    duration: '2 hr',
    price: 190,
    rating: 4.9,
    is_active: true,
    image: tradeGarden,
    imagePosition: 'object-center',
  },
]

export const PROVIDERS = [
  {
    id: 'james-miller',
    name: 'James Miller',
    specialty: 'Master electrician, Downtown',
    service_area: 'Downtown',
    approval_status: 'APPROVED',
    rating: 4.9,
    reviews: 612,
    category: 'Electrical',
    image: heroElectrician,
    imagePosition: 'object-[78%_20%]',
  },
  {
    id: 'daniel-carter',
    name: 'Daniel Carter',
    specialty: 'Home cleaning lead, Westside',
    service_area: 'Westside',
    approval_status: 'APPROVED',
    rating: 4.9,
    reviews: 489,
    category: 'Home cleaning',
    image: tradeCleaning,
    imagePosition: 'object-[60%_20%]',
  },
  {
    id: 'michael-bennett',
    name: 'Michael Bennett',
    specialty: 'Appliance technician, Oakridge',
    service_area: 'Oakridge',
    approval_status: 'APPROVED',
    rating: 4.8,
    reviews: 355,
    category: 'Appliance repair',
    image: tradeAppliance,
    imagePosition: 'object-[65%_20%]',
  },
  {
    id: 'thomas-walker',
    name: 'Thomas Walker',
    specialty: 'Garden caretaker, Riverside',
    service_area: 'Riverside',
    approval_status: 'APPROVED',
    rating: 4.9,
    reviews: 194,
    category: 'Garden care',
    image: tradeGarden,
    imagePosition: 'object-[65%_30%]',
  },
]

export const WORKFLOW_STEPS = [
  {
    step: '01',
    status: 'REQUESTED',
    title: 'Request a time slot',
    description:
      'Browse approved providers, pick one service and a free slot, and submit your booking request.',
  },
  {
    step: '02',
    status: 'ACCEPTED',
    title: 'Confirmed & locked',
    description:
      'The provider accepts one request and locks the slot. Any other pending requests for that slot are auto-rejected.',
  },
  {
    step: '03',
    status: 'IN_PROGRESS',
    title: 'Work in progress',
    description:
      'The provider starts the visit when arriving on site. Cancellations are locked once work is in progress.',
  },
  {
    step: '04',
    status: 'COMPLETED',
    title: 'Paid & reviewed',
    description:
      'Pay the provider directly after completion, view full status history, and leave one review per booking.',
  },
]

export const PLATFORM_STATS = [
  {
    label: 'Bookings completed',
    value: '1,240+',
    note: 'Sample figure',
    dark: true,
  },
  {
    label: 'Average rating',
    value: '4.8',
    note: 'Across verified reviews',
  },
  {
    label: 'Service categories',
    value: '6',
    note: 'Core home trades',
  },
  {
    label: 'Double bookings',
    value: '0',
    note: 'Slot-protected workflow',
  },
]

export const FAQS = [
  {
    question: 'Can I cancel a booking?',
    answer:
      'Yes. Customers can cancel a REQUESTED booking at any time, and an ACCEPTED booking up to 2 hours before the slot starts. Providers can cancel an ACCEPTED booking with a reason. Cancellation is not allowed once a booking is IN_PROGRESS.',
  },
  {
    question: 'How are providers approved?',
    answer:
      'New providers start with a PENDING profile status. An administrator reviews and approves their account before they appear in search or can accept bookings.',
  },
  {
    question: 'Can two customers book the same slot?',
    answer:
      'Multiple customers may request the same free slot, but only one booking can become ACCEPTED. Once accepted, any other pending requests for that slot are automatically rejected and those customers are notified.',
  },
  {
    question: 'When do I pay for a service?',
    answer:
      'Displayed prices are upfront starting estimates in USD. Payment is made directly to the provider after the service is completed.',
  },
]

export const DEMO_SLOTS = ['09:00', '11:30', '14:00', '16:30', '17:30']

export const INITIAL_CUSTOMER_USER = {
  id: 1,
  name: 'Emily Stone',
  email: 'emily.stone@example.com',
  phone: '+1 (555) 234-8910',
  role: 'CUSTOMER',
  is_active: true,
  address: '42 Oak Street, Apt 5, Downtown',
  preferences: {
    bookingUpdates: true,
    visitReminders: true,
    productNews: false,
  },
}

export const INITIAL_CUSTOMER_BOOKINGS = [
  {
    id: 'SE-2481',
    serviceId: 1,
    serviceTitle: 'Home wiring safety check',
    category: 'Electrical',
    provider: 'James Miller',
    providerSpecialty: 'Master electrician, Downtown',
    date: '23 Dec 2026',
    time: '17:30',
    amount: 180,
    status: 'IN_PROGRESS',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Check kitchen sockets and main breaker panel.',
    image: heroElectrician,
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '22 Dec 2026, 10:15' },
      { to_status: 'ACCEPTED', changed_by: 'James Miller', changed_at: '22 Dec 2026, 10:42' },
      { to_status: 'IN_PROGRESS', changed_by: 'James Miller', changed_at: '23 Dec 2026, 17:25' },
    ],
  },
  {
    id: 'SE-2476',
    serviceId: 4,
    serviceTitle: 'Apartment deep cleaning',
    category: 'Home cleaning',
    provider: 'Daniel Carter',
    providerSpecialty: 'Home cleaning lead, Westside',
    date: '27 Dec 2026',
    time: '09:00',
    amount: 220,
    status: 'ACCEPTED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Focus on kitchen oven and bathroom tiles.',
    image: tradeCleaning,
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '21 Dec 2026, 14:10' },
      { to_status: 'ACCEPTED', changed_by: 'Daniel Carter', changed_at: '21 Dec 2026, 15:05' },
    ],
  },
  {
    id: 'SE-2455',
    serviceId: 3,
    serviceTitle: 'Tap and leak repair',
    category: 'Plumbing',
    provider: 'David Brooks',
    providerSpecialty: 'Plumbing specialist, Midtown',
    date: '04 Dec 2026',
    time: '14:00',
    amount: 120,
    status: 'COMPLETED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Kitchen sink trap dripping.',
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '03 Dec 2026, 09:20' },
      { to_status: 'ACCEPTED', changed_by: 'David Brooks', changed_at: '03 Dec 2026, 09:45' },
      { to_status: 'IN_PROGRESS', changed_by: 'David Brooks', changed_at: '04 Dec 2026, 14:00' },
      { to_status: 'COMPLETED', changed_by: 'David Brooks', changed_at: '04 Dec 2026, 14:55' },
    ],
  },
  {
    id: 'SE-2431',
    serviceId: 5,
    serviceTitle: 'Washing machine repair',
    category: 'Appliance repair',
    provider: 'Michael Bennett',
    providerSpecialty: 'Appliance technician, Oakridge',
    date: '18 Nov 2026',
    time: '10:30',
    amount: 160,
    status: 'COMPLETED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Drain pump error code E24.',
    image: tradeAppliance,
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '17 Nov 2026, 16:00' },
      { to_status: 'ACCEPTED', changed_by: 'Michael Bennett', changed_at: '17 Nov 2026, 16:35' },
      { to_status: 'IN_PROGRESS', changed_by: 'Michael Bennett', changed_at: '18 Nov 2026, 10:30' },
      { to_status: 'COMPLETED', changed_by: 'Michael Bennett', changed_at: '18 Nov 2026, 11:45' },
    ],
  },
  {
    id: 'SE-2390',
    serviceId: 7,
    serviceTitle: 'Hedge trimming & garden care',
    category: 'Garden care',
    provider: 'Thomas Walker',
    providerSpecialty: 'Garden caretaker, Riverside',
    date: '27 Oct 2026',
    time: '08:30',
    amount: 190,
    status: 'CANCELLED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Front yard boxwood hedges.',
    image: tradeGarden,
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '25 Oct 2026, 11:00' },
      { to_status: 'CANCELLED', changed_by: 'Emily Stone', changed_at: '26 Oct 2026, 18:10' },
    ],
  },
]

export const INITIAL_CUSTOMER_REVIEWS = [
  {
    id: 1,
    bookingId: 'SE-2455',
    provider: 'David Brooks',
    serviceTitle: 'Tap and leak repair',
    rating: 5,
    comment: 'Leak is completely fixed. Booking a slot was easy and he arrived right on time.',
    created_at: '05 Dec 2026',
  },
]

export const INITIAL_CUSTOMER_NOTIFICATIONS = [
  {
    id: 1,
    bookingId: 'SE-2481',
    title: 'James started your visit',
    message: 'Home wiring safety check is now in progress (scheduled 17:30).',
    timeAgo: '8 min ago',
    is_read: false,
  },
  {
    id: 2,
    bookingId: 'SE-2476',
    title: 'Booking accepted',
    message: 'Daniel Carter confirmed your apartment deep cleaning for 27 Dec.',
    timeAgo: 'Yesterday',
    is_read: false,
  },
  {
    id: 3,
    bookingId: 'SE-2455',
    title: 'How was your tap repair?',
    message: 'Your review helps neighbors choose trusted local professionals.',
    timeAgo: '18 days ago',
    is_read: true,
  },
]

export const SPEND_LAST_SIX_MONTHS = [
  { month: 'Jul', amount: 0 },
  { month: 'Aug', amount: 95 },
  { month: 'Sep', amount: 0 },
  { month: 'Oct', amount: 140 },
  { month: 'Nov', amount: 160 },
  { month: 'Dec', amount: 120 },
]
