import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Our Projects',
  description: 'Browse our portfolio of completed construction projects in San Antonio. From home renovations to commercial build-outs, see the quality craftsmanship of TC Construction Solutions.',
};

export default function ProjectsPage() {
  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'kitchen', label: 'Kitchen' },
    { id: 'bathroom', label: 'Bathroom' },
    { id: 'renovation', label: 'Renovation' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'exterior', label: 'Exterior' },
  ];

  const projects = [
    {
      id: 1,
      title: 'Modern Kitchen Transformation',
      category: 'kitchen',
      location: 'Stone Oak, San Antonio',
      description: 'Complete kitchen remodel featuring custom cabinetry, quartz countertops, and modern fixtures.',
    },
    {
      id: 2,
      title: 'Spa-Like Master Bath',
      category: 'bathroom',
      location: 'Alamo Heights, San Antonio',
      description: 'Luxury bathroom renovation with walk-in shower, freestanding tub, and heated floors.',
    },
    {
      id: 3,
      title: 'Whole Home Renovation',
      category: 'renovation',
      location: 'Terrell Hills, San Antonio',
      description: '1960s ranch home completely updated with open floor plan and modern finishes throughout.',
    },
    {
      id: 4,
      title: 'Restaurant Build-Out',
      category: 'commercial',
      location: 'Downtown San Antonio',
      description: 'Full commercial kitchen and dining space build-out for new Tex-Mex restaurant.',
    },
    {
      id: 5,
      title: 'Outdoor Living Space',
      category: 'exterior',
      location: 'Helotes, TX',
      description: 'Custom patio cover, outdoor kitchen, and fire pit area for year-round entertaining.',
    },
    {
      id: 6,
      title: 'Gourmet Kitchen Upgrade',
      category: 'kitchen',
      location: 'Shavano Park, San Antonio',
      description: 'High-end kitchen featuring professional appliances and custom island with seating.',
    },
    {
      id: 7,
      title: 'Guest Bathroom Remodel',
      category: 'bathroom',
      location: 'Hollywood Park, San Antonio',
      description: 'Stylish guest bath update with new vanity, tile work, and modern lighting.',
    },
    {
      id: 8,
      title: 'Office Space Renovation',
      category: 'commercial',
      location: 'Medical Center, San Antonio',
      description: 'Complete office build-out with private offices, conference room, and reception area.',
    },
    {
      id: 9,
      title: 'Garage Conversion',
      category: 'renovation',
      location: 'Converse, TX',
      description: 'Two-car garage transformed into a beautiful mother-in-law suite with full amenities.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-charcoal-950 hero-pattern overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-terracotta-400 font-semibold text-sm uppercase tracking-wider mb-4">Our Portfolio</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Projects That<br />
              <span className="text-terracotta-400">Speak for Themselves</span>
            </h1>
            <p className="text-xl text-charcoal-300 leading-relaxed">
              Every project tells a story. Browse our portfolio to see how we&apos;ve transformed 
              spaces and exceeded expectations for families and businesses across San Antonio.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-cream-50 border-b border-sand-200 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`px-5 py-2 rounded-full font-medium text-sm transition-colors ${
                  category.id === 'all'
                    ? 'bg-terracotta-500 text-white'
                    : 'bg-white border border-sand-200 text-charcoal-600 hover:border-terracotta-300 hover:text-terracotta-600'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-sand-200 hover:shadow-xl transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-sand-200 to-sand-300 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center p-6">
                      <div className="w-16 h-16 bg-terracotta-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                        <svg className="w-8 h-8 text-terracotta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <p className="text-charcoal-500 text-sm">Project Photo</p>
                      <p className="text-charcoal-400 text-xs">Coming Soon</p>
                    </div>
                  </div>
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <span className="text-white font-semibold">View Project →</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="inline-block px-3 py-1 bg-terracotta-100 text-terracotta-600 text-xs font-semibold rounded-full capitalize mb-3">
                    {project.category}
                  </span>
                  <h3 className="text-xl font-display font-semibold text-charcoal-900 mb-2 group-hover:text-terracotta-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-charcoal-500 text-sm mb-3 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {project.location}
                  </p>
                  <p className="text-charcoal-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Placeholder */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-charcoal-900 text-white rounded-lg font-semibold hover:bg-charcoal-800 transition-colors">
              Load More Projects
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-charcoal-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Projects Completed' },
              { number: '15+', label: 'Years Experience' },
              { number: '98%', label: 'On-Time Delivery' },
              { number: '100%', label: 'Client Satisfaction' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-4xl sm:text-5xl font-display font-bold text-terracotta-400">{stat.number}</p>
                <p className="text-charcoal-400 mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Testimonial */}
      <section className="py-24 bg-sand-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <span className="text-6xl text-terracotta-300">&ldquo;</span>
          </div>
          <blockquote className="text-2xl sm:text-3xl font-display text-charcoal-900 leading-relaxed mb-8">
            The transformation of our home was beyond what we imagined. 
            TC Construction didn&apos;t just renovate our kitchen — they understood 
            how our family lives and designed around that.
          </blockquote>
          <div className="flex items-center justify-center space-x-4">
            <div className="w-16 h-16 bg-terracotta-100 rounded-full flex items-center justify-center">
              <span className="text-terracotta-600 font-semibold text-xl">S</span>
            </div>
            <div className="text-left">
              <p className="text-charcoal-900 font-semibold">The Sanchez Family</p>
              <p className="text-charcoal-500 text-sm">Kitchen & Living Room Renovation, Stone Oak</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-terracotta-600 via-terracotta-500 to-terracotta-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
            Your Project Could Be Next
          </h2>
          <p className="text-white/90 text-lg mb-10">
            Let&apos;s discuss your vision and add your dream project to our portfolio. 
            Get started with a free consultation today.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-terracotta-600 rounded-xl font-semibold text-lg hover:bg-cream-50 transition-colors shadow-lg"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </>
  );
}
