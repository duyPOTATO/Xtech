const fs = require('fs');

let content = fs.readFileSync('src/views/HomeView.tsx', 'utf-8');

const timerComponent = `
const PromoTimer = () => {
  const [promoTimeLeft, setPromoTimeLeft] = React.useState({ hours: 13, minutes: 20, seconds: 5 });
  React.useEffect(() => {
    const timer = setInterval(() => {
      setPromoTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-1">
      <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.hours).padStart(2, '0')}</span>
      <span className="font-bold text-white">:</span>
      <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.minutes).padStart(2, '0')}</span>
      <span className="font-bold text-white">:</span>
      <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.seconds).padStart(2, '0')}</span>
    </div>
  );
};
`;

// Insert the component after imports
content = content.replace(/(import.*?\n)+(?=\s*interface)/, match => match + '\n' + timerComponent + '\n');

// Remove the state and useEffect from HomeView
content = content.replace(/const \[promoTimeLeft, setPromoTimeLeft\] = useState.*?;\n/g, '');
content = content.replace(/React\.useEffect\(\(\) => \{\n\s*const timer = setInterval[\s\S]*?clearInterval\(timer\);\n\s*\}, \[\]\);\n/g, '');

// Replace the inline timer with PromoTimer
const inlineTimerHtml = `<div className="flex items-center gap-1">
                    <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.hours).padStart(2, '0')}</span>
                    <span className="font-bold text-white">:</span>
                    <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.minutes).padStart(2, '0')}</span>
                    <span className="font-bold text-white">:</span>
                    <span className="bg-[#000000] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-[32px] text-center">{String(promoTimeLeft.seconds).padStart(2, '0')}</span>
                  </div>`;
                  
content = content.replace(inlineTimerHtml, '<PromoTimer />');
// handle any formatting difference
content = content.replace(/<div className="flex items-center gap-1">\s*<span className="bg-\[#000000\] text-primary-400 font-bold px-2 py-1 rounded shadow-sm min-w-\[32px\] text-center">\{String\(promoTimeLeft.hours\).padStart\(2, '0'\)\}<\/span>[\s\S]*?<\/div>/g, '<PromoTimer />');


fs.writeFileSync('src/views/HomeView.tsx', content, 'utf-8');
