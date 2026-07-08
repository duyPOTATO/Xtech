const fs = require('fs');

let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

const oldSliderHtml = `<div className="grid grid-cols-4 md:grid-cols-8 gap-4">
            {carBrands.map((brand, idx) => (
              <button 
                key={idx} 
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate?.('products', { brand: brand.name });
                }}
                className="flex flex-col items-center justify-center p-4 bg-[#121212] rounded-2xl border border-[#262626] hover:border-primary-600 hover:shadow-md transition-all group w-full"
              >
                <div className="w-12 h-12 flex items-center justify-center mb-3">
                  <ImageFallback src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                </div>
                <span className="text-xs font-semibold text-gray-400 group-hover:text-primary-500">{brand.name}</span>
              </button>
            ))}
          </div>`;

const newSliderHtml = `<div className="overflow-hidden w-full relative group">
            {/* Left/Right fading gradients for smooth effect */}
            <div className="absolute top-0 left-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-[#060606] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-[#060606] to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex w-max animate-loop-scroll group-hover:[animation-play-state:paused]">
              {[...carBrands, ...carBrands].map((brand, idx) => (
                <button 
                  key={idx} 
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate?.('products', { brand: brand.name });
                  }}
                  className="flex flex-col items-center justify-center p-4 bg-[#121212] rounded-2xl border border-[#262626] hover:border-primary-600 hover:shadow-md transition-all group w-32 shrink-0 mx-2"
                >
                  <div className="w-12 h-12 flex items-center justify-center mb-3 bg-white/5 rounded-full p-2">
                    <ImageFallback src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain filter grayscale group-hover:grayscale-0 transition-all" />
                  </div>
                  <span className="text-xs font-semibold text-gray-400 group-hover:text-primary-500">{brand.name}</span>
                </button>
              ))}
            </div>
          </div>`;

content = content.replace(oldSliderHtml, newSliderHtml);

fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
