import Link from 'next/link';

export default function Home() {
  const services = [
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
      title: 'Home Improvement',
      description: 'Transform your living space with our comprehensive home improvement solutions tailored to your lifestyle.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      title: 'Renovations',
      description: 'Breathe new life into your property with expert renovations that blend modern comfort with timeless design.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
        </svg>
      ),
      title: 'Construction Solutions',
      description: 'From concept to completion, we provide end-to-end construction solutions for projects of any scale.',
    },
    {
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      ),
      title: 'Remodeling',
      description: 'Kitchen, bathroom, or whole-home remodeling that adds value and enhances your daily living experience.',
    },
  ];

  const stats = [
    { number: '15+', label: 'Years Experience' },
    { number: '500+', label: 'Projects Completed' },
    { number: '100%', label: 'Client Satisfaction' },
    { number: '630+', label: 'LinkedIn Followers' },
  ];

  const testimonials = [
    {
      quote: "TC Construction transformed our outdated kitchen into a modern masterpiece. Telly and his team were professional, on time, and exceeded our expectations.",
      author: "Maria R.",
      role: "Homeowner, Stone Oak",
    },
    {
      quote: "Finding a contractor you can trust is hard. TC Construction made our renovation stress-free. They treat your home like it's their own.",
      author: "James & Linda K.",
      role: "Homeowners, Alamo Heights",
    },
    {
      quote: "The commercial build-out for our office was completed ahead of schedule. Exceptional quality and attention to detail. Highly recommend!",
      author: "David M.",
      role: "Business Owner, Downtown SA",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center hero-pattern overflow-hidden">
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-terracotta-600/10 rounded-full blur-3xl"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* Badge */}
          <div className="inline-flex items-center space-x-2 bg-charcoal-800/50 backdrop-blur-sm border border-charcoal-700 rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-terracotta-500 rounded-full animate-pulse"></span>
            <span className="text-charcoal-300 text-sm">San Antonio&apos;s Trusted Construction Partner</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-tight mb-6 animate-fade-in-up">
            Building Dreams,<br />
            <span className="gradient-text">Delivering Solutions</span>
          </h1>
          
          <p className="text-lg sm:text-xl text-charcoal-300 max-w-2xl mx-auto mb-10 animate-fade-in-up animate-delay-100">
            From residential renovations to commercial construction, we bring Texas craftsmanship 
            and family values to every project in San Antonio and beyond.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animate-delay-200">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white rounded-xl font-semibold text-lg hover:from-terracotta-600 hover:to-terracotta-700 transition-all duration-300 shadow-warm hover:shadow-warm-lg transform hover:-translate-y-1"
            >
              Get Your Free Quote
            </Link>
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-4 bg-charcoal-800 border border-charcoal-700 text-white rounded-xl font-semibold text-lg hover:bg-charcoal-700 transition-all duration-300"
            >
              View Our Work
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-up animate-delay-300">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <p className="text-3xl sm:text-4xl font-display font-bold text-terracotta-400">{stat.number}</p>
                <p className="text-charcoal-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-charcoal-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-terracotta-500 font-semibold text-sm uppercase tracking-wider mb-4">What We Do</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-charcoal-950 mb-6">
              Construction Solutions<br />That Work for You
            </h2>
            <p className="text-charcoal-600 text-lg max-w-2xl mx-auto">
              We don&apos;t just build — we solve problems. Every project begins with understanding your needs
              and ends with exceeding your expectations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-sand-200 hover:border-terracotta-200"
              >
                <div className="w-14 h-14 bg-terracotta-100 rounded-xl flex items-center justify-center text-terracotta-600 group-hover:bg-terracotta-500 group-hover:text-white transition-colors duration-300 mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-display font-semibold text-charcoal-900 mb-3">{service.title}</h3>
                <p className="text-charcoal-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 text-terracotta-600 font-semibold hover:text-terracotta-700 transition-colors"
            >
              <span>View All Services</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-24 bg-charcoal-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-terracotta-400 font-semibold text-sm uppercase tracking-wider mb-4">Why TC Construction</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
                Texas Roots,<br />
                <span className="text-terracotta-400">World-Class Results</span>
              </h2>
              <p className="text-charcoal-300 text-lg mb-8 leading-relaxed">
                Led by Telly Colón, TC Construction Solutions brings together deep San Antonio roots 
                with a commitment to excellence that sets us apart. We&apos;re not just contractors — 
                we&apos;re your neighbors, building a better community one project at a time.
              </p>

              <div className="space-y-6">
                {[
                  { title: 'Local & Family-Owned', desc: 'Proudly serving San Antonio and South Texas communities' },
                  { title: 'Quality Craftsmanship', desc: 'Every detail matters, every finish is flawless' },
                  { title: 'Transparent Communication', desc: 'No surprises — just honest updates every step of the way' },
                  { title: 'On-Time Delivery', desc: 'We respect your time and stick to our commitments' },
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-6 h-6 bg-terracotta-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="text-white font-semibold">{item.title}</h4>
                      <p className="text-charcoal-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link
                  href="/about"
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-terracotta-500 text-white rounded-lg font-semibold hover:bg-terracotta-600 transition-colors"
                >
                  <span>Learn Our Story</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Image Placeholder */}
            <div className="relative">
              <div className="aspect-[4/5] bg-gradient-to-br from-charcoal-800 to-charcoal-900 rounded-2xl overflow-hidden border border-charcoal-800">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 bg-terracotta-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-10 h-10 text-terracotta-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-charcoal-500 text-sm">Team Photo Coming Soon</p>
                  </div>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-terracotta-500/20 rounded-2xl -z-10"></div>
              <div className="absolute -top-6 -right-6 w-24 h-24 bg-terracotta-600/20 rounded-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-sand-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-terracotta-500 font-semibold text-sm uppercase tracking-wider mb-4">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-charcoal-950 mb-6">
              What Our Clients Say
            </h2>
            <p className="text-charcoal-600 text-lg max-w-2xl mx-auto">
              Don&apos;t just take our word for it — hear from the families and businesses 
              who&apos;ve trusted us with their construction projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-sm border border-sand-200 relative"
              >
                <div className="absolute -top-4 left-8">
                  <span className="text-6xl text-terracotta-200 font-serif">&ldquo;</span>
                </div>
                <p className="text-charcoal-700 leading-relaxed mb-6 pt-4">{testimonial.quote}</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-terracotta-100 rounded-full flex items-center justify-center">
                    <span className="text-terracotta-600 font-semibold">{testimonial.author.charAt(0)}</span>
                  </div>
                  <div>
                    <p className="text-charcoal-900 font-semibold">{testimonial.author}</p>
                    <p className="text-charcoal-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-terracotta-600 via-terracotta-500 to-terracotta-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            Let&apos;s discuss your vision and bring it to life. Get a free, no-obligation quote 
            from San Antonio&apos;s trusted construction team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-4 bg-white text-terracotta-600 rounded-xl font-semibold text-lg hover:bg-cream-50 transition-colors shadow-lg"
            >
              Request Free Quote
            </Link>
            <a
              href="tel:+12105551234"
              className="w-full sm:w-auto px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-semibold text-lg hover:bg-white/10 transition-colors flex items-center justify-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Call Us Today</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
