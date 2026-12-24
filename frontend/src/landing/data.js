export const roles = [
  {
    id: 'farmer',
    title: 'Farmer',
    icon: 'sprout',
    text: 'List your harvest, handle incoming orders and keep an eye on your sales.',
    button: 'Continue as Farmer',
    dashboard: '/farmer',
  },
  {
    id: 'customer',
    title: 'Customer',
    icon: 'basket',
    text: 'Browse farm produce, place orders and follow them to your door.',
    button: 'Continue as Customer',
    dashboard: '/customer',
  },
  {
    id: 'admin',
    title: 'Admin',
    icon: 'shield',
    text: 'Manage farmers, customers, products, orders and the whole platform.',
    button: 'Continue as Admin',
    dashboard: '/admin',
  },
]

export const navLinks = [
  { to: '/#home', label: 'Home' },
  { to: '/#about', label: 'About' },
  { to: '/#how-it-works', label: 'How It Works' },
  { to: '/#contact', label: 'Contact' },
]

export const steps = [
  { title: 'Farmers list produce', text: 'A farmer adds products with price and quantity.' },
  { title: 'Customers order', text: 'Customers browse the listings and choose what they need.' },
  { title: 'The order is prepared', text: 'The farmer receives the order and gets it ready.' },
  { title: 'Bari to thali', text: 'The produce is delivered from the field to your plate.' },
]

export const features = [
  { icon: 'link', title: 'Direct connection', text: 'Farmers and customers deal with each other on one platform.' },
  { icon: 'sprout', title: 'Fresh products', text: 'Produce is listed by the people who grow it.' },
  { icon: 'basket', title: 'Easy ordering', text: 'Find, order and track produce in a few steps.' },
  { icon: 'tag', title: 'Transparent pricing', text: 'The price is shown clearly before you order.' },
]

// TODO: these are placeholders. Replace them with your team's real details.
export const contact = {
  email: 'hello@example.com',
  phone: '+977 XXXXXXXXXX',
  address: 'Your address here',
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
  ],
}
