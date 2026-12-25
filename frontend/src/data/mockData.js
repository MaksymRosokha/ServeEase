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
    id: 'SE-2462',
    customer: 'Emily Stone',
    serviceId: 6,
    serviceTitle: 'Interior wall painting',
    category: 'Painting',
    provider: 'Robert Hayes',
    providerSpecialty: 'Painter & decorator, Northside',
    date: '12 Dec 2026',
    time: '09:00',
    amount: 340,
    status: 'COMPLETED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Repaint hallway and living room walls in warm grey.',
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '10 Dec 2026, 11:20' },
      { to_status: 'ACCEPTED', changed_by: 'Robert Hayes', changed_at: '10 Dec 2026, 12:05' },
      { to_status: 'IN_PROGRESS', changed_by: 'Robert Hayes', changed_at: '12 Dec 2026, 09:00' },
      { to_status: 'COMPLETED', changed_by: 'Robert Hayes', changed_at: '12 Dec 2026, 12:20' },
    ],
  },
  {
    id: 'SE-2448',
    customer: 'Emily Stone',
    serviceId: 2,
    serviceTitle: 'Socket and light installation',
    category: 'Electrical',
    provider: 'James Miller',
    providerSpecialty: 'Master electrician, Downtown',
    date: '29 Nov 2026',
    time: '13:00',
    amount: 150,
    status: 'COMPLETED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Install two dimmer switches and a pendant light in the dining room.',
    image: heroElectrician,
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '27 Nov 2026, 09:40' },
      { to_status: 'ACCEPTED', changed_by: 'James Miller', changed_at: '27 Nov 2026, 10:10' },
      { to_status: 'IN_PROGRESS', changed_by: 'James Miller', changed_at: '29 Nov 2026, 13:00' },
      { to_status: 'COMPLETED', changed_by: 'James Miller', changed_at: '29 Nov 2026, 13:50' },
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
    id: 'SE-2418',
    customer: 'Emily Stone',
    serviceId: 7,
    serviceTitle: 'Hedge trimming & garden care',
    category: 'Garden care',
    provider: 'Thomas Walker',
    providerSpecialty: 'Garden caretaker, Riverside',
    date: '11 Nov 2026',
    time: '09:30',
    amount: 190,
    status: 'COMPLETED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Trim front hedge and clear green waste.',
    image: tradeGarden,
    statusHistory: [
      { to_status: 'REQUESTED', changed_by: 'Emily Stone', changed_at: '09 Nov 2026, 15:15' },
      { to_status: 'ACCEPTED', changed_by: 'Thomas Walker', changed_at: '09 Nov 2026, 16:00' },
      { to_status: 'IN_PROGRESS', changed_by: 'Thomas Walker', changed_at: '11 Nov 2026, 09:30' },
      { to_status: 'COMPLETED', changed_by: 'Thomas Walker', changed_at: '11 Nov 2026, 11:10' },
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
  photo: heroElectrician,
  bio: 'Licensed electrician with 9 years of residential experience. I explain every issue clearly before starting and leave the panel neatly labelled.',
  approval_status: 'APPROVED',
  rating_avg: 4.9,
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
    id: 'SE-2448',
    customer: 'Emily Stone',
    serviceTitle: 'Socket and light installation',
    date: '29 Nov 2026',
    time: '13:00',
    slotKey: 'Sun-13:00',
    amount: 150,
    status: 'COMPLETED',
    address: '42 Oak Street, Apt 5, Downtown',
    notes: 'Install two dimmer switches and a pendant light in the dining room.',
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
export const AVAILABILITY_TIMES = [
  '06:00',
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '12:00',
  '13:00',
  '14:00',
  '15:00',
  '16:00',
  '17:00',
  '18:00',
]

export const INITIAL_PROVIDER_SLOTS = (() => {
  const active = []
  for (const day of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']) {
    for (const time of AVAILABILITY_TIMES.slice(0, -2)) {
      active.push(`${day}-${time}`)
    }
  }
  return active
})()

// ==================== ADMIN MOCK DATA ====================

export const ADMIN_USER = {
  id: 99,
  name: 'Claire Adams',
  email: 'admin@serveease.example',
  phone: '+1 (555) 610-4420',
  role: 'ADMIN',
}

export const INITIAL_ADMIN_CUSTOMERS = [
  { id: 1, name: 'Emily Stone', email: 'emily.stone@example.com', area: 'Downtown', bookings: 8, joined: '14 Mar 2025', is_active: true },
  { id: 2, name: 'Ryan Cooper', email: 'ryan.cooper@example.com', area: 'Westside', bookings: 2, joined: '09 Jan 2026', is_active: true },
  { id: 3, name: 'Olivia Martin', email: 'olivia.martin@example.com', area: 'Oakridge', bookings: 7, joined: '22 Jul 2025', is_active: true },
  { id: 4, name: 'Ethan Clark', email: 'ethan.clark@example.com', area: 'Downtown', bookings: 3, joined: '02 Nov 2025', is_active: true },
  { id: 5, name: 'Sophie Turner', email: 'sophie.turner@example.com', area: 'Midtown', bookings: 4, joined: '18 May 2026', is_active: true },
  { id: 6, name: 'Nathan Hill', email: 'nathan.hill@example.com', area: 'Riverside', bookings: 1, joined: '30 Aug 2026', is_active: false },
]

export const INITIAL_ADMIN_PROVIDERS = [
  { id: 'james-miller', name: 'James Miller', specialty: 'Master electrician', area: 'Downtown', rating: 4.9, jobs: 612, approval_status: 'APPROVED', is_active: true },
  { id: 'david-brooks', name: 'David Brooks', specialty: 'Plumbing specialist', area: 'Midtown', rating: 4.8, jobs: 489, approval_status: 'APPROVED', is_active: true },
  { id: 'daniel-carter', name: 'Daniel Carter', specialty: 'Home cleaning lead', area: 'Westside', rating: 4.9, jobs: 874, approval_status: 'APPROVED', is_active: true },
  { id: 'michael-bennett', name: 'Michael Bennett', specialty: 'Appliance technician', area: 'Oakridge', rating: 4.8, jobs: 355, approval_status: 'APPROVED', is_active: true },
  { id: 'robert-hayes', name: 'Robert Hayes', specialty: 'Painting contractor', area: 'Northside', rating: 4.8, jobs: 208, approval_status: 'APPROVED', is_active: true },
  { id: 'thomas-walker', name: 'Thomas Walker', specialty: 'Garden caretaker', area: 'Riverside', rating: 4.9, jobs: 194, approval_status: 'APPROVED', is_active: true },
  { id: 'samuel-scott', name: 'Samuel Scott', specialty: 'Electrician', area: 'Eastgate', rating: 0, jobs: 0, approval_status: 'PENDING', is_active: true },
  { id: 'hannah-price', name: 'Hannah Price', specialty: 'Cleaning specialist', area: 'Midtown', rating: 0, jobs: 0, approval_status: 'PENDING', is_active: true },
]

function mockDocumentImage(title, name) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420" viewBox="0 0 640 420">
    <rect width="640" height="420" fill="#f8fafc"/>
    <rect x="38" y="30" width="564" height="360" rx="18" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
    <rect x="72" y="70" width="150" height="150" rx="12" fill="#e2e8f0"/>
    <circle cx="147" cy="125" r="34" fill="#94a3b8"/>
    <path d="M99 205c11-30 85-30 96 0" fill="#94a3b8"/>
    <text x="250" y="108" font-family="Arial, sans-serif" font-size="26" font-weight="700" fill="#0f172a">${title}</text>
    <text x="250" y="148" font-family="Arial, sans-serif" font-size="20" fill="#475569">${name}</text>
    <rect x="250" y="182" width="270" height="14" rx="7" fill="#e2e8f0"/>
    <rect x="250" y="212" width="220" height="14" rx="7" fill="#e2e8f0"/>
    <rect x="250" y="242" width="245" height="14" rx="7" fill="#e2e8f0"/>
    <text x="72" y="350" font-family="Arial, sans-serif" font-size="14" fill="#94a3b8">Sample document preview</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const INITIAL_ADMIN_APPROVALS = [
  {
    id: 'samuel-scott',
    name: 'Samuel Scott',
    trade: 'Electrician',
    area: 'Eastgate',
    experience: "5 years' experience",
    bio: 'Residential and small-office electrical maintenance, panels, and lighting upgrades.',
    image: heroElectrician,
    imagePosition: 'object-[78%_20%]',
    documents: {
      identity: mockDocumentImage('Identity document', 'Samuel Scott'),
      certificate: mockDocumentImage('Trade certificate', 'Samuel Scott'),
    },
  },
  {
    id: 'hannah-price',
    name: 'Hannah Price',
    trade: 'Home cleaning',
    area: 'Midtown',
    experience: "4 years' experience",
    bio: 'Careful, eco-friendly apartment and move-in deep cleaning services.',
    image: tradeCleaning,
    imagePosition: 'object-center',
    documents: {
      identity: mockDocumentImage('Identity document', 'Hannah Price'),
      certificate: mockDocumentImage('Trade certificate', 'Hannah Price'),
    },
  },
]

export const INITIAL_ADMIN_CATEGORIES = [
  { id: 1, name: 'Electrical', description: 'Wiring, fittings, fault finding and safety checks.', serviceCount: 2, is_active: true, image: heroElectrician, imagePosition: 'object-[78%_30%]' },
  { id: 2, name: 'Plumbing', description: 'Leaks, blockages, installations and water heaters.', serviceCount: 2, is_active: true, iconType: 'plumbing' },
  { id: 3, name: 'Home cleaning', description: 'Deep cleans, regular upkeep and move-in resets.', serviceCount: 2, is_active: true, image: tradeCleaning },
  { id: 4, name: 'Appliance repair', description: 'Washers, refrigerators, ovens and dishwashers.', serviceCount: 2, is_active: true, image: tradeAppliance },
  { id: 5, name: 'Painting', description: 'Single walls to whole homes, with tidy finishing.', serviceCount: 1, is_active: true, iconType: 'painting' },
  { id: 6, name: 'Garden care', description: 'Hedge trimming, pruning and seasonal tidy-ups.', serviceCount: 1, is_active: true, image: tradeGarden },
]

export const INITIAL_ADMIN_BOOKINGS = [
  { id: 'SE-2481', customer: 'Emily Stone', provider: 'James Miller', category: 'Electrical', service: 'Home wiring safety check', date: '23 Dec 2026', amount: 180, status: 'IN_PROGRESS' },
  { id: 'SE-2476', customer: 'Emily Stone', provider: 'Daniel Carter', category: 'Home cleaning', service: 'Apartment deep cleaning', date: '27 Dec 2026', amount: 220, status: 'ACCEPTED' },
  { id: 'SE-2470', customer: 'Ryan Cooper', provider: 'James Miller', category: 'Electrical', service: 'Socket and light installation', date: '26 Dec 2026', amount: 150, status: 'REQUESTED' },
  { id: 'SE-2469', customer: 'Olivia Martin', provider: 'James Miller', category: 'Electrical', service: 'Home wiring safety check', date: '26 Dec 2026', amount: 180, status: 'REQUESTED' },
  { id: 'SE-2462', customer: 'Emily Stone', provider: 'Robert Hayes', category: 'Painting', service: 'Interior wall painting', date: '12 Dec 2026', amount: 340, status: 'COMPLETED' },
  { id: 'SE-2455', customer: 'Emily Stone', provider: 'David Brooks', category: 'Plumbing', service: 'Tap and leak repair', date: '04 Dec 2026', amount: 120, status: 'COMPLETED' },
  { id: 'SE-2448', customer: 'Emily Stone', provider: 'James Miller', category: 'Electrical', service: 'Socket and light installation', date: '29 Nov 2026', amount: 150, status: 'COMPLETED' },
  { id: 'SE-2431', customer: 'Emily Stone', provider: 'Michael Bennett', category: 'Appliance repair', service: 'Washing machine repair', date: '18 Nov 2026', amount: 160, status: 'COMPLETED' },
  { id: 'SE-2418', customer: 'Emily Stone', provider: 'Thomas Walker', category: 'Garden care', service: 'Hedge trimming & garden care', date: '11 Nov 2026', amount: 190, status: 'COMPLETED' },
  { id: 'SE-2417', customer: 'Ethan Clark', provider: 'James Miller', category: 'Electrical', service: 'Socket and light installation', date: '11 Nov 2026', amount: 150, status: 'COMPLETED' },
  { id: 'SE-2390', customer: 'Emily Stone', provider: 'Thomas Walker', category: 'Garden care', service: 'Hedge trimming & garden care', date: '27 Oct 2026', amount: 190, status: 'CANCELLED' },
]

export const INITIAL_ADMIN_COMPLAINTS = [
  {
    id: 'C-108',
    bookingId: 'SE-2390',
    customer: 'Emily Stone',
    title: 'Cancellation notice dispute',
    description: 'Customer requested clarification about cancellation timing on booking SE-2390.',
    priority: 'HIGH',
    status: 'OPEN',
    admin_note: '',
  },
  {
    id: 'C-104',
    bookingId: 'SE-2431',
    customer: 'Emily Stone',
    title: 'Invoice missing part details',
    description: 'Requested itemized breakdown for the replacement drain pump seal.',
    priority: 'LOW',
    status: 'INVESTIGATING',
    admin_note: 'Waiting for provider to upload receipt copy.',
  },
  {
    id: 'C-097',
    bookingId: 'SE-2417',
    customer: 'Ethan Clark',
    title: 'Arrived later than slot',
    description: 'Provider arrived 25 minutes past the scheduled window due to traffic.',
    priority: 'MEDIUM',
    status: 'RESOLVED',
    admin_note: 'Confirmed with provider and thanked customer for reporting.',
  },
]

export const ADMIN_MONTHLY_STATS = [
  { month: 'Jul', bookings: 642, gbv: 98400 },
  { month: 'Aug', bookings: 702, gbv: 109200 },
  { month: 'Sep', bookings: 685, gbv: 106800 },
  { month: 'Oct', bookings: 814, gbv: 128500 },
  { month: 'Nov', bookings: 906, gbv: 144200 },
  { month: 'Dec', bookings: 968, gbv: 156800 },
]

export const INITIAL_ADMIN_NOTIFICATIONS = [
  {
    id: 401,
    title: 'New provider application',
    message: 'Samuel Scott applied to offer electrical services in Eastgate.',
    timeAgo: '18 min ago',
    is_read: false,
  },
  {
    id: 402,
    title: 'New complaint filed',
    message: 'Emily Stone opened complaint C-108 about booking SE-2390.',
    timeAgo: '2 hours ago',
    is_read: false,
  },
  {
    id: 403,
    title: 'Pending approval reminder',
    message: 'Hannah Price is waiting for document review.',
    timeAgo: 'Yesterday',
    is_read: true,
  },
]
