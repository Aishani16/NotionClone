import '../index.css'

export default function Hero() {
  const features = [
    "✨ AI-assisted writing",
    "🚀 Seamless Publishing",
    "🔒 Enterprise security",
    "📊 Audience Growth",
  ];

  return (
    <section className="relative w-full min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-25">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT CONTENT */}
          <div className="order-2 lg:order-1">
            
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              Powered by AI
            </div>

            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Write What
              <br />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                Matters
              </span>
              <br />
              Effortlessly
            </h1>

            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              For Creators, Thinkers and Storytellers... </p>

            {/* FEATURES */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 text-gray-700"
                >
                  <span>{feature}</span>
                </div>
              ))}
            </div>

            {/* BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200">
                Get Started 
              </button>

              <button className="px-8 py-4 border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold rounded-lg transition-colors duration-200">
                Explore More
              </button>

            </div>

            {/* USERS */}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              
              <div className="flex -space-x-2">
                {[50, 51, 52].map((num) => (
                  <img
                    key={num}
                    src={`https://picsum.photos/200?random=${num}`}
                    alt="Customer"
                    className="w-8 h-8 rounded-full ring-2 ring-white"
                  />
                ))}
              </div>

              <span>Join 120+ happy users</span>

            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="order-1 lg:order-2 relative">
            
            <div className="relative">

              {/* Glow */}
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-2xl opacity-20"></div>

              {/* Main Card */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-6">
                
                {/* Browser dots */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>

                {/* Image */}
                <img
                  src="https://picsum.photos/600/400?random=101"
                  alt="Dashboard Preview"
                  className="w-full rounded-lg"
                />
              </div>
            </div>

            {/* Floating Card 1 */}
            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
              
              <div className="flex items-center gap-3">
                
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <span className="text-green-600 text-lg">
                    📈
                  </span>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    Reader Engagement
                  </p>

                  <p className="text-xs text-gray-500">
                    +51% this month
                  </p>
                </div>

              </div>
            </div>

            {/* Floating Card 2 */}
            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
              
              <div className="flex items-center gap-3">
                
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <span className="text-blue-600 text-lg">
                    👥
                  </span>
                </div>

                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    New Users
                  </p>

                  <p className="text-xs text-gray-500">
                    +21 today
                  </p>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}