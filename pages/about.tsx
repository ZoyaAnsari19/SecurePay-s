import Head from 'next/head'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Image from 'next/image'

export default function About() {
  return (
    <>
      <Head>
        <title>About Us - SecurePays</title>
        <meta name="description" content="Learn about SecurePays, our mission, vision, and the team behind the platform." />
      </Head>
      
      <div className="min-h-screen">
        <Header />
        
        <main className="pt-20">
          {/* Hero Section */}
          <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-secondary-50">
            <div className="container-custom">
              <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 mb-6">
                  About SecurePays
                </h1>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  We are revolutionizing the digital payment landscape with our state-of-the-art 
                  B2B platform, empowering businesses to achieve financial independence through 
                  innovative solutions.
                </p>
              </div>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
                      Our Mission
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">
                      To provide a comprehensive, user-friendly digital platform that enables 
                      businesses of all sizes to process payments efficiently with a 99% success 
                      ratio while maintaining the highest standards of security and reliability.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      We believe in democratizing financial services and making advanced payment 
                      technology accessible to everyone, from individual retailers to large enterprises.
                    </p>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="w-full h-80 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                      <p className="text-primary-600 font-medium">Mission Illustration</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-16">
                <div className="relative lg:order-1">
                  <div className="w-full h-80 bg-gradient-to-br from-secondary-100 to-accent-100 rounded-2xl flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-secondary-500 to-accent-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <p className="text-secondary-600 font-medium">Vision Illustration</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-8 lg:order-2">
                  <div>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
                      Our Vision
                    </h2>
                    <p className="text-lg text-gray-600 leading-relaxed mb-6">
                      To become the leading B2B digital payment platform globally, fostering 
                      financial inclusion and empowering millions of entrepreneurs to build 
                      sustainable businesses with minimal capital investment.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed">
                      We envision a future where every business owner has access to cutting-edge 
                      financial technology, regardless of their size or location.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Values */}
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
                  Our Values
                </h2>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  These core values guide everything we do and shape our commitment to our customers.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Value 1 */}
                <div className="card text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-xl text-white mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                    Security First
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We prioritize the security of every transaction with advanced encryption 
                    and fraud detection systems.
                  </p>
                </div>

                {/* Value 2 */}
                <div className="card text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-500 to-accent-600 rounded-xl text-white mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                    Innovation
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    We continuously innovate with AI-powered solutions to provide the fastest 
                    and most reliable payment experience.
                  </p>
                </div>

                {/* Value 3 */}
                <div className="card text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-success-500 to-success-600 rounded-xl text-white mb-6">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-4">
                    Customer Success
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our success is measured by our customers' success. We provide 24/7 support 
                    and personalized service.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Stats */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
                  Our Impact
                </h2>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Numbers that showcase our commitment to excellence and growth.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">99%</div>
                  <div className="text-lg font-medium text-gray-900 mb-2">Success Rate</div>
                  <div className="text-gray-600">Transaction success across all platforms</div>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-secondary-600 mb-2">50K+</div>
                  <div className="text-lg font-medium text-gray-900 mb-2">Active Users</div>
                  <div className="text-gray-600">Businesses trusting our platform</div>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-accent-600 mb-2">₹100Cr+</div>
                  <div className="text-lg font-medium text-gray-900 mb-2">Processed</div>
                  <div className="text-gray-600">Total transaction value</div>
                </div>
                
                <div className="text-center">
                  <div className="text-4xl md:text-5xl font-bold text-success-600 mb-2">24/7</div>
                  <div className="text-lg font-medium text-gray-900 mb-2">Support</div>
                  <div className="text-gray-600">Round-the-clock customer service</div>
                </div>
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="section-padding bg-gray-50">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-6">
                  Leadership Team
                </h2>
                <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                  Meet the experienced professionals driving innovation at SecurePays.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {/* Team Member 1 */}
                <div className="card text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-secondary-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">RS</span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                    Rajesh Sharma
                  </h3>
                  <p className="text-primary-600 font-medium mb-4">Chief Executive Officer</p>
                  <p className="text-gray-600 leading-relaxed">
                    15+ years of experience in fintech and digital payments. Previously led 
                    product teams at major financial institutions across India and Southeast Asia.
                  </p>
                </div>

                {/* Team Member 2 */}
                <div className="card text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-secondary-500 to-accent-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">PK</span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                    Priya Kumar
                  </h3>
                  <p className="text-primary-600 font-medium mb-4">Chief Technology Officer</p>
                  <p className="text-gray-600 leading-relaxed">
                    Expert in AI and machine learning with 12+ years in building scalable 
                    payment platforms and security systems for enterprise clients.
                  </p>
                </div>

                {/* Team Member 3 */}
                <div className="card text-center">
                  <div className="w-24 h-24 bg-gradient-to-br from-accent-500 to-success-600 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">AG</span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-gray-900 mb-2">
                    Amit Gupta
                  </h3>
                  <p className="text-primary-600 font-medium mb-4">Chief Operations Officer</p>
                  <p className="text-gray-600 leading-relaxed">
                    Operations specialist with 10+ years in scaling business processes and 
                    ensuring operational excellence in high-growth fintech companies.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600 text-white">
            <div className="container-custom">
              <div className="text-center max-w-3xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">
                  Ready to Transform Your Business?
                </h2>
                <p className="text-lg md:text-xl text-primary-100 mb-8">
                  Join thousands of businesses who have already transformed their payment 
                  processes with SecurePays.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a
                    href="https://b2b.snkmultiservices.in/signup"
                    className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Get Started Today
                  </a>
                  <a
                    href="/contact"
                    className="border-2 border-white text-white hover:bg-white hover:text-primary-600 font-medium py-3 px-8 rounded-lg transition-colors duration-200 inline-flex items-center justify-center"
                  >
                    Contact Us
                  </a>
                </div>
              </div>
            </div>
          </section>
        </main>
        
        <Footer />
      </div>
    </>
  )
}