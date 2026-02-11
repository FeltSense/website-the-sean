'use client'

import Image from 'next/image'
import { Scale, Users, FileText, Shield, Clock, Award } from 'lucide-react'

const services = [
  {
    icon: Scale,
    title: 'Family Law',
    description: 'Compassionate guidance through divorce, custody, and family matters. We protect what matters most to you.',
    features: ['Divorce & Separation', 'Child Custody', 'Adoption Services']
  },
  {
    icon: Users,
    title: 'Personal Injury',
    description: 'Fighting for fair compensation after accidents and injuries. Your recovery is our priority.',
    features: ['Auto Accidents', 'Workplace Injuries', 'Medical Malpractice']
  },
  {
    icon: FileText,
    title: 'Estate Planning',
    description: 'Secure your legacy and protect your loved ones with comprehensive estate planning services.',
    features: ['Wills & Trusts', 'Probate Services', 'Power of Attorney']
  },
  {
    icon: Shield,
    title: 'Criminal Defense',
    description: 'Strong, strategic defense when you need it most. We stand by your side every step of the way.',
    features: ['DUI/DWI Defense', 'Misdemeanors', 'Felony Charges']
  }
]

const benefits = [
  {
    icon: Clock,
    title: 'Responsive Communication',
    description: 'We return calls promptly and keep you informed throughout your case.'
  },
  {
    icon: Award,
    title: 'Proven Results',
    description: 'Years of successful outcomes for Port Arthur families and individuals.'
  }
]

export default function Services() {
  return (
    <section id="services" className="relative bg-white">
      {/* Main Services Grid */}
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
        <div className="max-w-3xl mb-16">
          <h2 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
            Legal Services That Put{' '}
            <span className="font-semibold text-primary-500">You First</span>
          </h2>
          <p className="text-xl text-gray-600 font-light leading-relaxed">
            From family matters to personal injury cases, we provide expert legal representation with the personal attention you deserve.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-20">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="group relative bg-gray-50 rounded-lg p-8 lg:p-10 hover:bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 rounded-lg bg-primary-500 text-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-center text-gray-700 text-sm"
                        >
                          <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-3" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Features with Images */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-md">
            <Image
              src="/images/services-feature-1770826347176.png"
              alt="Legal consultation and client support"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Local Expertise,{' '}
              <span className="font-semibold text-primary-500">Personal Service</span>
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              As a Port Arthur native, Sean Nguyen understands the unique needs of our community. We combine deep local knowledge with sophisticated legal strategies to deliver results that matter.
            </p>
            <div className="space-y-6">
              {benefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-accent-500/10 text-accent-500 flex items-center justify-center">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900 mb-1">
                        {benefit.title}
                      </h4>
                      <p className="text-gray-600">{benefit.description}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Consultation CTA */}
        <div className="relative rounded-2xl overflow-hidden shadow-xl">
          <div className="absolute inset-0">
            <Image
              src="/images/services-feature-1770826347169.png"
              alt="Professional legal office consultation"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/90 to-gray-900/80" />
          </div>
          
          <div className="relative px-8 py-16 lg:px-16 lg:py-20 max-w-2xl">
            <h3 className="text-3xl lg:text-4xl font-light text-white mb-4">
              Ready to Discuss Your Case?
            </h3>
            <p className="text-lg text-gray-200 leading-relaxed mb-8">
              Every case starts with a conversation. Schedule your free consultation and let's discuss how we can help you move forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-white font-medium rounded-lg hover:bg-primary-600 transition-colors duration-200"
              >
                Schedule Consultation
              </a>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center justify-center px-8 py-4 bg-white text-gray-900 font-medium rounded-lg hover:bg-gray-100 transition-colors duration-200"
              >
                Call Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}