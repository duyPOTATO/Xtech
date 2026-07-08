const fs = require('fs');
let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

const oldGallery = `{/* Right Images Gallery */}
            <div className="w-full lg:w-[75%] bg-[#da291c] rounded-3xl p-3 flex gap-3 overflow-x-auto snap-x [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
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
            </div>`;

const newGallery = `{/* Right Images Gallery */}
            <div className="w-full lg:w-[75%] bg-[#da291c] rounded-3xl p-3 overflow-hidden relative group">
              <div className="flex w-max gap-3 h-[300px] lg:h-full animate-loop-scroll group-hover:[animation-play-state:paused]">
                {[
                  "https://images.unsplash.com/photo-1617195737496-bc30194e3a19?w=500&q=80",
                  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
                  "https://images.unsplash.com/photo-1493238792000-8113da705763?w=500&q=80",
                  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80",
                  "https://images.unsplash.com/photo-1617195737496-bc30194e3a19?w=500&q=80",
                  "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&q=80",
                  "https://images.unsplash.com/photo-1493238792000-8113da705763?w=500&q=80",
                  "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=500&q=80"
                ].map((src, idx) => (
                  <div key={idx} className="flex-none aspect-[2/3] h-full rounded-2xl overflow-hidden relative bg-black">
                     <img src={src} alt={\`Customer \${idx+1}\`} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105 opacity-90 hover:opacity-100" />
                  </div>
                ))}
              </div>
            </div>`;

if (content.includes('lg:w-[75%] bg-[#da291c]')) {
    content = content.replace(oldGallery, newGallery);
    fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
    console.log("Replaced successfully");
} else {
    console.log("Could not find gallery snippet");
}
