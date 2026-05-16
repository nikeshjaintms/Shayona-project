import { Users, Globe, Building2, TrendingUp, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Button } from '../components/ui/Button';

export default function Products() {
  const brandLogos = Array(20).fill('LOGO'); // Placeholders for brand gride
  
  return (
    <div className="min-h-screen pt-20 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#2a59a3] to-[#4076c8] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0 text-white">
           <div className="flex flex-col lg:flex-row items-center relative h-full">
             <div className="lg:w-1/2 space-y-6 lg:py-24 relative z-10 w-full mb-12 lg:mb-0">
               <h1 className="text-4xl lg:text-5xl font-bold tracking-tight uppercase">
                 Our <span className="text-blue-200">Clients</span>
               </h1>
               <p className="text-blue-100 max-w-md text-sm leading-relaxed">
                 We are proud to be the trusted partner for leading brands across the globe. Their trust inspires us to deliver excellence in every creation.
               </p>
               <Button variant="primary" className="bg-[#3498db] text-white rounded-sm mt-4">Explore Our Work</Button>
             </div>
             
             {/* Right bottles graphic overlap */}
             <div className="lg:w-1/2 relative h-[300px] lg:h-[500px] w-full flex items-center justify-center lg:justify-end">
                <div className="absolute right-0 bottom-0 h-full w-[120%] z-0 flex items-end">
                  {/* REPLACE IMAGE HERE: Premium decorative bottles (Hero Image) */}
                  <img 
                     src="https://images.unsplash.com/photo-1583445013765-46c20c4a6772?auto=format&fit=crop&w=800&q=80" 
                     alt="Premium decorative bottles" 
                     className="object-cover h-[450px] mix-blend-luminosity brightness-110 mask-image-bottom drop-shadow-2xl"
                  />
                </div>
                {/* Floating "Logos" abstraction */}
                <div className="absolute top-10 right-20 w-24 h-24 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center z-10">
                   <div className="text-xs font-bold tracking-wider">BEARDO</div>
                </div>
                <div className="absolute top-40 left-10 w-32 h-32 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center z-10">
                   <div className="text-sm font-bold tracking-wider text-center">YARDLEY<br/><span className="text-[10px] font-normal">LONDON</span></div>
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* Brands Filter & Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <h3 className="text-sm font-semibold tracking-widest text-slate-500 uppercase mb-2">Trust By Leading Brands</h3>
           <h2 className="text-3xl font-bold text-[#1e293b] mb-12">Brands <span className="border-b-2 border-blue-500 pb-1">That</span> Trust Us</h2>
           
           {/* Filters */}
           <div className="flex flex-wrap justify-center gap-3 mb-16">
              <button className="px-6 py-2 rounded-full bg-[#3498db] text-white text-sm font-medium shadow-md">All</button>
              <button className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-[#3498db] hover:text-[#3498db] text-sm font-medium transition-colors">Fragrance</button>
              <button className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-[#3498db] hover:text-[#3498db] text-sm font-medium transition-colors">Cosmetics</button>
              <button className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-[#3498db] hover:text-[#3498db] text-sm font-medium transition-colors">Beverage</button>
              <button className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-[#3498db] hover:text-[#3498db] text-sm font-medium transition-colors">Lifestyle</button>
              <button className="px-6 py-2 rounded-full border border-gray-300 text-gray-600 hover:border-[#3498db] hover:text-[#3498db] text-sm font-medium transition-colors">Packaging</button>
           </div>

           {/* Brand Grid */}
           <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-x-8 gap-y-12 items-center justify-items-center opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
              {brandLogos.map((_, i) => (
                <div key={i} className="h-12 w-32 flex items-center justify-center font-bold text-2xl text-slate-400 border border-transparent hover:border-gray-100 hover:text-slate-800 transition-colors">
                  LOGO {i+1}
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-gradient-to-r from-[#203a61] to-[#2c5387] py-8 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/20">
              <div className="flex items-center justify-center gap-4 px-4">
                 <Users size={40} className="text-blue-300" strokeWidth={1.5} />
                 <div>
                    <div className="text-2xl font-bold">150+</div>
                    <div className="text-sm text-blue-100">Happy Clients</div>
                 </div>
              </div>
              <div className="flex items-center justify-center gap-4 px-4">
                 <Globe size={40} className="text-blue-300" strokeWidth={1.5} />
                 <div>
                    <div className="text-2xl font-bold">20+</div>
                    <div className="text-sm text-blue-100">Countries</div>
                 </div>
              </div>
              <div className="flex items-center justify-center gap-4 px-4">
                 <Building2 size={40} className="text-blue-300" strokeWidth={1.5} />
                 <div>
                    <div className="text-2xl font-bold">10+</div>
                    <div className="text-sm text-blue-100">Industries Served</div>
                 </div>
              </div>
              <div className="flex items-center justify-center gap-4 px-4">
                 <TrendingUp size={40} className="text-blue-300" strokeWidth={1.5} />
                 <div>
                    <div className="text-2xl font-bold">98%</div>
                    <div className="text-sm text-blue-100">Client Retention</div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h3 className="text-sm font-semibold tracking-widest text-slate-500 uppercase mb-2">Client Testimonials</h3>
           <h2 className="text-3xl font-bold text-[#1e293b] mb-16">What Our Client Say</h2>
           
           <div className="relative">
              <button className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-600 hover:text-blue-500 z-10"><ChevronLeft size={24} /></button>
              
              <div className="grid md:grid-cols-3 gap-8">
                 {/* Testimonial 1 */}
                 <div className="bg-white p-8 rounded-xl shadow-lg text-left relative flex flex-col pt-12">
                    <Quote className="absolute top-6 left-6 text-gray-100" size={60} strokeWidth={3} />
                    <p className="text-gray-600 text-sm leading-relaxed relative z-10 mb-8 flex-grow">
                      Shayona Glass Decor's attention to detail and premium quality have elevated our brand packaging to a whole new level.
                    </p>
                    <div className="flex justify-between items-end border-t border-gray-100 pt-6 mt-auto">
                       <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">- Marketing Head</span>
                       <div className="font-bold text-slate-800 text-lg">YARDLEY</div>
                    </div>
                 </div>

                 {/* Testimonial 2 */}
                 <div className="bg-white p-8 rounded-xl shadow-lg text-left relative flex flex-col pt-12 transform md:-translate-y-4 border-t-4 border-blue-500">
                    <Quote className="absolute top-6 left-6 text-gray-100" size={60} strokeWidth={3} />
                    <p className="text-gray-600 text-sm leading-relaxed relative z-10 mb-8 flex-grow">
                      Exceptional craftsmanship, innovative designs and on-time delivery — that's why we love working with Shayona!
                    </p>
                    <div className="flex justify-between items-end border-t border-gray-100 pt-6 mt-auto">
                       <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">- Brand Manager</span>
                       <div className="font-bold text-slate-800 text-lg text-center leading-tight">THE MAN CO.</div>
                    </div>
                 </div>

                 {/* Testimonial 3 */}
                 <div className="bg-white p-8 rounded-xl shadow-lg text-left relative flex flex-col pt-12">
                    <Quote className="absolute top-6 left-6 text-gray-100" size={60} strokeWidth={3} />
                    <p className="text-gray-600 text-sm leading-relaxed relative z-10 mb-8 flex-grow">
                      Their ability to understand our vision and deliver beyond expectations is truly remarkable.
                    </p>
                    <div className="flex justify-between items-end border-t border-gray-100 pt-6 mt-auto">
                       <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest">- Marketing Head</span>
                       <div className="font-bold text-slate-800 text-xl font-serif">NESCAFÉ</div>
                    </div>
                 </div>
              </div>

              <button className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center text-slate-600 hover:text-blue-500 z-10"><ChevronRight size={24} /></button>
           </div>
        </div>
      </section>

      {/* Global Map Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-[#0b1426] rounded-3xl overflow-hidden relative shadow-2xl">
              <div className="flex flex-col md:flex-row items-center">
                 <div className="md:w-1/3 p-12 relative z-10 text-white">
                    <h2 className="text-3xl font-bold mb-4 leading-tight">Delivering Excellence Across The Globe</h2>
                    <p className="text-blue-200 text-sm leading-relaxed">
                      From local businesses to global brands, our solutions reach across continents.
                    </p>
                 </div>
                 {/* REPLACE BACKGROUND IMAGE URL HERE: World map image */}
                 <div className="md:w-2/3 h-[400px] bg-[url('https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg')] bg-center bg-cover bg-no-repeat opacity-50 filter brightness-150 relative">
                    {/* Simulated points & connecting arcs conceptually using absolute positioning borders */}
                    <div className="absolute inset-0 bg-blue-900/30 mix-blend-multiply"></div>
                    <div className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_#22d3ee] top-1/2 left-1/4"></div>
                    <div className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_#22d3ee] top-1/3 left-1/2"></div>
                    <div className="absolute w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_2px_#22d3ee] top-2/3 right-1/4"></div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
