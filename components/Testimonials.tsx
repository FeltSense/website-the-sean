'use client'

import Image from 'next/image'
import { Star } from 'lucide-react'

export default function Testimonials() {
  const testimonials = [
    {
      quote: "Sean and his team made an incredibly stressful situation manageable. They explained everything clearly, kept me informed every step of the way, and fought hard for my family. I couldn't have asked for better representation.",
      name: "Maria Henderson",
      role: "Family Law Client",
      image: "/images/testimonial-testimonials-0-1770826329677.jpg",
      rating: 5
    },
    {
      quote: "After my accident, I didn't know where to turn. The Sean Nguyen Law Firm took care of everything and got me the compensation I deserved. They truly care about their clients and it shows in their work.",
      name: "James Rodriguez",
      role: "Personal Injury Client",
      image: "/images/testimonial-testimonials-0-1770826330189.jpg",
      rating: 5
    },
    {
      quote: "Professional, responsive, and genuinely invested in getting the best outcome. Sean took the time to understand my situation and provided honest guidance throughout the entire process. Highly recommend.",
      name: "Patricia Chen",
      role: "Estate Planning Client",
      image: "/images/testimonial-testimonials-0-1770826330741.jpg",
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-lg text-secondary-500">
            Real stories from families we've helped in Port Arthur and beyond
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-lg p-8 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-accent-500 text-accent-500"
                  />
                ))}
              </div>

              <blockquote className="text-gray-700 leading-relaxed mb-8">
                "{testimonial.quote}"
              </blockquote>

              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden flex-shrink-0">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-secondary-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}