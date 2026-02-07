import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'Comprehensive construction services in San Antonio: home improvement, renovations, remodeling, commercial build-outs, and custom construction solutions.',
};

export default function ServicesPage() {
  const services = [
    {
      id: 'home-improvement',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: 'Home Improvement',
      tagline: 'Enhance Your Living Space',
      description: 'From minor updates to major transformations, our home improvement services help you create the home you\'ve always wanted. We handle every detail with care and precision.',
      features: [
        'Interior & exterior upgrades',
        'Flooring installation',
        'Paint & finish work',
        'Drywall repair & installation',
        'Window & door replacement',
        'Deck & patio construction',
      ],
    },
    {
      id: 'kitchen-bath',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Kitchen & Bath Remodeling',
      tagline: 'Transform High-Impact Spaces',
      description: 'The kitchen and bathroom are the heart of your home. We create stunning, functional spaces that combine beautiful design with lasting quality.',
      features: [
        'Custom cabinetry installation',
        'Countertop replacement',
        'Tile work & backsplashes',
        'Plumbing fixture upgrades',
        'Lighting & electrical work',
        'Complete layout redesigns',
      ],
    },
    {
      id: 'renovations',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
        </svg>
      ),
      title: 'Renovations',
      tagline: 'Breathe New Life Into Your Property',
      description: 'Whether updating a single room or revitalizing an entire property, our renovation expertise transforms outdated spaces into modern showpieces.',
      features: [
        'Whole-home renovations',
        'Room additions',
        'Structural modifications',
        'Historic restoration',
        'Basement finishing',
        'Garage conversions',
      ],
    },
    {
      id: 'commercial',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Commercial Build-Outs',
      tagline: 'Spaces That Mean Business',
      description: 'From retail shops to office spaces, we deliver commercial construction that meets your business needs, timeline, and budget requirements.',
      features: [
        'Office build-outs',
        'Retail store construction',
        'Restaurant renovations',
        'Tenant improvements',
        'ADA compliance upgrades',
        'Code compliance work',
      ],
    },
    {
      id: 'exterior',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3" />
        </svg>
      ),
      title: 'Exterior Renovations',
      tagline: 'Curb Appeal That Impresses',
      description: 'First impressions matter. Enhance your property\'s exterior with quality improvements that boost value and make neighbors take notice.',
      features: [
        'Siding installation & repair',
        'Roofing services',
        'Fence construction',
        'Outdoor living spaces',
        'Landscaping hardscapes',
        'Driveway & walkway work',
      ],
    },
    {
      id: 'custom',
      icon: (
        <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
      title: 'Custom Construction',
      tagline: 'Your Vision, Our Expertise',
      description: 'Have a unique project in mind? We specialize in bringing custom construction ideas to life with creative solutions and expert execution.',
      features: [
        'Custom home features',
        'Specialty rooms',
        'Built-in furniture',
        'Unique architectural elements',
        'Problem-solving builds',
        'One-of-a-kind projects',
      ],
    },
  ];

  const process = [
    {
      step: '01',
      title: 'Free Consultation',
      description: 'We meet at your property to understand your vision, assess the scope, and discuss possibilities.',
    },
    {
      step: '02',
      title: 'Detailed Proposal',
      description: 'You receive a comprehensive, transparent quote with clear timelines and no hidden costs.',
    },
    {
      step: '03',
      title: 'Expert Execution',
      description: 'Our skilled team brings your project to life with quality craftsmanship and regular updates.',
    },
    {
      step: '04',
      title: 'Final Walkthrough',
      description: 'We review every detail together, ensuring your complete satisfaction before project completion.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-charcoal-950 hero-pattern overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-terracotta-400 font-semibold text-sm uppercase tracking-wider mb-4">Our Services</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Construction Solutions<br />
              <span className="text-terracotta-400">For Every Need</span>
            </h1>
            <p className="text-xl text-charcoal-300 leading-relaxed">
              From simple repairs to complete transformations, TC Construction Solutions 
              delivers quality workmanship and reliable service for residential and commercial projects.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="w-16 h-16 bg-terracotta-100 rounded-2xl flex items-center justify-center text-terracotta-600 mb-6">
                    {service.icon}
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-950 mb-3">
                    {service.title}
                  </h2>
                  <p className="text-terracotta-500 font-semibold mb-4">{service.tagline}</p>
                  <p className="text-charcoal-600 leading-relaxed mb-8">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center space-x-2">
                        <svg className="w-5 h-5 text-terracotta-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="text-charcoal-700 text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-terracotta-500 text-white rounded-lg font-semibold hover:bg-terracotta-600 transition-colors"
                  >
                    <span>Get a Quote</span>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </Link>
                </div>

                {/* Image Placeholder */}
                <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="aspect-[4/3] bg-gradient-to-br from-sand-200 to-sand-300 rounded-2xl overflow-hidden border border-sand-200">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center p-8">
                        <div className="w-20 h-20 bg-terracotta-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-terracotta-600">
                          {service.icon}
                        </div>
                        <p className="text-charcoal-500 text-sm">{service.title} Photo</p>
                        <p className="text-charcoal-400 text-xs mt-1">Coming Soon</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-terracotta-400 font-semibold text-sm uppercase tracking-wider mb-4">How We Work</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Our Simple Process
            </h2>
            <p className="text-charcoal-300 text-lg max-w-2xl mx-auto">
              No stress, no confusion. Just a straightforward path from your vision to reality.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div key={index} className="relative">
                {/* Connector line */}
                {index < process.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-terracotta-500 to-transparent"></div>
                )}
                
                <div className="bg-charcoal-900/50 backdrop-blur-sm border border-charcoal-800 rounded-2xl p-8 h-full">
                  <span className="text-5xl font-display font-bold text-terracotta-500/30">{item.step}</span>
                  <h3 className="text-xl font-display font-semibold text-white mt-4 mb-3">{item.title}</h3>
                  <p className="text-charcoal-400 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-24 bg-sand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-terracotta-500 font-semibold text-sm uppercase tracking-wider mb-4">Where We Work</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-950 mb-6">
              Proudly Serving San Antonio & Beyond
            </h2>
            <p className="text-charcoal-600 text-lg max-w-2xl mx-auto">
              From downtown to the suburbs, we bring Texas craftsmanship to communities across South Texas.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {[
              'San Antonio',
              'Stone Oak',
              'Alamo Heights',
              'Helotes',
              'Boerne',
              'New Braunfels',
              'Schertz',
              'Cibolo',
              'Converse',
              'Leon Valley',
              'Shavano Park',
              'Hollywood Park',
            ].map((area) => (
              <span
                key={area}
                className="px-5 py-2 bg-white border border-sand-200 rounded-full text-charcoal-700 font-medium"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-terracotta-600 via-terracotta-500 to-terracotta-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-white/90 text-lg mb-10">
            Tell us about your project and get a free, no-obligation quote. 
            Your dream space is just a conversation away.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-white text-terracotta-600 rounded-xl font-semibold text-lg hover:bg-cream-50 transition-colors shadow-lg"
            >
              Request Free Quote
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors"
            >
              View Our Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
