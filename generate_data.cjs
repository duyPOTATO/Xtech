const fs = require('fs');

let content = fs.readFileSync('src/data.ts', 'utf-8');

const newBrands = [
  { name: 'Peugeot', models: ['3008', '5008', '2008', '408', 'Traveller'] },
  { name: 'Lexus', models: ['RX350', 'LX570', 'NX300', 'ES250', 'GX460', 'IS300'] },
  { name: 'Vinfast', models: ['VF5', 'VF6', 'VF7', 'VF8', 'VF9', 'Fadil', 'Lux A2.0', 'Lux SA2.0', 'VF e34'] },
  { name: 'Toyota', models: ['Vios', 'Camry', 'Fortuner', 'Corolla Cross', 'Innova', 'Raize', 'Veloz', 'Yaris Cross'] },
  { name: 'Mitsubishi', models: ['Xpander', 'Outlander', 'Attrage', 'Triton', 'Pajero Sport', 'Xforce'] },
  { name: 'MG', models: ['MG5', 'ZS', 'HS', 'RX5'] },
  { name: 'Mazda', models: ['Mazda 3', 'Mazda 6', 'CX-5', 'CX-8', 'CX-3', 'CX-30', 'BT-50'] },
  { name: 'Kia', models: ['Morning', 'K3', 'Seltos', 'Sorento', 'Sportage', 'Carnival', 'Sonet', 'Carens'] },
  { name: 'Hyundai', models: ['Accent', 'Elantra', 'Tucson', 'Santa Fe', 'Creta', 'Grand i10', 'Stargazer', 'Palisade'] },
  { name: 'Honda', models: ['City', 'Civic', 'CR-V', 'HR-V', 'BR-V', 'Accord'] },
  { name: 'Ford', models: ['Ranger', 'Everest', 'Territory', 'Explorer', 'Transit'] }
];

let generatedProducts = [];
let idCounter = 1;
const defaultImage = ''; // 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?w=500&q=80';

// Generate ~10 carbon products per brand
newBrands.forEach(brand => {
  let count = 0;
  for (let model of brand.models) {
    for (let year of ['2021', '2022', '2023', '2024']) {
      if (count >= 10) break;
      generatedProducts.push(`  {
    id: 'p${idCounter++}',
    name: 'Chống xước Da Carbon cao cấp - ${brand.name} ${model} ${year}',
    description: 'Bộ dán bảo vệ nội thất da carbon cao cấp chống xước, chống bám bẩn dành riêng cho ${brand.name} ${model} đời ${year}. Thiết kế cắt CNC chuẩn xác 100%.',
    price: 350000,
    originalPrice: 450000,
    imageUrl: '${defaultImage}',
    category: 'carbon',
    compatibleCars: '${brand.name}'
  }`);
      count++;
    }
  }
});

// Add some Android Boxes
generatedProducts.push(`  {
    id: 'p${idCounter++}',
    name: 'Android Box Zestech DX265',
    description: 'Biến màn hình zin thành màn hình Android thông minh chỉ trong 1 nốt nhạc. Cấu hình mạnh mẽ, hỗ trợ ra lệnh giọng nói.',
    price: 5500000,
    originalPrice: 6500000,
    imageUrl: '${defaultImage}',
    category: 'android-box',
    isHighlight: true
  }`);
generatedProducts.push(`  {
    id: 'p${idCounter++}',
    name: 'Android Box Vietmap BS10',
    description: 'Android box dẫn đường chuyên dụng từ Vietmap với cảnh báo giao thông bản quyền. Chip xử lý 8 nhân mạnh mẽ.',
    price: 7900000,
    originalPrice: 8500000,
    imageUrl: '${defaultImage}',
    category: 'android-box'
  }`);

// Add some Accessories
generatedProducts.push(`  {
    id: 'p${idCounter++}',
    name: 'Bơm lốp ô tô điện tử tự ngắt 12V',
    description: 'Bơm lốp ô tô mini tích hợp đồng hồ điện tử tự ngắt khi đủ áp suất. Nhỏ gọn, bơm siêu tốc.',
    price: 450000,
    originalPrice: 600000,
    imageUrl: '${defaultImage}',
    category: 'accessory'
  }`);
generatedProducts.push(`  {
    id: 'p${idCounter++}',
    name: 'Camera hành trình 70mai A500S',
    description: 'Camera hành trình độ nét cao 2.7K, tích hợp GPS, ADAS cảnh báo lệch làn.',
    price: 1850000,
    originalPrice: 2200000,
    imageUrl: '${defaultImage}',
    category: 'accessory',
    isHighlight: true
  }`);

const productsString = `export const products: Product[] = [\n${generatedProducts.join(',\n')}\n];`;

const brandsString = `export const carBrands = [
${newBrands.map(b => `  { name: '${b.name}', logo: '' }`).join(',\n')}
];`;

content = content.replace(/export const products: Product\[\] = \[[\s\S]*?\];/m, productsString);
content = content.replace(/export const carBrands = \[[\s\S]*?\];/m, brandsString);

fs.writeFileSync('src/data.ts', content, 'utf-8');
console.log("Updated data.ts");
