import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah M.',
    location: 'SE Portland',
    text: 'Christian built an amazing cedar deck for us. The craftsmanship is outstanding and he finished on schedule. Highly recommend PDX Handyman!',
    rating: 5,
  },
  {
    name: 'Mike T.',
    location: 'Beaverton',
    text: 'Had our entire fence replaced after the wind storms. Professional from start to finish. Fair pricing and the fence looks incredible.',
    rating: 5,
  },
  {
    name: 'Jennifer L.',
    location: 'Lake Oswego',
    text: 'We hired PDX Handyman for a bathroom remodel and couldn\'t be happier. Attention to detail was top notch. Will absolutely hire again.',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 lg:py-32 bg-dark-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-brand-500 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
            What Clients Say
          </h2>
          <p className="mt-4 text-dark-300 text-lg">
            Don't just take our word for it — hear from Portland homeowners who trust PDX Handyman.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`animate-fade-in-up delay-${(i + 1) * 100} relative p-8 bg-dark-800/50 rounded-2xl border border-dark-700/30 hover:border-brand-600/30 transition-all duration-300`}
            >
              <Quote className="w-10 h-10 text-brand-600/20 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-brand-500 fill-brand-500" />
                ))}
              </div>
              <p className="text-dark-200 leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <p className="text-white font-semibold">{t.name}</p>
                <p className="text-dark-400 text-sm">{t.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
