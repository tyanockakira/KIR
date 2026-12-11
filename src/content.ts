import premiumwashSmall from './assets/work/premiumwash-800.webp'
import premiumwashLarge from './assets/work/premiumwash-1600.webp'
import premiumwashMobile from './assets/work/premiumwash-mobile.webp'
import blackBeanSmall from './assets/work/black-bean-800.webp'
import blackBeanLarge from './assets/work/black-bean-1600.webp'
import blackBeanMobile from './assets/work/black-bean-mobile.webp'
import axisSmall from './assets/work/axis-800.webp'
import axisLarge from './assets/work/axis-1600.webp'
import axisMobile from './assets/work/axis-mobile.webp'

export const projects = [
  {
    slug: 'premiumwash',
    name: 'PremiumWash 2.0',
    url: 'https://premium-car-washing.vercel.app/',
    demoPath: 'booking',
    stack: ['React', 'JavaScript', 'Vite', 'React Router', 'Motion', 'Supabase'],
    image: { small: premiumwashSmall, large: premiumwashLarge, mobile: premiumwashMobile },
  },
  {
    slug: 'black-bean',
    name: 'BLACK BEAN',
    url: 'https://black-bean-beta.vercel.app/',
    stack: ['React', 'JavaScript', 'Vite', 'React Router', 'Motion', 'Supabase'],
    image: { small: blackBeanSmall, large: blackBeanLarge, mobile: blackBeanMobile },
  },
  {
    slug: 'axis',
    name: 'AXIS',
    url: 'https://axis-omega-ruby.vercel.app/',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Recharts', 'Supabase'],
    image: { small: axisSmall, large: axisLarge, mobile: axisMobile },
  },
] as const

export type Project = (typeof projects)[number]
export const numberLabel = (index: number) => String(index + 1).padStart(2, '0')

export const contacts: Readonly<{ telegram?: string; github?: string }> = {
  telegram: 'https://t.me/kirilodev',
  github: 'https://github.com/tyanockakira',
}

export const siteUrl = (import.meta.env.VITE_SITE_URL ?? 'https://kir-phi.vercel.app').replace(/\/+$/, '')

export const sections = ['work', 'about', 'contact'] as const
export const services = ['design', 'development', 'applications', 'support'] as const
export const steps = ['discovery', 'concept', 'development', 'launch'] as const
