import { CheckCircle } from 'lucide-react'

const highlights = [
  'Decks & fences specialist',
  'Full additions & remodels',
  'BBB Listed business',
  'Portland-based since day one',
  'Licensed & fully insured',
  'Free project estimates',
]

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Visual */}
          <div className="animate-slide-left relative">
            <div className="aspect-square max-w-md mx-auto lg:mx-0 bg-dark-900 rounded-3xl border border-dark-700/50 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-600/20 to-transparent" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-10 text-center">
                <div className="w-24 h-24 bg-brand-600/20 border border-brand-600/30 rounded-full flex items-center justify-center mb-6">
                  <span className="text-4xl font-extrabold text-brand-500">CH</span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">Christian Hoelscher</h3>
                <p className="text-brand-400 font-medium">Owner & Lead Craftsman</p>
                <p className="text-dark-400 text-sm mt-2">PDX Handyman LLC</p>
              </div>
              {/* Decorative corner accents */}
              <div className="absolute top-4 left-4 w-12 h-12 border-t-2 border-l-2 border-brand-600/30 rounded-tl-xl" />
              <div className="absolute bottom-4 right-4 w-12 h-12 border-b-2 border-r-2 border-brand-600/30 rounded-br-xl" />
            </div>
          </div>

          {/* Right — Content */}
          <div className="animate-slide-right">
            <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
              Meet the Builder
            </h2>
            <p className="mt-6 text-dark-300 text-lg leading-relaxed">
              PDX Handyman LLC is led by <strong className="text-white">Christian Hoelscher</strong>,
              a Portland-based craftsman who specializes in building custom decks, fences, home
              additions, and full remodels. With a hands-on approach and a dedication to quality,
              Christian treats every project like it's his own home.
            </p>
            <p className="mt-4 text-dark-300 text-lg leading-relaxed">
              From a simple repair to a complete renovation, PDX Handyman brings professionalism,
              transparency, and craftsmanship to every job in the Portland metro area.
            </p>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {highlights.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-brand-500 shrink-0" />
                  <span className="text-dark-200 text-sm font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
