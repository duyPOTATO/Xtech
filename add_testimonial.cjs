const fs = require('fs');
let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

const mitsubishiEnd = `              {mitsubishiProducts.slice(0, 5).map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={onAddToCart}
                  onViewProduct={onViewProduct}
                />
              ))}
            </div>
          </section>
        )}`;

const insertText = `

        {/* Customer Testimonial Grid Section */}
        <section className="my-16">
          <div className="flex flex-col lg:flex-row gap-4 h-auto lg:h-[450px]">
            {/* Left Banner */}
            <div className="w-full lg:w-[35%] bg-gradient-to-br from-[#4c2a4f] to-[#2b1836] rounded-3xl p-8 relative overflow-hidden flex flex-col items-center justify-center text-center border border-[#5c3a5f] shrink-0">
              {/* Decorative floating images */}
              <div className="absolute top-10 left-6 w-20 h-20 bg-white p-1 rounded shadow-xl transform -rotate-12 opacity-90 z-0 hidden sm:block">
                <img src="https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=200&q=80" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-12 right-6 w-24 h-24 bg-white p-1 rounded shadow-xl transform rotate-6 opacity-90 z-0 hidden sm:block">
                <img src="https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=200&q=80" alt="Customer" className="w-full h-full object-cover" />
              </div>
              <div className="absolute top-1/2 left-4 w-16 h-16 bg-white p-1 rounded shadow-xl transform -rotate-6 opacity-90 z-0 hidden sm:block">
                <img src="https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=200&q=80" alt="Customer" className="w-full h-full object-cover" />
              </div>

              <div className="relative z-10 flex flex-col items-center">
                <h3 className="text-2xl md:text-3xl font-black text-[#ff3333] mb-2 uppercase tracking-wider drop-shadow-md">Cảm ơn</h3>
                <div className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-2 tracking-tighter drop-shadow-lg">
                  10.000+
                </div>
                <p className="text-sm md:text-base font-bold text-white uppercase tracking-widest mb-6 drop-shadow-md">
                  Khách hàng đã<br/>và đang ủng hộ
                </p>
                <div className="bg-[#121212] py-3 px-8 rounded-full shadow-xl border border-[#262626]">
                   <img src="/logo.png" alt="XTech" className="h-8 w-auto object-contain" />
                </div>
              </div>
            </div>

            {/* Right Images Gallery */}
            <div className="w-full lg:w-[65%] bg-[#da291c] rounded-3xl p-3 flex gap-3 overflow-x-auto snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
              {[
                "https://images.unsplash.com/photo-1617195737496-bc30194e3a19?w=500&q=80",
                "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
                "https://images.unsplash.com/photo-1493238792000-8113da705763?w=500&q=80",
                "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80"
              ].map((src, idx) => (
                <div key={idx} className="flex-none w-[280px] lg:flex-1 h-[300px] lg:h-full rounded-2xl overflow-hidden snap-center relative group bg-black">
                   <img src={src} alt={\`Customer \${idx+1}\`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-90 group-hover:opacity-100" />
                </div>
              ))}
            </div>
          </div>
        </section>`;

if (content.includes(mitsubishiEnd)) {
  content = content.replace(mitsubishiEnd, mitsubishiEnd + insertText);
  fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
  console.log('Success');
} else {
  console.log('Could not find anchor');
}
