const fs = require('fs');
let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

// We need to add state and refs for the brand slider
const stateVars = `  const brandScrollRef = useRef<HTMLDivElement>(null);
  const [isBrandDragging, setIsBrandDragging] = useState(false);
  const [brandStartX, setBrandStartX] = useState(0);
  const [brandScrollLeft, setBrandScrollLeft] = useState(0);
  const [isHoveringBrand, setIsHoveringBrand] = useState(false);

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (!isBrandDragging && !isHoveringBrand && brandScrollRef.current) {
      interval = setInterval(() => {
        if (brandScrollRef.current) {
          const { scrollLeft, scrollWidth, clientWidth } = brandScrollRef.current;
          if (scrollLeft + clientWidth >= scrollWidth - 10) {
            brandScrollRef.current.scrollLeft = 0;
          } else {
            brandScrollRef.current.scrollBy({ left: 200, behavior: 'smooth' });
          }
        }
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isBrandDragging, isHoveringBrand]);

  const handleBrandMouseDown = (e: React.MouseEvent) => {
    if (!brandScrollRef.current) return;
    setIsBrandDragging(true);
    setBrandStartX(e.pageX - brandScrollRef.current.offsetLeft);
    setBrandScrollLeft(brandScrollRef.current.scrollLeft);
  };
  const handleBrandMouseLeave = () => setIsBrandDragging(false);
  const handleBrandMouseUp = () => setIsBrandDragging(false);
  const handleBrandMouseMove = (e: React.MouseEvent) => {
    if (!isBrandDragging || !brandScrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - brandScrollRef.current.offsetLeft;
    const walk = (x - brandStartX) * 2;
    brandScrollRef.current.scrollLeft = brandScrollLeft - walk;
  };
`;

content = content.replace('  const scrollRef = useRef<HTMLDivElement>(null);', stateVars + '\n  const scrollRef = useRef<HTMLDivElement>(null);');

const oldBrandHtml = `<div className="overflow-hidden w-full relative group">
            {/* Left/Right fading gradients for smooth effect */}
            <div className="absolute top-0 left-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-[#060606] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-[#060606] to-transparent z-10 pointer-events-none"></div>
            
            <div className="flex w-max animate-loop-scroll group-hover:[animation-play-state:paused]">
              {[...carBrands, ...carBrands].map((brand, idx) => (`;

const newBrandHtml = `<div className="overflow-hidden w-full relative">
            {/* Left/Right fading gradients for smooth effect */}
            <div className="absolute top-0 left-0 bottom-0 w-12 md:w-24 bg-gradient-to-r from-[#060606] to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 right-0 bottom-0 w-12 md:w-24 bg-gradient-to-l from-[#060606] to-transparent z-10 pointer-events-none"></div>
            
            <div 
              ref={brandScrollRef}
              onMouseEnter={() => setIsHoveringBrand(true)}
              onMouseLeave={() => { setIsHoveringBrand(false); handleBrandMouseLeave(); }}
              onMouseDown={handleBrandMouseDown}
              onMouseUp={handleBrandMouseUp}
              onMouseMove={handleBrandMouseMove}
              className="flex overflow-x-auto gap-4 md:gap-6 cursor-grab active:cursor-grabbing [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] pb-4 pt-2"
            >
              {carBrands.map((brand, idx) => (`;

content = content.replace(oldBrandHtml, newBrandHtml);

fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
