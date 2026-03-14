from PIL import Image
import os

# Source folders
personal_src = 'C:/Users/Admin/Downloads/portfolio'
projects_src = 'C:/Users/Admin/clawd/downloads/portfolio/images'

# Destination
dst = 'C:/Users/Admin/clawd/portfolio/public/images'

os.makedirs(f'{dst}/thumbs', exist_ok=True)
os.makedirs(f'{dst}/full', exist_ok=True)

# Personal photos
personal_images = [
    '481994530_4071181939872201_785628022452994689_n.jpg',
    '503501066_4164545387202522_6760341701217337464_n.jpg',
    'JAN00579.JPG', 'JAN00834.JPG', 'JAN01474.JPG', 'JAN09930.JPG',
    '-GZONE-28.jpg', '-GZONE-352.jpg', '-GZONE-928.jpg',
    'EOSR0429.jpg', 'G ZONE-106.jpg', 'G ZONE-112.jpg',
    'VIN05058.jpg', 'VIN05506.jpg', 'VIN05908.jpg'
]

print('Processing personal photos...')
for i, img_name in enumerate(personal_images):
    try:
        img = Image.open(f'{personal_src}/{img_name}')
        if img.mode in ('P', 'RGBA'):
            img = img.convert('RGB')
        w, h = img.size
        
        # Thumbnail - max 400px
        thumb = img.copy()
        if max(w, h) > 400:
            ratio = 400 / max(w, h)
            new_w, new_h = int(w * ratio), int(h * ratio)
            thumb = thumb.resize((new_w, new_h), Image.Resampling.LANCZOS)
        thumb.save(f'{dst}/thumbs/personal_{i:02d}.jpg', 'JPEG', quality=80, optimize=True)
        
        # Full - max 1200px
        full = img.copy()
        if max(w, h) > 1200:
            ratio = 1200 / max(w, h)
            new_w, new_h = int(w * ratio), int(h * ratio)
            full = full.resize((new_w, new_h), Image.Resampling.LANCZOS)
        full.save(f'{dst}/full/personal_{i:02d}.jpg', 'JPEG', quality=90, optimize=True)
        
        print(f'Personal {i}: OK')
    except Exception as e:
        print(f'Error {img_name}: {e}')

# Project slides
print('Processing project slides...')
project_images = [
    'slide_016.png', 'slide_017.png', 'slide_018.png', 'slide_019.png',
    'slide_020.png', 'slide_021.png', 'slide_022.png', 'slide_023.png',
    'slide_024.png', 'slide_025.png', 'slide_026.png', 'slide_027.png',
    'slide_028.png', 'slide_029.png'
]

for i, img_name in enumerate(project_images):
    try:
        img = Image.open(f'{projects_src}/{img_name}')
        if img.mode in ('P', 'RGBA'):
            img = img.convert('RGB')
        w, h = img.size
        
        # Thumbnail - max 400px width
        thumb = img.copy()
        if w > 400:
            ratio = 400 / w
            new_w, new_h = 400, int(h * ratio)
            thumb = thumb.resize((new_w, new_h), Image.Resampling.LANCZOS)
        thumb.save(f'{dst}/thumbs/project_{i:02d}.jpg', 'JPEG', quality=80, optimize=True)
        
        # Full - max 1200px
        full = img.copy()
        if w > 1200:
            ratio = 1200 / w
            new_w, new_h = 1200, int(h * ratio)
            full = full.resize((new_w, new_h), Image.Resampling.LANCZOS)
        full.save(f'{dst}/full/project_{i:02d}.jpg', 'JPEG', quality=90, optimize=True)
        
        print(f'Project {i}: OK')
    except Exception as e:
        print(f'Error {img_name}: {e}')

print('All done!')
