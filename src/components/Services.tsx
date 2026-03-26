import { Fence, Home, Hammer, Wrench, PaintBucket, HardHat } from 'lucide-react'

const services = [
  {
    icon: Fence,
    title: 'Deck Building',
    description: 'Custom-designed decks built to enhance your outdoor living space. Quality materials, expert craftsmanship.',
  },
  {
    icon: Home,
    title: 'Fence Installation',
    description: 'Privacy fences, cedar fences, and custom designs. Built to last through Portland weather.',
  },
  {
    icon: HardHat,
    title: 'Additions',
    description: 'Expand your home with seamless room additions. From planning to completion, we handle it all.',
  },
  {
    icon: PaintBucket,
    title: 'Remodeling',
    description: 'Kitchen, bathroom, and whole-home remodels that transform your living space.',
  },
  {
    icon: Wrench,
    title: 'General Repairs',
    description: 'No job too small. From drywall to plumbing fixes, we keep your home in top shape.',
  },
  {
    icon: Hammer,
    title: 'Home Maintenance',
    description: 'Preventive maintenance packages to protect your investment and avoid costly repairs.',
  },
]

export default function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">What We Do</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            Our Services
          </h2>
          <p className="mt-4 text-dark-300 text-lg">
            Comprehensive handyman services for residential and commercial properties throughout the Portland metro area.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`animate-fade-in-up delay-${(i + 1) * 100} group relative p-8 bg-dark-900 rounded-2xl border border-dark-700/50 hover:border-brand-600/50 transition-all duration-300 hover:-translate-y-1`}
            >
              <div className="w-14 h-14 bg-brand-600/10 border border-brand-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-600/20 transition-colors">
                <service.icon className="w-7 h-7 text-brand-500" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-dark-300 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
