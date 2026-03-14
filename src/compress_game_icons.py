import os
from PIL import Image

src = 'C:/Users/Admin/clawd/downloads/portfolio/game'
dst = 'C:/Users/Admin/clawd/portfolio/public/images'

files = sorted(os.listdir(src))
print('Files:', len(files))

for i, f in enumerate(files):
    try:
        ext = os.path.splitext(f)[1]
        img = Image.open(os.path.join(src, f))
        img = img.resize((128, 128), Image.Resampling.LANCZOS)
        output_name = f'game_icon_{i:02d}{ext}'
        img.save(os.path.join(dst, output_name), quality=85)
        print(f'{i}: Saved {output_name}')
    except Exception as e:
        print(f'{i}: Error - {f}')

print('Done!')
