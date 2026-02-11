'use client'

import { Star, MapPin, Users, Phone, TrendingUp, MessageSquare } from 'lucide-react'
import Image from 'next/image'

export default function Features() {
  const features = [
    {
      icon: Star,
      title: '5.0 Star Rating',
      description: 'Consistently excellent reviews from satisfied clients who trust our dedication and results.',
    },
    {
      icon: MapPin,
      title: 'Local Port Arthur Attorney',
      description: 'Deep understanding of Texas law and the local legal landscape. We know your community.',
    },
    {
      icon: Users,
      title: 'Personalized Attention',
      description: 'Every case receives individual focus. You\'re not just a number—you\'re family.',
    },
    {
      icon: Phone,
      title: 'Free Initial Consultation',
      description: 'Start your legal journey with no financial risk. Let\'s discuss your case together.',
    },
    {
      icon: TrendingUp,
      title: 'Proven Track Record',
      description: 'Years of successful outcomes for Port Arthur families. Results that speak for themselves.',
    },
    {
      icon: MessageSquare,
      title: 'Responsive Communication',
      description: 'Regular updates and clear answers. You\'ll always know where your case stands.',
    },
  ]

  return (
    <section id="features" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl lg:text-5xl font-semibold text-gray-900 mb-6">
            Why Choose The Sean Nguyen Law Firm
          </h2>
          <p className="text-lg text-secondary-500">
            When your future is on the line, you need a legal partner who combines expertise, 
            dedication, and genuine care for your well-being.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group relative bg-white border border-gray-200 rounded-lg p-8 hover:border-primary-500 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary-50 rounded-lg flex items-center justify-center group-hover:bg-primary-500 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-primary-500 group-hover:text-white transition-colors duration-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-secondary-500 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative h-[400px] rounded-lg overflow-hidden shadow-sm">
            <Image
              src="/images/services-feature-1770826337067.png"
              alt="Legal consultation at The Sean Nguyen Law Firm"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-gray-900">
              Your Success Is Our Mission
            </h3>
            <p className="text-lg text-secondary-500 leading-relaxed">
              At The Sean Nguyen Law Firm, we don't just handle cases—we build relationships. 
              Every client deserves clarity, respect, and unwavering advocacy. As a local Port Arthur 
              attorney, Sean understands the unique challenges our community faces and brings both 
              legal expertise and genuine compassion to every case.
            </p>
            <p className="text-lg text-secondary-500 leading-relaxed">
              From your first consultation to your case's resolution, you'll work directly with Sean 
              and receive the personalized attention your situation deserves. No corporate bureaucracy, 
              no getting lost in the shuffle—just dedicated legal representation focused on your best outcome.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}