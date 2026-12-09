
import os
import re

html_path = r'c:\Users\akata\Desktop\Ai Projects\Ｋ＆Ｍゆう訪問看護ステーション\index.html'
img_dir = r'c:\Users\akata\Desktop\Ai Projects\Ｋ＆Ｍゆう訪問看護ステーション\img'

with open(html_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Find all img src="img/..."
img_links = re.findall(r'src="img/([^"]+)"', content)
# Also check href for marquee/lightbox
href_links = re.findall(r'href="img/([^"]+)"', content)

all_links = set(img_links + href_links)
existing_files = os.listdir(img_dir)

missing = []
for link in all_links:
    if link not in existing_files:
        missing.append(link)

print("Missing images:", missing)
print("Found links:", len(all_links))
