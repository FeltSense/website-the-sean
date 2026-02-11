'use client';

import Image from 'next/image';
import { Scale, Users, Award, Clock } from 'lucide-react';

export default function About() {
  const stats = [
    {
      icon: Scale,
      value: '15+',
      label: 'Years Experience',
    },
    {
      icon: Users,
      value: '500+',
      label: 'Families Helped',
    },
    {
      icon: Award,
      value: '95%',
      label: 'Success Rate',
    },
    {
      icon: Clock,
      value: '24/7',
      label: 'Client Support',
    },
  ];

  const values = [
    {
      title: 'Local Expertise',
      description: 'Born and raised in Port Arthur, I understand the unique challenges our community faces and have deep connections throughout Southeast Texas.',
    },
    {
      title: 'Personal Commitment',
      description: 'Every case receives my direct attention. I limit my caseload to ensure your family gets the dedicated representation you deserve.',
    },
    {
      title: 'Clear Communication',
      description: 'Legal matters can be confusing. I explain everything in plain language and keep you informed every step of the way.',
    },
  ];

  return (
    <section id="about" className="relative bg-white py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <div className="aspect-[4/5] relative overflow-hidden rounded-lg">
              <Image
                src="/images/about-background-1770826351150.png"
                alt="Sean Nguyen Law Firm office and team"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-primary-500 px-8 py-6 rounded-lg shadow-lg max-w-xs">
              <p className="text-white text-sm font-light leading-relaxed">
                Serving Port Arthur families with integrity, compassion, and unwavering dedication to justice.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <h2 className="text-4xl font-light text-gray-900 mb-6 lg:text-5xl">
              Your Trusted Legal Partner in Port Arthur
            </h2>
            <div className="space-y-6 text-secondary-600 leading-relaxed">
              <p className="text-lg font-light">
                For over 15 years, The Sean Nguyen Law Firm has been a pillar of legal support for families throughout Port Arthur and Southeast Texas. What started as a commitment to serve my hometown has grown into a practice built on trust, results, and genuine care for every client who walks through our doors.
              </p>
              <p className="font-light">
                I founded this firm on a simple belief: everyone deserves access to quality legal representation delivered with respect and understanding. Whether you're facing a family matter, personal injury, or need guidance through a complex legal situation, you'll work directly with me—not a junior associate or paralegal handling your case.
              </p>
              <p className="font-light">
                My roots in Port Arthur run deep. I understand the values of our community, the challenges families face, and the importance of having someone in your corner who genuinely cares about your outcome. That local knowledge, combined with aggressive advocacy and strategic legal expertise, has helped hundreds of families achieve favorable results.
              </p>
              <p className="font-light">
                When you choose The Sean Nguyen Law Firm, you're not just hiring an attorney—you're gaining a dedicated advocate who will fight tirelessly for your rights and your family's future.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-32 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center transition-transform duration-300 hover:scale-105"
              >
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary-50 mb-4">
                  <Icon className="h-8 w-8 text-primary-500" />
                </div>
                <div className="text-4xl font-light text-gray-900 mb-2">{stat.value}</div>
                <div className="text-sm font-light text-secondary-600">{stat.label}</div>
              </div>
            );
          })}
        </div>

        <div className="mt-32">
          <h3 className="text-3xl font-light text-gray-900 mb-16 text-center lg:text-4xl">
            What Sets Us Apart
          </h3>
          <div className="grid gap-12 md:grid-cols-3">
            {values.map((value, index) => (
              <div key={index} className="space-y-4">
                <h4 className="text-xl font-semibold text-gray-900">{value.title}</h4>
                <p className="text-secondary-600 font-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}