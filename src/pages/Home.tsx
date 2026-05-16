import { Button } from '../components/ui/Button';
import { ShieldCheck, Settings, Sliders, Clock, Box } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function Home() {
  return (
    <div className="min-h-screen pt-20 flex flex-col font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-[#1e3a6a] relative overflow-hidden py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8 max-w-xl">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Comprehensive<br />Glass Decoration<br />Solutions <span className="text-blue-400">✦</span>
              </h1>
              <p className="text-lg text-blue-100 max-w-md">
                We offer a complete range of glass decoration services tailored to meet diverse industry needs with precision and creativity.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <Button variant="primary">Explore services</Button>
                <Button variant="outline">contact Us</Button>
              </div>
            </div>
            
            {/* Hero Image Graphic */}
            <div className="relative hidden lg:block h-[500px]">
              <div className="absolute right-0 top-0 w-[400px] h-[550px] border-2 border-dashed border-blue-300 rounded-t-full opacity-50"></div>
              <div className="absolute right-10 top-10 w-[380px] h-[530px] rounded-t-full overflow-hidden shadow-2xl relative">
                 {/* REPLACE IMAGE HERE: Blue textured perfume bottle (Hero Image) */}
                 <img 
                   src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80" 
                   alt="Blue textured perfume bottle" 
                   className="w-full h-full object-cover"
                 />
                 <div className="absolute inset-0 bg-blue-900/20 mix-blend-multiply rounded-t-full"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Company Preview */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-2 mb-16 max-w-3xl">
            <p className="text-sm font-semibold tracking-wider text-[#1e3a6a] uppercase">About Our Company</p>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0f172a] leading-tight font-serif">
              Transforming Glass Into<br />premium Impression
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row gap-12 items-center">
             <div className="lg:w-3/5 w-full bg-blue-50/50 rounded-tl-[100px] rounded-bl-[20px] rounded-r-[20px] overflow-hidden">
               {/* REPLACE IMAGE HERE: White branded mugs and bottles */}
               <img 
                 src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=80" 
                 alt="White branded mugs and bottles" 
                 className="w-full h-[400px] object-cover mix-blend-multiply"
               />
             </div>
             <div className="lg:w-2/5 space-y-6">
                <p className="text-gray-600 leading-relaxed">
                  Shayona Glass Decor Pvt. Ltd. Is A Specialized Glass Decoration Company Committed To Enhancing The Visual Appeal And Branding Of Glass Products. With Advanced Technology And Skilled Craftsmanship, We Deliver International Quality Solutions For Global Brands.
                </p>
                <Button variant="primary" className="bg-[#93c5fd] hover:bg-blue-400 text-slate-800">Know More</Button>
             </div>
          </div>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 flex items-center justify-center space-x-2">
            <h2 className="text-3xl font-bold text-[#0f172a] font-serif">Our Services</h2>
            <span className="text-blue-600 text-2xl">✦</span>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Service 1 */}
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-[#dbeafe] text-[#3b82f6] rounded-xl flex items-center justify-center shrink-0">
                 {/* Placeholder for spray paint icon */}
                 <Box size={32} />
              </div>
              <div className="space-y-3">
                <span className="text-gray-400 text-sm font-medium">01</span>
                <h3 className="text-xl font-bold text-slate-800">Glass Coating</h3>
                <p className="text-gray-600 text-sm leading-relaxed">We provide high-quality coating solutions that enhance the appearance, texture, and durability of glass bottles and containers.</p>
                <p className="text-gray-600 text-sm leading-relaxed">Available in various finishes such as matte, glossy, frosted, and custom colors.</p>
              </div>
            </div>

            {/* Service 3 (Order matches grid flow in image) */}
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-[#dbeafe] text-[#3b82f6] rounded-xl flex items-center justify-center shrink-0">
                 <Box size={32} />
              </div>
              <div className="space-y-3">
                <span className="text-gray-400 text-sm font-medium">03</span>
                <h3 className="text-xl font-bold text-slate-800">Screen Printing</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Our screen printing service ensures sharp, durable, and precise designs on glass surfaces.</p>
                <p className="text-gray-600 text-sm leading-relaxed">Ideal for logos, branding, and product information with long-lasting results.</p>
              </div>
            </div>

            {/* Service 2 */}
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-[#dbeafe] text-[#3b82f6] rounded-xl flex items-center justify-center shrink-0">
                 <Box size={32} />
              </div>
              <div className="space-y-3">
                <span className="text-gray-400 text-sm font-medium">02</span>
                <h3 className="text-xl font-bold text-slate-800">Hot Stamp Printing</h3>
                <p className="text-gray-600 text-sm leading-relaxed">We offer premium hot stamping services to give your products a luxurious metallic finish.</p>
                <p className="text-gray-600 text-sm leading-relaxed">Including gold, silver, and other foil effects.</p>
              </div>
            </div>

            {/* Service 4 */}
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-[#dbeafe] text-[#3b82f6] rounded-xl flex items-center justify-center shrink-0">
                 <Box size={32} />
              </div>
              <div className="space-y-3">
                <span className="text-gray-400 text-sm font-medium">04</span>
                <h3 className="text-xl font-bold text-slate-800">Decal Application</h3>
                <p className="text-gray-600 text-sm leading-relaxed">Our decal solutions allow for detailed and multi-color designs.</p>
                <p className="text-gray-600 text-sm leading-relaxed">Providing flexibility and creativity for complex artwork on glass and ceramic surfaces.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gradient-to-r from-[#203a61] to-[#2c5387] py-16 text-white text-center relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold mb-12 flex items-center justify-center">
              Why Choose Us <span className="mx-4 h-px w-12 bg-white/30 hidden sm:block"></span> <span className="text-blue-300 transform rotate-45 text-xl">✦</span>
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
               <div className="flex flex-col items-center border-r border-white/10 last:border-0 px-2">
                 <ShieldCheck size={36} className="mb-4 text-white" strokeWidth={1.5} />
                 <p className="text-sm font-semibold max-w-[120px]">High quality finishing and durability</p>
               </div>
               <div className="flex flex-col items-center border-r border-white/10 last:border-0 px-2">
                 <Settings size={36} className="mb-4 text-white" strokeWidth={1.5} />
                 <p className="text-sm font-semibold max-w-[120px]">Advanced machinery and skilled workforce</p>
               </div>
               <div className="flex flex-col items-center border-r border-white/10 last:border-0 px-2">
                 <Sliders size={36} className="mb-4 text-white" strokeWidth={1.5} />
                 <p className="text-sm font-semibold max-w-[120px]">Customization as per client requirements</p>
               </div>
               <div className="flex flex-col items-center border-r border-white/10 last:border-0 px-2">
                 <Clock size={36} className="mb-4 text-white" strokeWidth={1.5} />
                 <p className="text-sm font-semibold max-w-[120px]">Timely delivery and professional service</p>
               </div>
               <div className="flex flex-col items-center px-2">
                 <Box size={36} className="mb-4 text-white" strokeWidth={1.5} />
                 <p className="text-sm font-semibold max-w-[120px]">Experience across multiple product categories</p>
               </div>
            </div>
         </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
           <div className="max-w-lg space-y-3">
              <h2 className="text-2xl font-bold text-slate-900 font-serif">Let's Create Something Exceptional</h2>
              <p className="text-sm text-gray-500">Partner with us for innovative glass decoration services that elevate your brand and leave a lasting impression.</p>
           </div>
           <div className="flex gap-4">
              <Button variant="primary" className="bg-[#475569] hover:bg-[#334155] rounded-sm">Explore Services</Button>
              <Button variant="outlineDark" className="rounded-sm text-gray-600 border-gray-300">Contact us</Button>
           </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
