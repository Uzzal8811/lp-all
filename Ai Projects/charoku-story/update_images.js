const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(filePath, 'utf8');

// TV Section Offset Border
html = html.replace(
    `<div class="w-full md:w-1/2">\n                    <img src="img/tv_img_01.jpg" alt="お悩み" class="w-full h-auto object-cover">\n                </div>`,
    `<div class="w-full md:w-1/2 relative mt-4 ml-4 md:mt-0 md:ml-0 md:pr-4 md:pb-4 group">
                    <div class="absolute -top-4 -left-4 w-full h-full border border-themeRed z-0 transition-all duration-700 group-hover:translate-x-2 group-hover:translate-y-2"></div>
                    <img src="img/tv_img_01.jpg" alt="お悩み" class="w-full h-auto object-cover relative z-10 transition-transform duration-700 group-hover:scale-[1.02]">
                </div>`
);

// About Section Inner Outline + Grayscale
html = html.replace(
    `<div class="w-full md:w-[40%] mt-8 md:mt-0 relative z-0">\n                    <img src="img/about_img_01.jpg" alt="茶禄の体験" class="w-full h-auto object-cover">\n                </div>`,
    `<div class="w-full md:w-[40%] mt-8 md:mt-0 relative z-0 overflow-hidden group border border-themeBorder/20">
                    <img src="img/about_img_01.jpg" alt="茶禄の体験" class="w-full h-auto object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-105">
                    <div class="absolute inset-4 border border-white/60 z-10 pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>`
);

// Service Section 1 Color Overlay
html = html.replace(
    `<div class="w-full md:w-1/2">\n                        <img src="img/service_img_01.jpg" alt="確かな品質" class="w-full h-auto object-cover">\n                    </div>`,
    `<div class="w-full md:w-1/2 relative group">
                        <div class="relative overflow-hidden border border-themeBorder">
                            <img src="img/service_img_01.jpg" alt="確かな品質" class="w-full h-auto object-cover transition duration-700 group-hover:scale-[1.08]">
                            <div class="absolute inset-0 bg-themeRed/20 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none mix-blend-multiply"></div>
                        </div>
                        <div class="absolute -bottom-4 right-0 w-24 h-[1px] bg-themeRed transition-all duration-700 group-hover:w-full group-hover:-bottom-6"></div>
                    </div>`
);

// Service Section 2 Color Overlay
html = html.replace(
    `<div class="w-full md:w-1/2">\n                        <img src="img/service_img_02.jpg" alt="本格をもっと身近に" class="w-full h-auto object-cover">\n                    </div>`,
    `<div class="w-full md:w-1/2 relative group">
                        <div class="relative overflow-hidden border border-themeBorder">
                            <img src="img/service_img_02.jpg" alt="本格をもっと身近に" class="w-full h-auto object-cover transition duration-700 group-hover:scale-[1.08]">
                            <div class="absolute inset-0 bg-themeGray/20 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none"></div>
                        </div>
                        <div class="absolute -bottom-4 left-0 w-24 h-[1px] bg-themeGray transition-all duration-700 group-hover:w-full group-hover:-bottom-6"></div>
                    </div>`
);

// Service Section 3 Color Overlay
html = html.replace(
    `<div class="w-full md:w-1/2">\n                        <img src="img/service_img_03.jpg" alt="お茶を楽しむ時間" class="w-full h-auto object-cover">\n                    </div>`,
    `<div class="w-full md:w-1/2 relative group">
                        <div class="relative overflow-hidden border border-themeBorder">
                            <img src="img/service_img_03.jpg" alt="お茶を楽しむ時間" class="w-full h-auto object-cover transition duration-700 group-hover:scale-[1.08]">
                            <div class="absolute inset-0 bg-themeRed/20 transition-opacity duration-500 group-hover:opacity-0 pointer-events-none mix-blend-multiply"></div>
                        </div>
                        <div class="absolute -bottom-4 right-0 w-24 h-[1px] bg-themeRed transition-all duration-700 group-hover:w-full group-hover:-bottom-6"></div>
                    </div>`
);

// Menu Recommend Clip Path Glass Panel
html = html.replace(
    `<div class="w-full md:w-1/2">\n                        <img src="img/menu_rec_img_01.jpg" alt="基礎茶友クラス" class="w-full h-auto object-cover">\n                    </div>`,
    `<div class="w-full md:w-1/2 relative p-2 md:p-3 backdrop-blur-md bg-white/10 border border-white/20 group">
                        <div class="overflow-hidden relative" style="clip-path: polygon(0 0, 100% 0, 95% 100%, 5% 100%);">
                            <img src="img/menu_rec_img_01.jpg" alt="基礎茶友クラス" class="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110">
                            <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
                        </div>
                    </div>`
);

// Menu Price Split Box Offset
html = html.replace(
    `<div class="w-full md:w-1/2">\n                    <img src="img/menu_price_img_01.jpg" alt="基礎茶友クラス"\n                        class="w-full h-auto object-cover focus:outline-none">\n                </div>`,
    `<div class="w-full md:w-1/2 relative group mb-8 md:mb-0">
                    <div class="absolute top-4 left-4 md:top-6 md:left-6 w-full h-full bg-transparent outline outline-1 outline-themeBorder z-0 transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:bg-themeLightBg"></div>
                    <img src="img/menu_price_img_01.jpg" alt="基礎茶友クラス" class="w-full h-auto object-cover relative z-10 focus:outline-none transition-opacity duration-300 group-hover:opacity-95">
                </div>`
) || html.replace( // alternate match if line breaks differ
    `<div class="w-full md:w-1/2">\n                    <img src="img/menu_price_img_01.jpg" alt="基礎茶友クラス" class="w-full h-auto object-cover focus:outline-none">\n                </div>`,
    `<div class="w-full md:w-1/2 relative group mb-8 md:mb-0">
                    <div class="absolute top-4 left-4 md:top-6 md:left-6 w-full h-full bg-transparent outline outline-1 outline-themeBorder z-0 transition-all duration-500 group-hover:translate-x-2 group-hover:translate-y-2 group-hover:bg-themeLightBg"></div>
                    <img src="img/menu_price_img_01.jpg" alt="基礎茶友クラス" class="w-full h-auto object-cover relative z-10 focus:outline-none transition-opacity duration-300 group-hover:opacity-95">
                </div>`
);

// Gallery Grayscale Hover
html = html.replaceAll(
    `class="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"`,
    `class="w-full aspect-[3/4] object-cover transition-all duration-700 group-hover:scale-105 grayscale group-hover:grayscale-0"`
);

// Message Corner Lines
html = html.replace(
    `<div class="w-full md:w-[45%]">\n                    <img src="img/message_img_01.jpg" alt="代表挨拶" class="w-full h-auto object-cover">\n                </div>`,
    `<div class="w-full md:w-[45%] relative group p-2">
                    <div class="overflow-hidden relative z-10 border border-themeBorder/50">
                        <img src="img/message_img_01.jpg" alt="代表挨拶" class="w-full h-auto object-cover transition-transform duration-1000 group-hover:scale-110">
                    </div>
                    <!-- Corner boxes -->
                    <div class="absolute top-0 left-0 w-8 h-8 border-t border-l border-themeDarkText z-20 transition-all duration-500 group-hover:w-12 group-hover:h-12 group-hover:border-themeRed opacity-50"></div>
                    <div class="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-themeDarkText z-20 transition-all duration-500 group-hover:w-12 group-hover:h-12 group-hover:border-themeRed opacity-50"></div>
                </div>`
);

fs.writeFileSync(filePath, html, 'utf8');
console.log('Images styles updated successfully.');
