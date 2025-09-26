import Link from 'next/link'
import Image from 'next/image'

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-20">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-gray-900 leading-tight">
                Enjoy a better{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-secondary-600">
                  payment experience
                </span>{' '}
                with us
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                Become a part of the fastest growing network of Independent Business 
                Owners and become financially independent with our state-of-the-art 
                B2B Digital Platform.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="https://b2b.snkmultiservices.in/signup"
                className="btn-primary text-lg px-8 py-4 inline-flex items-center justify-center"
                target="_blank"
                rel="noopener noreferrer"
              >
                Sign up now
                <svg 
                  className="ml-2 w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <button className="btn-secondary text-lg px-8 py-4">
                Learn more
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-primary-600">99%</div>
                <div className="text-sm text-gray-600">Success Ratio</div>
              </div>
              <div className="text-center">
                <div className="text-2xl md:text-3xl font-bold text-secondary-600">24/7</div>
                <div className="text-sm text-gray-600">Support</div>
              </div>
              <div className="text-center md:col-span-1 col-span-2">
                <div className="text-2xl md:text-3xl font-bold text-accent-600">Zero</div>
                <div className="text-sm text-gray-600">Working Capital</div>
              </div>
            </div>
          </div>

          {/* Image/Illustration */}
          <div className="relative">
            <div className="relative z-10">
              <div className="bg-white rounded-2xl shadow-strong p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500 border border-gray-100">
                <div className="space-y-6">
                  {/* Mock app interface */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg flex items-center justify-center shadow-sm">
                        <span className="text-white text-xs font-bold">SP</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-800">SecurePays Dashboard</span>
                    </div>
                    <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center hover:bg-gray-300 transition-colors cursor-pointer">
                      <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-success-400 rounded-full animate-pulse"></div>
                      <div className="flex-1">
                        <div className="text-xs text-success-600 font-medium mb-1">System Status: Online</div>
                        <div className="h-2 bg-success-200 rounded-full overflow-hidden">
                          <div className="h-full bg-success-400 rounded-full w-full transition-all duration-1000"></div>
                        </div>
                      </div>
                      <span className="text-xs text-success-600 font-medium">100%</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-primary-400 rounded-full"></div>
                      <div className="flex-1">
                        <div className="text-xs text-primary-600 font-medium mb-1">Active Transactions: Processing</div>
                        <div className="h-2 bg-primary-200 rounded-full overflow-hidden">
                          <div className="h-full bg-primary-400 rounded-full w-3/4 transition-all duration-1000"></div>
                        </div>
                      </div>
                      <span className="text-xs text-primary-600 font-medium">75%</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-3 h-3 bg-accent-400 rounded-full"></div>
                      <div className="flex-1">
                        <div className="text-xs text-accent-600 font-medium mb-1">API Response: Fast</div>
                        <div className="h-2 bg-accent-200 rounded-full overflow-hidden">
                          <div className="h-full bg-accent-400 rounded-full w-5/6 transition-all duration-1000"></div>
                        </div>
                      </div>
                      <span className="text-xs text-accent-600 font-medium">85ms</span>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-primary-50 p-4 rounded-lg group hover:bg-primary-100 transition-colors duration-200 cursor-pointer border border-primary-100">
                      <div className="w-8 h-8 bg-primary-500 rounded-lg mb-3 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                        </svg>
                      </div>
                      <h3 className="text-sm font-semibold text-primary-800 mb-1">Quick Payments</h3>
                      <p className="text-xs text-primary-600 mb-2">₹1,24,500 processed today</p>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-primary-600">Success Rate</span>
                        <span className="text-primary-800 font-semibold">99.2%</span>
                      </div>
                      <div className="h-2 bg-primary-200 rounded-full overflow-hidden">
                        <div className="h-full bg-primary-400 rounded-full w-[99.2%] transition-all duration-1000"></div>
                      </div>
                    </div>
                    <div className="bg-secondary-50 p-4 rounded-lg group hover:bg-secondary-100 transition-colors duration-200 cursor-pointer border border-secondary-100">
                      <div className="w-8 h-8 bg-secondary-500 rounded-lg mb-3 flex items-center justify-center shadow-sm">
                        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <h3 className="text-sm font-semibold text-secondary-800 mb-1">Real-time Analytics</h3>
                      <p className="text-xs text-secondary-600 mb-2">2,450 active users online</p>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-secondary-600">Live Activity</span>
                        <span className="text-secondary-800 font-semibold">78%</span>
                      </div>
                      <div className="h-2 bg-secondary-200 rounded-full overflow-hidden">
                        <div className="h-full bg-secondary-400 rounded-full w-[78%] transition-all duration-1000"></div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-success-50 p-4 rounded-lg group hover:bg-success-100 transition-colors duration-200 cursor-pointer border border-success-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 bg-success-500 rounded-full flex items-center justify-center">
                          <svg className="w-2 h-2 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-sm font-semibold text-success-800">Overall System Health</span>
                      </div>
                      <span className="text-xs text-success-600 font-bold">Excellent</span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs mb-2">
                      <div className="text-success-600">
                        <span className="font-medium">Uptime:</span> 99.98%
                      </div>
                      <div className="text-success-600">
                        <span className="font-medium">Response:</span> 45ms
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-success-600">System Performance</span>
                      <span className="text-success-800 font-semibold">100%</span>
                    </div>
                    <div className="h-2 bg-success-200 rounded-full overflow-hidden">
                      <div className="h-full bg-success-400 rounded-full w-full transition-all duration-1000"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Background decorations */}
            <div className="absolute top-0 left-0 w-full h-full">
              <div className="absolute top-10 left-10 w-20 h-20 bg-primary-100 rounded-full opacity-50"></div>
              <div className="absolute bottom-10 right-10 w-32 h-32 bg-secondary-100 rounded-full opacity-30"></div>
              <div className="absolute top-1/2 left-0 w-16 h-16 bg-accent-100 rounded-full opacity-40"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="flex flex-col items-center space-y-2 text-gray-400">
          <span className="text-sm">Scroll down</span>
          <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-300 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}