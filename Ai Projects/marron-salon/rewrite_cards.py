import re

with open('/Users/kamrulhasan/Downloads/marron-salon/index.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Recommended
rec_new = """                    <!-- Recommended Items (First Time Only) -->
                    <div class="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row border border-white/50">
                        <div class="md:w-2/5 relative min-h-[240px] md:min-h-full">
                            <img src="img/menu_2.jpg" alt="RECOMMEND" class="absolute inset-0 w-full h-full object-cover">
                        </div>
                        <div class="md:w-3/5 p-6 md:p-10">
                            <h4 class="font-serif font-bold text-[20px] border-b border-gray-300 pb-4 mb-6 text-gray-800 tracking-wider">
                                RECOMMEND <span class="text-[13px] font-normal text-gray-500 ml-2 tracking-normal">初回限定メニュー</span>
                            </h4>
                            <div class="flex flex-col gap-y-4 text-[14px]">
                                <div class="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-md"><span class="text-gray-800 font-bold text-[15px]">艶肌フェイシャルwax</span><p class="text-[13px] text-gray-500 mt-1">【初回限定】お肌の産毛と古い角質をやさしくオフし、艶肌へ導きます。</p></div>
                                    <span class="font-bold mt-2 md:mt-0 text-[15px] text-red-600">¥5,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥8,800</span></span>
                                </div>
                                <div class="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-md"><span class="text-gray-800 font-bold text-[15px]">初回まつ毛エクステ（カラーエクステ含む）</span><p class="text-[13px] text-gray-500 mt-1">【初回限定】お好みのカール・太さ・長さで自然な目元に仕上げます。</p></div>
                                    <span class="font-bold mt-2 md:mt-0 text-[15px] text-red-600">¥4,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥5,500</span></span>
                                </div>
                                <div class="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-md"><span class="text-gray-800 font-bold text-[15px]">LEDまつ毛エクステ</span><p class="text-[13px] text-gray-500 mt-1">【初回限定】高い持続力と圧倒的なスピード硬化が魅力の次世代マツエク。</p></div>
                                    <span class="font-bold mt-2 md:mt-0 text-[15px] text-red-600">¥5,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥6,500</span></span>
                                </div>
                                <div class="flex flex-col md:flex-row justify-between items-start md:items-center pb-1">
                                    <div class="max-w-md"><span class="text-gray-800 font-bold text-[15px]">まつ毛パーマ</span><p class="text-[13px] text-gray-500 mt-1">【初回限定】自まつ毛の美しさを最大限に活かし、自然で美しい上向きカールに。</p></div>
                                    <span class="font-bold mt-2 md:mt-0 text-[15px] text-red-600">¥3,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥4,500</span></span>
                                </div>
                            </div>
                        </div>
                    </div>"""

# 2. Facial
fac_new = """                    <!-- Facial (Peeling, WAX, Skin Management) -->
                    <div class="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row-reverse border border-white/50">
                        <div class="md:w-2/5 relative min-h-[240px] md:min-h-full">
                            <img src="img/service_2.jpg" alt="FACIAL" class="absolute inset-0 w-full h-full object-cover">
                        </div>
                        <div class="md:w-3/5 p-6 md:p-10">
                            <h4 class="font-serif font-bold text-[20px] border-b border-gray-300 pb-4 mb-6 text-gray-800 tracking-wider">
                                FACIAL <span class="text-[13px] font-normal text-gray-500 ml-2 tracking-normal">フェイシャル</span>
                            </h4>
                            <div class="flex flex-col gap-y-4 text-[14px]">
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">毛穴洗浄艶肌フェイスWax＋肌悩み施術</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥8,800 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥13,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">艶肌Wax＋水光肌ピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥10,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥13,500</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">韓国肌管理SNOWホワイトピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥10,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥13,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">水光肌ピーリング＋SNOWピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥14,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥18,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">艶肌WAX＋水光肌＋SNOWピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥18,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥23,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">韓国式ハーブピーリング《剥離あり》</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥12,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥15,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">艶肌フェイスWAX＋SNOW陶器肌ピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥15,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥20,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">ハーブピーリング＋再生因子注入</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥17,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥21,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">韓国肌管理ピーリングフルSET</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥25,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥30,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">毛穴洗浄《黒ずみ・脂性肌・角栓除去》</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥8,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥10,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">ニキビ・肌荒れMENU</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥22,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥33,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center pb-1">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">鎮静炎症MENU《赤み・熱・ニキビ肌》</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥9,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥15,000</span></span>
                                </div>
                            </div>
                        </div>
                    </div>"""

# 3. Eyelash
eye_new = """                    <!-- Eyelash (Single) -->
                    <div class="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row border border-white/50">
                        <div class="md:w-2/5 relative min-h-[240px] md:min-h-full">
                            <img src="img/eyelash_perm.png" alt="EYELASH" class="absolute inset-0 w-full h-full object-cover">
                        </div>
                        <div class="md:w-3/5 p-6 md:p-10">
                            <h4 class="font-serif font-bold text-[20px] border-b border-gray-300 pb-4 mb-6 text-gray-800 tracking-wider">
                                EYELASH <span class="text-[13px] font-normal text-gray-500 ml-2 tracking-normal">まつ毛メニュー</span>
                            </h4>
                            <div class="flex flex-col gap-y-4 text-[14px]">
                                <div class="flex flex-col md:flex-row justify-between items-start md:items-center pb-2">
                                    <div class="max-w-md"><span class="text-gray-800 font-bold text-[15px]">まつ毛パーマ（トリートメント付き）</span><p class="text-[13px] text-gray-500 mt-1">傷みにくいこだわりの薬剤を使用し、まつ毛を労わりながら理想の目元に導きます。</p></div>
                                    <span class="font-bold mt-2 md:mt-0 text-[15px]">¥4,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥4,500</span></span>
                                </div>
                            </div>
                        </div>
                    </div>"""

# 4. Set Menu
set_new = """                    <!-- Set Menu (Eyelash + Facial) -->
                    <div class="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row-reverse border border-white/50">
                        <div class="md:w-2/5 relative min-h-[240px] md:min-h-full">
                            <img src="img/set_menu.png" alt="SET MENU" class="absolute inset-0 w-full h-full object-cover">
                        </div>
                        <div class="md:w-3/5 p-6 md:p-10">
                            <h4 class="font-serif font-bold text-[20px] border-b border-gray-300 pb-4 mb-6 text-gray-800 tracking-wider">
                                SET MENU <span class="text-[13px] font-normal text-gray-500 ml-2 tracking-normal">同時施術セット</span>
                            </h4>
                            <div class="flex flex-col gap-y-4 text-[14px]">
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつ毛パーマ＋SNOW(陶器肌)ピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥14,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥17,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつ毛パーマ×艶肌フェイスWAX</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥9,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥12,800</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつ毛パーマ＋水光肌ピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥12,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥14,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつ毛パーマ＋ハーブピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥16,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥19,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつエク(つけ放題)＋艶肌WAX</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥10,000 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥13,300</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつエク(つけ放題)＋水光ピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥12,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥14,500</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつエク(つけ放題)＋SNOWピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥14,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥17,500</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center pb-1">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">まつエク(つけ放題)＋ハーブピーリング</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥16,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥19,500</span></span>
                                </div>
                            </div>
                        </div>
                    </div>"""

# 5. Body
body_new = """                    <!-- Body & Hair Removal -->
                    <div class="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-lg flex flex-col md:flex-row border border-white/50">
                        <div class="md:w-2/5 relative min-h-[240px] md:min-h-full">
                            <img src="img/body_care.png" alt="BODY & HAIR REMOVAL" class="absolute inset-0 w-full h-full object-cover">
                        </div>
                        <div class="md:w-3/5 p-6 md:p-10">
                            <h4 class="font-serif font-bold text-[20px] border-b border-gray-300 pb-4 mb-6 text-gray-800 tracking-wider">
                                BODY <span class="text-[13px] font-normal text-gray-500 ml-2 tracking-normal">ボディケア・脱毛</span>
                            </h4>
                            <div class="flex flex-col gap-y-4 text-[14px]">
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">背中ニキビMENU</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥17,500 <span class="text-[12px] text-gray-500 line-through font-normal ml-2">¥25,000</span></span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">&lt;脱毛&gt; 背中 ブライダル脱毛</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥7,500</span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">ブラジリアン(VIO)Wax（初回ソープ付）</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥8,800</span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">ブラジリアン(VIO)Wax脱毛（再来）</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥7,700</span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">&lt;脱毛&gt; 脚上部 or 脚下部 or 腕</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥7,000</span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">&lt;脱毛&gt; 脚全部</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥10,000</span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center border-b border-gray-100 pb-3">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">うなじWax脱毛（他メニュー追加時）</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥2,000</span>
                                </div>
                                <div class="flex flex-col lg:flex-row justify-between items-start lg:items-center pb-1">
                                    <div class="max-w-sm"><span class="text-gray-800 font-bold text-[15px]">うなじWax脱毛（単体利用）</span></div>
                                    <span class="font-bold mt-1 lg:mt-0 text-[15px]">¥3,500</span>
                                </div>
                            </div>
                        </div>
                    </div>"""

# Find blocks
import re
# 1. Recommend
content = re.sub(r'                    <!-- Recommended Items \(First Time Only\) -->.*?</div>\s*</div>\s*</div>', rec_new, content, flags=re.DOTALL)
# 2. Facial
content = re.sub(r'                    <!-- Facial \(Peeling, WAX, Skin Management\) -->.*?</div>\s*</div>\s*</div>', fac_new, content, flags=re.DOTALL)
# 3. Eyelash
content = re.sub(r'                    <!-- Eyelash \(Single\) -->.*?</div>\s*</div>\s*</div>', eye_new, content, flags=re.DOTALL)
# 4. Set Menu
content = re.sub(r'                    <!-- Set Menu \(Eyelash \+ Facial\) -->.*?</div>\s*</div>\s*</div>', set_new, content, flags=re.DOTALL)
# 5. Body
content = re.sub(r'                    <!-- Body & Hair Removal -->.*?</div>\s*</div>\s*</div>', body_new, content, flags=re.DOTALL)

with open('/Users/kamrulhasan/Downloads/marron-salon/index.html', 'w', encoding='utf-8') as f:
    f.write(content)
print("Done!")
