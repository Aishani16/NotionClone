import "../index.css";

import Navbar from "../Components/Navbar.jsx";
import Hero from "../Components/Hero.jsx";
import Feature from "../Components/Feature.jsx";

function Home() {
  return (
    <>
      <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#d7f1f6] via-white to-[#eefcff]">

        {/* Blob 1 */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-300 opacity-20 blur-3xl rounded-full pointer-events-none"></div>

        {/* Blob 2 */}
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-200 opacity-20 blur-3xl rounded-full pointer-events-none"></div>

        {/* Navbar */}
        <Navbar />
    
        {/* Hero */}
        <Hero />

        {/* Feature */}
        <Feature />
      </div>
    </>
  );
}


export default Home
