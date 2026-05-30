import '../index.css'


export default function Navbar() {
  return (
    <>
      <header className="fixed top-0 left-0 z-50 w-full bg-gray-100/70 backdrop-blur-md border-b border-gray-100 shadow-[0_1px_2px_rgba(0,0,0,0.08)]">
        
        <div className="container flex justify-between items-center h-12 mx-auto px-6">
          
          {/* Logo */}
          <a href="#" className="flex items-center">
            <h1 className="text-2xl font-bold tracking-tight text-blue-600 my-0">
              Inked.
            </h1>
          </a>

          {/* Navigation Links */}
          <ul className="flex space-x-5 text-sm font-medium text-gray-700">
            <li>
              <a
                href="#"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                Home
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                About
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                Explore
              </a>
            </li>

            <li>
              <a
                href="#"
                className="hover:text-blue-600 transition-colors duration-200"
              >
                Help
              </a>
            </li>
          </ul>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            
            <button className="px-3 py-1 font-semibold text-sm rounded-full text-gray-700 hover:bg-gray-200 transition duration-200">
              Login
            </button>

            <button className="px-4 py-1 text-sm font-semibold rounded-full bg-blue-600 text-white hover:bg-blue-700 transition duration-200">
              Sign Up
            </button>

          </div>
        </div>
      </header>
    </>
  );
}
   
  
