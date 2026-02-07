import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about TC Construction Solutions LLC, led by CEO Telly Colón. Discover our Texas roots, commitment to quality, and passion for building dreams in San Antonio.',
};

export default function AboutPage() {
  const values = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
      title: 'Integrity First',
      description: 'We do what we say and say what we do. Honest estimates, transparent communication, and no hidden surprises.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      title: 'Community Focused',
      description: 'San Antonio is home. We build relationships as strong as our foundations, supporting local families and businesses.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      title: 'Quality Craftsmanship',
      description: 'Excellence is not negotiable. Every nail, every joint, every finish reflects our commitment to superior quality.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      title: 'Solutions Driven',
      description: 'Problems don\'t stop us — they inspire us. We find creative, practical solutions to make your vision reality.',
    },
  ];

  const timeline = [
    {
      year: 'The Beginning',
      title: 'A Dream Takes Shape',
      description: 'Telly Colón started in the construction industry with a simple belief: every client deserves to be treated like family.',
    },
    {
      year: 'Growth',
      title: 'Building Reputation',
      description: 'Word spread throughout San Antonio. Referrals became our biggest source of business — a testament to our work ethic.',
    },
    {
      year: 'TC Solutions',
      title: 'Company Founded',
      description: 'TC Construction Solutions LLC was officially established, formalizing our commitment to excellence in construction.',
    },
    {
      year: 'Today',
      title: '500+ Projects Strong',
      description: 'With 630+ LinkedIn followers and hundreds of completed projects, we continue to grow while maintaining our personal touch.',
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-charcoal-950 hero-pattern overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-terracotta-400 font-semibold text-sm uppercase tracking-wider mb-4">About Us</p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
              Texas Built,<br />
              <span className="text-terracotta-400">Family Driven</span>
            </h1>
            <p className="text-xl text-charcoal-300 leading-relaxed">
              More than just a construction company — we&apos;re neighbors, partners, and problem-solvers 
              committed to building a better San Antonio, one project at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Telly's Story Section */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Image Placeholder */}
            <div className="relative order-2 lg:order-1">
              <div className="aspect-[4/5] bg-gradient-to-br from-sand-200 to-sand-300 rounded-2xl overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-24 h-24 bg-terracotta-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-terracotta-600 font-display font-bold text-3xl">TC</span>
                    </div>
                    <p className="text-charcoal-500 text-sm">Telly Colón, CEO</p>
                    <p className="text-charcoal-400 text-xs mt-1">Photo Coming Soon</p>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-terracotta-500/20 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-terracotta-600/20 rounded-2xl -z-10"></div>
            </div>

            {/* Story Content */}
            <div className="order-1 lg:order-2">
              <p className="text-terracotta-500 font-semibold text-sm uppercase tracking-wider mb-4">Meet Our Founder</p>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-950 mb-6">
                Telly Colón&apos;s Vision
              </h2>
              
              <div className="space-y-4 text-charcoal-700 leading-relaxed">
                <p>
                  Growing up in Texas, Telly Colón learned early that a handshake means something. 
                  That lesson — combined with a natural talent for construction and an unwavering 
                  work ethic — became the foundation of TC Construction Solutions.
                </p>
                <p>
                  &ldquo;I started this company because I saw too many homeowners and businesses 
                  frustrated by contractors who over-promised and under-delivered,&rdquo; Telly explains. 
                  &ldquo;I wanted to build something different — a company where clients feel 
                  like family and where &apos;we&apos;ll get it done&apos; actually means something.&rdquo;
                </p>
                <p>
                  Today, with over 15 years of experience and hundreds of successful projects across 
                  San Antonio, that vision has become reality. From kitchen renovations to commercial 
                  build-outs, TC Construction Solutions brings the same level of care, communication, 
                  and craftsmanship to every job.
                </p>
              </div>

              <div className="mt-8 flex items-center space-x-6">
                <a
                  href="https://www.linkedin.com/company/tc-construction-solutions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-terracotta-600 font-semibold hover:text-terracotta-700 transition-colors"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                  <span>Connect on LinkedIn</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-charcoal-900/50 backdrop-blur-sm border border-charcoal-800 rounded-2xl p-10">
              <div className="w-14 h-14 bg-terracotta-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">Our Vision</h3>
              <p className="text-charcoal-300 leading-relaxed">
                To be San Antonio&apos;s most trusted name in construction — known not just for 
                the quality of our work, but for the relationships we build and the communities 
                we strengthen along the way.
              </p>
            </div>

            <div className="bg-charcoal-900/50 backdrop-blur-sm border border-charcoal-800 rounded-2xl p-10">
              <div className="w-14 h-14 bg-terracotta-500 rounded-xl flex items-center justify-center mb-6">
                <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">Our Mission</h3>
              <p className="text-charcoal-300 leading-relaxed">
                To deliver construction solutions that exceed expectations while treating every 
                client like family. We combine Texas craftsmanship with modern techniques to 
                transform spaces and build dreams.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-terracotta-500 font-semibold text-sm uppercase tracking-wider mb-4">Our Foundation</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-charcoal-950 mb-6">
              Values That Build Trust
            </h2>
            <p className="text-charcoal-600 text-lg max-w-2xl mx-auto">
              These aren&apos;t just words on a wall — they&apos;re the principles that guide 
              every decision we make and every project we take on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-sand-200 text-center"
              >
                <div className="w-16 h-16 bg-terracotta-100 rounded-2xl flex items-center justify-center text-terracotta-600 mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display font-semibold text-charcoal-900 mb-3">{value.title}</h3>
                <p className="text-charcoal-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-24 bg-sand-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-terracotta-500 font-semibold text-sm uppercase tracking-wider mb-4">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-charcoal-950 mb-6">
              Built One Project at a Time
            </h2>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-terracotta-200 transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div key={index} className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-terracotta-500 rounded-full transform -translate-x-1/2 border-4 border-cream-50"></div>
                  
                  {/* Content */}
                  <div className={`ml-16 md:ml-0 md:w-1/2 ${index % 2 === 0 ? 'md:pr-16' : 'md:pl-16'}`}>
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-sand-200">
                      <span className="inline-block px-3 py-1 bg-terracotta-100 text-terracotta-600 text-sm font-semibold rounded-full mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-display font-semibold text-charcoal-900 mb-2">{item.title}</h3>
                      <p className="text-charcoal-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-terracotta-600 via-terracotta-500 to-terracotta-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-white mb-6">
            Ready to Join the TC Family?
          </h2>
          <p className="text-white/90 text-lg mb-10">
            Let&apos;s discuss your next project and show you why so many San Antonio families 
            trust TC Construction Solutions.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-terracotta-600 rounded-xl font-semibold text-lg hover:bg-cream-50 transition-colors shadow-lg"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
