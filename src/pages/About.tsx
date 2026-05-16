import { ShieldCheck, Settings, Truck, Award } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Button } from '../components/ui/Button';

export default function About() {
   return (
      <div className="min-h-screen pt-20 flex flex-col font-sans">
         <Navbar />

         <section className="bg-gradient-to-r from-[#0B2A5B] to-[#4E79C9] overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-0 text-white">
               <div className="flex flex-col lg:flex-row items-center relative h-full">
                  <div className="lg:w-1/2 space-y-6 lg:py-24 relative z-10 w-full">
                     <h1 className="text-4xl lg:text-5xl font-bold tracking-tight uppercase">About Us</h1>
                     <p className="text-blue-100 max-w-md text-sm leading-relaxed">
                        Shyona Glass Decor Pvt.Ltd is a specialized glass decoration company focused on enhancing the visual appeal branding of glass products.
                     </p>
                     <Button variant="primary" className="bg-[#3498db] text-white">Know More</Button>
                  </div>
                  <div className="lg:w-1/2 relative h-full min-h-[300px] w-full hidden lg:flex items-end justify-end pt-10">
                     {/* REPLACE IMAGE HERE: Premium decorative bottles (About Her section) */}
                     <img
                        src="https://images.unsplash.com/photo-1583445013765-46c20c4a6772?auto=format&fit=crop&w=600&q=80"
                        alt="Premium decorative bottles"
                        className="object-cover h-[450px] mix-blend-luminosity brightness-110"
                     />
                  </div>
               </div>
            </div>
         </section>

         <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex flex-col lg:flex-row gap-16 items-center">
                  <div className="lg:w-1/2">
                     <div className="rounded-xl overflow-hidden shadow-2xl">
                        {/* REPLACE IMAGE HERE: Premium black and gold products (About Company section) */}
                        <img
                           src="https://images.unsplash.com/photo-1602928308529-6deaa60b2170?auto=format&fit=crop&w=800&q=80"
                           alt="Premium black and gold products"
                           className="w-full h-[450px] object-cover"
                        />
                     </div>
                  </div>
                  <div className="lg:w-1/2 space-y-6">
                     <h2 className="text-3xl font-bold text-[#11356C] uppercase tracking-wide">About Company</h2>
                     <p className="text-gray-600 leading-relaxed text-sm">
                        Shayona Glass Decor Pvt. Ltd. is a specialized glass decoration company focused on enhancing the visual appeal and branding of glass products. We provide high-quality surface treatments and printing solutions for a wide range of products including perfume bottles, candle jars, ceramic mugs, liquor bottles, and other glass containers.
                     </p>
                     <p className="text-gray-600 leading-relaxed text-sm">
                        With a strong commitment to precision, creativity, and durability, we help brands transform ordinary glass packaging into premium, eye-catching products. Our advanced techniques and skilled craftsmanship ensure that every product meets international quality standards.
                     </p>
                  </div>
               </div>
            </div>
         </section>

         <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="bg-[#1e3a6a] rounded-2xl text-white overflow-hidden shadow-xl grid md:grid-cols-2">
                  <div className="p-12 border-b md:border-b-0 md:border-r border-blue-800/50 space-y-6">
                     <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500/20 flex flex-col items-center justify-center shrink-0">
                           <span className="text-2xl pt-1 text-blue-300">◎</span>
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">Our Vision</h3>
                     </div>
                     <p className="text-sm leading-loose text-blue-50 pl-16">
                        To become a leading global provider of innovative glass decoration solutions, known for quality, creativity, and customer satisfaction. We aim to help brands elevate their product packaging through unique and high-end glass finishing techniques.
                     </p>
                  </div>

                  <div className="p-12 space-y-6 bg-[#162e58]">
                     <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0">
                           <Award size={24} className="text-blue-300" />
                        </div>
                        <h3 className="text-2xl font-bold uppercase tracking-wide">Our Mission</h3>
                     </div>
                     <ul className="text-sm leading-loose text-blue-50 space-y-3 list-disc pl-20">
                        <li>To deliver superior quality coating and printing solutions on glass surfaces</li>
                        <li>To continuously innovate with new decoration techniques and technologies</li>
                        <li>To build long-term relationships with clients by ensuring reliability and excellence</li>
                        <li>To support brands in creating visually impactful and premium packaging</li>
                     </ul>
                  </div>
               </div>
            </div>
         </section>

         <section className="py-20 bg-gray-50 text-center border-t border-b border-gray-200 mt-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <h2 className="text-2xl font-bold text-[#1e293b] mb-16 uppercase tracking-wider">Why Brands Trust Shayona?</h2>

               <div className="grid md:grid-cols-4 gap-8">
                  <div className="flex flex-col items-center space-y-4 px-4">
                     <ShieldCheck size={36} className="text-slate-700" strokeWidth={1.5} />
                     <h4 className="font-semibold text-slate-800 text-sm">Premium Quality Finishing</h4>
                     <p className="text-xs text-gray-500 leading-relaxed text-center">We specialize in delivering high-end glass decoration solutions with flawless finishing, long-lasting durability, and attention to every small design detail.</p>
                  </div>
                  <div className="flex flex-col items-center space-y-4 px-4">
                     <Settings size={36} className="text-slate-700" strokeWidth={1.5} />
                     <h4 className="font-semibold text-slate-800 text-sm">Customized Design Solutions</h4>
                     <p className="text-xs text-gray-500 leading-relaxed text-center">We provide fully customized decoration, coating, and printing solutions tailored to specific packaging styles and branding requirements.</p>
                  </div>
                  <div className="flex flex-col items-center space-y-4 px-4">
                     <Truck size={36} className="text-slate-700" strokeWidth={1.5} />
                     <h4 className="font-semibold text-slate-800 text-sm">Reliable Service managment</h4>
                     <p className="text-xs text-gray-500 leading-relaxed text-center">We value our clients' time and maintain a streamlined workflow to ensure projects are completed within committed deadlines. transparent communication.</p>
                  </div>
                  <div className="flex flex-col items-center space-y-4 px-4">
                     <Award size={36} className="text-slate-700" strokeWidth={1.5} />
                     <h4 className="font-semibold text-slate-800 text-sm">Multi-Category Expertise</h4>
                     <p className="text-xs text-gray-500 leading-relaxed text-center">Our expertise extends across perfume packaging, liquor bottles, candle jars, ceramic mugs, cosmetic containers, luxury gift packaging, and other categories.</p>
                  </div>
               </div>
            </div>
         </section>

         <section className="py-24 bg-white overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="flex flex-col lg:flex-row items-center gap-16">
                  <div className="lg:w-1/2 space-y-6">
                     <h3 className="text-sm font-semibold tracking-wider text-blue-500 uppercase">Our Founder</h3>
                     <h2 className="text-3xl font-bold text-slate-900 border-b-2 border-slate-900 pb-2 inline-block">Mr. Shreyash Dinesh patel</h2>
                     <p className="text-[#3498db] font-semibold text-sm">Founder & Managing Director</p>
                     <p className="text-gray-600 text-sm leading-relaxed max-w-md">
                        With a vision to redefine the glass decoration industry, Mr. Shreyansh Dinesh Patel established Shayona Glass Decor Pvt. Ltd. His leadership, innovation, and commitment to excellence continue to drive the company's growth and success.
                     </p>
                     <div className="text-4xl font-serif text-[#2c3e50] pt-4 italic font-medium">Shreyansh D. Patel</div>
                  </div>

                  <div className="lg:w-1/2 relative flex justify-center mt-12 lg:mt-0">
                     <div className="w-[300px] h-[300px] bg-gradient-to-tr from-blue-300 to-blue-500 rounded-full absolute -z-10 blur-xl opacity-30 right-10 top-0"></div>
                     <div className="w-[200px] h-[200px] bg-gradient-to-bl from-blue-400 to-[#2563eb] rounded-full absolute -z-10 mix-blend-multiply opacity-80 left-0 bottom-[-20px]"></div>
                     {/* REPLACE IMAGE HERE: Founder portrait (Mr. Shreyash Dinesh Patel) */}
                     <img
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
                        alt="Mr. Shreyash Dinesh Patel"
                        className="w-[350px] object-cover rounded-xl shadow-none relative z-10 drop-shadow-2xl"
                     />
                  </div>
               </div>
            </div>
         </section>

         <Footer />
      </div>
   );
}
