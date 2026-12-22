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

// ==================== PROVIDER MOCK DATA ====================

export const INITIAL_PROVIDER_USER = {
  id: 2,
  name: 'James Miller',
  email: 'james.miller@example.com',
  phone: '+1 (555) 482-1930',
  role: 'PROVIDER',
  service_area: 'Downtown',
  bio: 'Licensed electrician with 9 years of residential experience. I explain every issue clearly before starting and leave the panel neatly labelled.',
  approval_status: 'APPROVED',
  rating_avg: 4.9,
  preferences: {
    bookingUpdates: true,
    visitReminders: true,
    productNews: false,
  },
}

export const INITIAL_PROVIDER_SERVICES = [
  {
    id: 101,
    title: 'Home wiring safety check',
    category: 'Electrical',
    description: 'Room-by-room inspection of sockets, switches, and the distribution board, with a written summary of anything that needs attention.',
    price: 180,
    duration_min: 60,
    is_active: true,
    image: heroElectrician,
    imagePosition: 'object-[78%_30%]',
  },
  {
    id: 102,
    title: 'Socket and light installation',
    category: 'Electrical',
    description: 'Safe replacement or fitting of sockets, pendants, and ceiling fixtures, including wiring checks before and after.',
    price: 150,
    duration_min: 45,
    is_active: true,
    image: heroElectrician,
    imagePosition: 'object-[72%_45%]',
  },
]

export const INITIAL_PROVIDER_REQUESTS = [
  {
    id: 'SE-2481',
    customer: 'Emily Stone',
    serviceTitle: 'Home wiring safety check',
    date: '23 Dec 2026',
    time: '17:30',
    slotKey: 'Tue-17:30',
    amount: 180,
    status: 'IN_PROGRESS',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Check kitchen sockets and main breaker panel.',
    cancelReason: '',
  },
  {
    id: 'SE-2470',
    customer: 'Ryan Cooper',
    serviceTitle: 'Socket and light installation',
    date: '26 Dec 2026',
    time: '11:30',
    slotKey: 'Fri-11:30',
    amount: 150,
    status: 'REQUESTED',
    address: '18 Maple Ave, Downtown',
    notes: 'Install two pendant lights over dining table.',
    cancelReason: '',
  },
  {
    id: 'SE-2469',
    customer: 'Olivia Martin',
    serviceTitle: 'Home wiring safety check',
    date: '26 Dec 2026',
    time: '11:30',
    slotKey: 'Fri-11:30',
    amount: 180,
    status: 'REQUESTED',
    address: '9 Cedar Lane, Westside',
    notes: 'Breaker trips occasionally when using microwave.',
    cancelReason: '',
  },
  {
    id: 'SE-2464',
    customer: 'Noah Davis',
    serviceTitle: 'Socket and light installation',
    date: '28 Dec 2026',
    time: '14:30',
    slotKey: 'Sun-14:30',
    amount: 150,
    status: 'ACCEPTED',
    address: '71 Pine Road, Oakridge',
    notes: 'Replace three wall outlets in home office.',
    cancelReason: '',
  },
  {
    id: 'SE-2417',
    customer: 'Ethan Clark',
    serviceTitle: 'Socket and light installation',
    date: '11 Nov 2026',
    time: '16:00',
    slotKey: 'Wed-16:00',
    amount: 150,
    status: 'COMPLETED',
    address: '12 Elm Street, Downtown',
    notes: '',
    cancelReason: '',
  },
  {
    id: 'SE-2374',
    customer: 'Sophie Turner',
    serviceTitle: 'Home wiring safety check',
    date: '15 Oct 2026',
    time: '12:00',
    slotKey: 'Thu-12:00',
    amount: 180,
    status: 'COMPLETED',
    address: '54 Birch Court, Midtown',
    notes: '',
    cancelReason: '',
  },
]

export const PROVIDER_EARNINGS_SERIES = [
  { month: 'Jul', amount: 2450 },
  { month: 'Aug', amount: 2710 },
  { month: 'Sep', amount: 2640 },
  { month: 'Oct', amount: 3180 },
  { month: 'Nov', amount: 3540 },
  { month: 'Dec', amount: 3920 },
]

export const INITIAL_PROVIDER_REVIEWS = [
  {
    id: 201,
    customer: 'Ethan Clark',
    rating: 5,
    date: '12 Nov 2026',
    comment: 'Arrived inside the slot, found the loose neutral in ten minutes, and showed me the fix.',
    reply: '',
  },
  {
    id: 202,
    customer: 'Sophie Turner',
    rating: 5,
    date: '16 Oct 2026',
    comment: 'The written findings were clear enough to share straight with my landlord.',
    reply: 'Happy to help! Reach out anytime for follow-up checks.',
  },
  {
    id: 203,
    customer: 'Lucas Wright',
    rating: 4,
    date: '30 Sep 2026',
    comment: 'Good work on the ceiling fixtures. Would definitely book again.',
    reply: '',
  },
]

export const INITIAL_PROVIDER_NOTIFICATIONS = [
  {
    id: 301,
    title: 'New booking request',
    message: 'Ryan Cooper requested a socket & light installation on 26 Dec at 11:30.',
    timeAgo: '22 min ago',
    is_read: false,
  },
  {
    id: 302,
    title: 'Competing request on same slot',
    message: 'Olivia Martin also requested 26 Dec at 11:30. Accepting one will auto-reject the other.',
    timeAgo: '15 min ago',
    is_read: false,
  },
  {
    id: 303,
    title: 'New five-star review',
    message: 'Ethan Clark left feedback on your last completed visit.',
    timeAgo: '1 month ago',
    is_read: true,
  },
]

export const AVAILABILITY_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const AVAILABILITY_TIMES = ['08:30', '10:00', '11:30', '13:00', '14:30', '16:00', '17:30']

export const INITIAL_PROVIDER_SLOTS = (() => {
  const active = []
  for (const day of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    for (const time of ['08:30', '10:00', '11:30', '13:00', '14:30']) {
      active.push(`${day}-${time}`)
    }
  }
  return active
})()
