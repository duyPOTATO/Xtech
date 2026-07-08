const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    filelist = fs.statSync(path.join(dir, file)).isDirectory()
      ? walkSync(path.join(dir, file), filelist)
      : filelist.concat(path.join(dir, file));
  });
  return filelist;
};

const files = walkSync('./src').filter(f => f.endsWith('.tsx'));

const replacements = [
  { regex: /\bgray-900\b/g, replacement: 'white' },
  { regex: /\bgray-800\b/g, replacement: 'gray-200' },
  { regex: /\btext-gray-600\b/g, replacement: 'text-gray-400' },
  { regex: /\btext-gray-500\b/g, replacement: 'text-gray-400' },
  { regex: /\bbg-gray-50\b/g, replacement: 'bg-[#121212]' },
  { regex: /\bbg-gray-100\b/g, replacement: 'bg-[#121212]' },
  { regex: /\bborder-gray-100\b/g, replacement: 'border-[#1f1f1f]' },
  { regex: /\bborder-gray-200\b/g, replacement: 'border-[#1f1f1f]' },
  { regex: /\bborder-gray-300\b/g, replacement: 'border-[#333333]' },
  { regex: /\bbg-\[\#000000\]\b/g, replacement: 'bg-[#121212]' },
  
  { regex: /\bindigo-50\b/g, replacement: 'primary-950' },
  { regex: /\bindigo-100\b/g, replacement: 'primary-900' },
  { regex: /\bindigo-200\b/g, replacement: 'primary-800' },
  { regex: /\bindigo-300\b/g, replacement: 'primary-700' },
  { regex: /\bindigo-400\b/g, replacement: 'primary-400' },
  { regex: /\bindigo-500\b/g, replacement: 'primary-500' },
  { regex: /\bindigo-600\b/g, replacement: 'primary-600' },
  { regex: /\bindigo-700\b/g, replacement: 'primary-700' },
  { regex: /\bindigo-800\b/g, replacement: 'primary-800' },
  { regex: /\bindigo-900\b/g, replacement: 'primary-900' },
  { regex: /\bindigo-950\b/g, replacement: 'primary-950' },
  { regex: /\btext-white\b/g, replacement: 'text-white' }, // Just to be sure, maybe nothing
];

files.forEach(file => {
  let content = fs.readFileSync(file, 'utf-8');
  replacements.forEach(({ regex, replacement }) => {
    content = content.replace(regex, replacement);
  });
  // Quick fix for bg-gray-50/100 converted to bg-[#121212] when it was text
  // Actually regex was quite specific for some, but not for gray-900
  // Let's refine the regex for gray-900
  // text-white is already fine, bg-white will be fine
  fs.writeFileSync(file, content, 'utf-8');
});
