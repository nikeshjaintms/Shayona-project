import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function Contact() {
  return (
    <div className="min-h-screen pt-20 flex flex-col font-sans bg-gray-50/50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-white overflow-hidden relative pb-16">
        <div className="absolute top-0 right-0 w-full lg:w-3/4 h-[500px] bg-gradient-to-bl flex justify-end from-blue-300 to-[#3b82f6] rounded-bl-[200px] md:rounded-bl-[400px] -z-10 translate-x-1/4 -translate-y-16"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
           <div className="flex flex-col lg:flex-row items-center relative h-full">
             <div className="lg:w-1/2 space-y-6 relative z-10 w-full mb-12 lg:mb-0 pr-8">
               
               {/* Decorative dots grid */}
               <div className="absolute -top-10 left-0 grid grid-cols-4 gap-2 opacity-20">
                 {Array(16).fill(0).map((_,i) => <div key={i} className="w-1.5 h-1.5 rounded-full bg-slate-800"></div>)}
               </div>

               <h1 className="text-4xl lg:text-5xl font-bold tracking-tight text-[#1e293b] uppercase border-b border-gray-300 pb-6 inline-block w-full max-w-sm">
                 Contact <span className="text-blue-500">Us</span>
               </h1>
               <p className="text-gray-600 max-w-md text-sm leading-relaxed mt-4">
                 We are here to help and answer any question you might have. We look forward to hearing from you.
               </p>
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

      {/* Contact Content */}
      <section className="py-8 relative z-20 -mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col lg:flex-row gap-8">
              
              {/* Left Column: Info Card */}
              <div className="lg:w-1/3 bg-white rounded-xl shadow-xl p-8 space-y-8">
                 <h2 className="text-lg font-bold uppercase tracking-widest text-slate-800 border-b border-gray-100 pb-4">Get In Touch</h2>
                 
                 <div className="space-y-6">
                    <div className="flex items-start gap-4">
                       <div className="w-12 h-12 rounded-lg bg-[#3498db] text-white flex items-center justify-center shrink-0 shadow-md">
                          <Phone size={24} />
                       </div>
                       <div>
                          <h4 className="font-semibold text-slate-800">Phone</h4>
                          <p className="text-sm text-gray-500 mt-1">+91 9876543210</p>
                       </div>
                    </div>

                    <div className="flex items-start gap-4">
                       <div className="w-12 h-12 rounded-lg bg-[#3498db] text-white flex items-center justify-center shrink-0 shadow-md">
                          <Mail size={24} />
                       </div>
                       <div>
                          <h4 className="font-semibold text-slate-800">Email</h4>
                          <p className="text-sm text-gray-500 mt-1 break-all">info@shayonaglass.com</p>
                       </div>
                    </div>

                    <div className="flex items-start gap-4">
                       <div className="w-12 h-12 rounded-lg bg-[#3498db] text-white flex items-center justify-center shrink-0 shadow-md">
                          <MapPin size={24} />
                       </div>
                       <div>
                          <h4 className="font-semibold text-slate-800">Address</h4>
                          <p className="text-sm text-gray-500 mt-1">Rajkot, Gujarat, India</p>
                       </div>
                    </div>

                    <div className="flex items-start gap-4">
                       <div className="w-12 h-12 rounded-lg bg-[#3498db] text-white flex items-center justify-center shrink-0 shadow-md">
                          <Clock size={24} />
                       </div>
                       <div>
                          <h4 className="font-semibold text-slate-800">Working Hours</h4>
                          <p className="text-sm text-gray-500 mt-1">Mon - Sat: 9:00 AM - 6:00 PM</p>
                          <p className="text-sm text-gray-400">Sunday Closed</p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Right Column: Form */}
              <div className="lg:w-2/3 bg-white rounded-xl shadow-xl p-8 lg:p-12">
                 <h2 className="text-lg font-bold uppercase tracking-widest text-slate-800 mb-8 border-b border-gray-100 pb-4">Send Us Message</h2>
                 
                 <form className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                       <div className="space-y-2">
                          <input 
                            type="text" 
                            placeholder="Your Name" 
                            className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-colors"
                          />
                       </div>
                       <div className="space-y-2">
                          <input 
                            type="email" 
                            placeholder="Your Email" 
                            className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-colors"
                          />
                       </div>
                    </div>
                    
                    <div className="space-y-2">
                       <input 
                         type="text" 
                         placeholder="Subject" 
                         className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-colors"
                       />
                    </div>
                    
                    <div className="space-y-2">
                       <textarea 
                         placeholder="Your Message" 
                         rows={6}
                         className="w-full px-4 py-3 rounded-md border border-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-sm transition-colors resize-none"
                       ></textarea>
                    </div>
                    
                    <button type="submit" className="bg-[#3498db] text-white px-8 py-3 rounded-md font-medium text-sm hover:bg-[#2980b9] transition-colors shadow-md flex items-center gap-2">
                       Send Message
                       <Send size={16} />
                    </button>
                 </form>
              </div>

           </div>
        </div>
      </section>

      {/* Map Graphic Section */}
      <section className="py-24 bg-white relative z-10 w-full mb-10 text-center flex justify-center">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="h-[400px] w-full rounded-2xl overflow-hidden shadow-2xl relative bg-blue-50">
               {/* REPLACE IMAGE HERE: Map placeholder (Google Maps screenshot or similar) */}
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80" 
                 alt="Map placeholder" 
                 className="w-full h-full object-cover opacity-80"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-white/60 to-transparent"></div>
               {/* Location Pin */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                   <div className="bg-white px-4 py-2 rounded-full shadow-lg text-sm font-bold text-slate-800 mb-2 whitespace-nowrap flex items-center gap-2">
                      Shayona Glass Decor Pvt.
                   </div>
                   <MapPin size={32} className="text-red-500 drop-shadow-md fill-red-100" />
               </div>
            </div>
         </div>
      </section>

      <Footer />
    </div>
  );
}
