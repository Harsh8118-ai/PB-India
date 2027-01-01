export const primaryNav = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products', menu: 'products' as const },
  { href: '/rent', label: 'Rent' },
  { href: '/purchase', label: 'Buy' },
  { href: '/locations', label: 'Locations', menu: 'locations' as const },
  { href: '/blog', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
] as const

export const footerLinks = {
  explore: [
    { href: '/products', label: 'All photo booths' },
    { href: '/rent', label: 'Rent a photo booth' },
    { href: '/pricing', label: 'Rental pricing' },
    { href: '/purchase', label: 'Buy a photo booth' },
    { href: '/locations', label: 'Locations' },
    { href: '/blog', label: 'Blog' },
  ],
  company: [
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
    { href: '/faq', label: 'FAQ' },
    { href: '/privacy-policy', label: 'Privacy policy' },
    { href: '/terms-and-conditions', label: 'Terms and conditions' },
  ],
}
