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
              <div className="bg-white rounded-2xl shadow-strong p-8 transform rotate-3 hover:rotate-0 transition-transform duration-500">
                <div className="space-y-6">
                  {/* Mock app interface */}
                  <div className="flex items-center justify-between">
                    <div className="w-20 h-8 bg-gradient-to-r from-primary-500 to-secondary-600 rounded-lg"></div>
                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary-50 p-4 rounded-lg">
                      <div className="w-8 h-8 bg-primary-500 rounded-lg mb-2"></div>
                      <div className="h-3 bg-primary-200 rounded w-full"></div>
                    </div>
                    <div className="bg-secondary-50 p-4 rounded-lg">
                      <div className="w-8 h-8 bg-secondary-500 rounded-lg mb-2"></div>
                      <div className="h-3 bg-secondary-200 rounded w-full"></div>
                    </div>
                  </div>
                  
                  <div className="bg-success-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-4 h-4 bg-success-500 rounded-full"></div>
                      <div className="h-3 bg-success-200 rounded flex-1"></div>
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