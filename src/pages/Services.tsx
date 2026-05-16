import { Box, Target, FilePlus, ShieldCheck, PlaySquare, FileText, CheckCircle, Truck } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Button } from '../components/ui/Button';

export default function Services() {
  return (
    <div className="min-h-screen pt-20 flex flex-col font-sans bg-gray-50/50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white overflow-hidden relative pb-16">
        <div className="absolute top-0 right-0 w-full lg:w-2/3 h-[500px] bg-gradient-to-bl from-blue-400 to-[#3b82f6] rounded-bl-full -z-10 translate-x-1/4 -translate-y-16"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
           <div className="flex flex-col lg:flex-row items-center relative h-full">
             <div className="lg:w-1/2 space-y-6 relative z-10 w-full mb-12 lg:mb-0">
               <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-[#1e293b] uppercase">Our Services</h1>
               <p className="text-gray-600 max-w-md text-sm leading-relaxed">
                 We offer a complete range of glass decoration services tailored to meet diverse industry needs with advanced technology and skilled craftsmanship.
               </p>
               <Button variant="primary" className="bg-[#3498db]">Explore Services</Button>
             </div>
             
             {/* Right bottles graphic overlap */}
             <div className="lg:w-1/2 relative h-[300px] lg:h-[400px] w-full flex items-center justify-center lg:justify-end">
                {/* REPLACE IMAGE HERE: Premium decorative bottles (Hero Image) */}
                <img 
                   src="https://images.unsplash.com/photo-1583445013765-46c20c4a6772?auto=format&fit=crop&w=800&q=80" 
                   alt="Premium decorative bottles" 
                   className="object-cover h-full rounded-2xl shadow-2xl z-10 border-4 border-white"
                />
             </div>
           </div>
        </div>
      </section>

      {/* Services Vertical Cards */}
      <section className="py-16 -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              
              {/* Card 1 */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col items-center pt-8 hover:-translate-y-2 transition-transform duration-300">
                 <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl font-bold mb-6">
                   01
                 </div>
                 <h4 className="text-sm font-bold uppercase tracking-widest text-slate-800 mb-6">Glass Coating</h4>
                 <div className="text-blue-500 mb-6">
                    <Box size={40} strokeWidth={1.5} />
                 </div>
                 <div className="px-6 text-center flex-grow mb-8 space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      We provide high-quality coating solutions that enhance the appearance, texture, and durability of glass bottles and containers. Our coatings are available in various finishes such as matte, glossy, frosted, and custom colors.
                    </p>
                 </div>
                 <div className="h-40 w-full mt-auto">
                    {/* REPLACE IMAGE HERE: Matte black bottle example (Glass Coating Service) */}
                    <img src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=400&q=80" alt="Matte black bottle example" className="w-full h-full object-cover object-bottom" />
                 </div>
              </div>

              {/* Card 2 */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col items-center pt-8 hover:-translate-y-2 transition-transform duration-300">
                 <div className="w-16 h-16 rounded-full bg-[#1e3a6a] text-white flex items-center justify-center text-xl font-bold mb-6">
                   02
                 </div>
                 <h4 className="text-sm font-bold uppercase tracking-widest text-slate-800 mb-6">Screen Printing</h4>
                 <div className="text-blue-500 mb-6">
                    <FileText size={40} strokeWidth={1.5} />
                 </div>
                 <div className="px-6 text-center flex-grow mb-8 space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Our screen printing service ensures sharp, durable, and precise designs on glass surfaces. Ideal for logos, branding, and product information with long-lasting results.
                    </p>
                 </div>
                 <div className="h-40 w-full mt-auto">
                    {/* REPLACE IMAGE HERE: Screen printed bottle (Screen Printing Service) */}
                    <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80" alt="Screen printed bottle" className="w-full h-full object-cover object-bottom" />
                 </div>
              </div>

              {/* Card 3 */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col items-center pt-8 hover:-translate-y-2 transition-transform duration-300">
                 <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl font-bold mb-6">
                   03
                 </div>
                 <h4 className="text-sm font-bold uppercase tracking-widest text-slate-800 mb-6">Hot Stamp Printing</h4>
                 <div className="text-blue-500 mb-6">
                    <Target size={40} strokeWidth={1.5} />
                 </div>
                 <div className="px-6 text-center flex-grow mb-8 space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      We offer premium hot stamping services to give your products a luxurious metallic finish, including gold, silver, and other foil effects.
                    </p>
                 </div>
                 <div className="h-40 w-full mt-auto bg-black border-t-2 border-yellow-600/30">
                    {/* REPLACE IMAGE HERE: Hot stamping bottle (Hot Stamp Printing Service) */}
                    <img src="https://images.unsplash.com/photo-1583445013765-46c20c4a6772?auto=format&fit=crop&w=400&q=80" alt="Hot stamping bottle" className="w-full h-full object-cover object-bottom" />
                 </div>
              </div>

              {/* Card 4 */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col items-center pt-8 hover:-translate-y-2 transition-transform duration-300">
                 <div className="w-16 h-16 rounded-full bg-blue-500 text-white flex items-center justify-center text-xl font-bold mb-6">
                   04
                 </div>
                 <h4 className="text-sm font-bold uppercase tracking-widest text-slate-800 mb-6">Decal Application</h4>
                 <div className="text-blue-500 mb-6">
                    <FilePlus size={40} strokeWidth={1.5} />
                 </div>
                 <div className="px-6 text-center flex-grow mb-8 space-y-3">
                    <p className="text-xs text-gray-500 leading-relaxed">
                      Our decal solutions allow for detailed and multi-color designs, providing flexibility and creativity for complex artwork on glass and ceramic surfaces.
                    </p>
                 </div>
                 <div className="h-40 w-full mt-auto">
                    {/* REPLACE IMAGE HERE: Candle jar decal (Decal Application Service) */}
                    <img src="https://images.unsplash.com/photo-1602928308529-6deaa60b2170?auto=format&fit=crop&w=400&q=80" alt="Candle jar decal" className="w-full h-full object-cover object-bottom" />
                 </div>
              </div>

           </div>
        </div>
      </section>

      {/* Our Process Section */}
      <section className="py-24 bg-white text-center">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-[#1e293b] mb-20 uppercase tracking-widest">Our Process</h2>
            
            <div className="relative">
               {/* Timeline connecting line */}
               <div className="absolute top-10 left-[10%] right-[10%] h-[2px] bg-gray-200 hidden md:block z-0"></div>
               
               <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative z-10">
                  
                  <div className="flex flex-col items-center space-y-6">
                     <div className="w-20 h-20 rounded-full bg-[#1e3a6a] text-white flex items-center justify-center shadow-lg border-4 border-white">
                        <Box size={32} />
                     </div>
                     <div className="space-y-2 px-2">
                        <h4 className="font-semibold text-slate-800 text-sm">Consultation</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">Understanding your needs</p>
                     </div>
                  </div>

                  <div className="flex flex-col items-center space-y-6">
                     <div className="w-20 h-20 rounded-full bg-[#1e3a6a] text-white flex items-center justify-center shadow-lg border-4 border-white">
                        <FilePlus size={32} />
                     </div>
                     <div className="space-y-2 px-2">
                        <h4 className="font-semibold text-slate-800 text-sm">Design & Sample</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">Creating design and sample</p>
                     </div>
                  </div>

                  <div className="flex flex-col items-center space-y-6">
                     <div className="w-20 h-20 rounded-full bg-[#1e3a6a] text-white flex items-center justify-center shadow-lg border-4 border-white">
                        <PlaySquare size={32} />
                     </div>
                     <div className="space-y-2 px-2">
                        <h4 className="font-semibold text-slate-800 text-sm">Production</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">High-quality decoration process</p>
                     </div>
                  </div>

                  <div className="flex flex-col items-center space-y-6">
                     <div className="w-20 h-20 rounded-full bg-[#1e3a6a] text-white flex items-center justify-center shadow-lg border-4 border-white">
                        <CheckCircle size={32} />
                     </div>
                     <div className="space-y-2 px-2">
                        <h4 className="font-semibold text-slate-800 text-sm">Quality Check</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">Strict quality assurance</p>
                     </div>
                  </div>

                  <div className="flex flex-col items-center space-y-6">
                     <div className="w-20 h-20 rounded-full bg-[#1e3a6a] text-white flex items-center justify-center shadow-lg border-4 border-white">
                        <Truck size={32} />
                     </div>
                     <div className="space-y-2 px-2">
                        <h4 className="font-semibold text-slate-800 text-sm">Delivery</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">On-time safe delivery</p>
                     </div>
                  </div>

               </div>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
