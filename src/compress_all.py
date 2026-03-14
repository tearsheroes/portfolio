from PIL import Image
import os

src = 'C:/Users/Admin/Downloads/portfolio'
dst = 'C:/Users/Admin/clawd/portfolio/public/images'

# Avatar - đại diện
avatar = Image.open(f'{src}/481994530_4071181939872201_785628022452994689_n.jpg')
avatar = avatar.resize((400, 400), Image.Resampling.LANCZOS)
avatar.save(f'{dst}/avatar.jpg', 'JPEG', quality=85)
print('Avatar: avatar.jpg')

# Tất cả ảnh - nén về max 1200px, quality 75
all_images = [
    '-GZONE-28.jpg',
    '-GZONE-352.jpg',
    '-GZONE-928.jpg',
    '481994530_4071181939872201_785628022452994689_n.jpg',
    '503501066_4164545387202522_6760341701217337464_n.jpg',
    'EOSR0429.jpg',
    'G ZONE-106.jpg',
    'G ZONE-112.jpg',
    'JAN00579.JPG',
    'JAN00834.JPG',
    'JAN01474.JPG',
    'JAN09930.JPG',
    'VIN05058.jpg',
    'VIN05506.jpg',
    'VIN05908.jpg',
]

count = 0
for img_name in all_images:
    try:
        img = Image.open(f'{src}/{img_name}')
        w, h = img.size
        
        # Resize if too big
        if w > 1200:
            new_h = int(1200 * h / w)
            img = img.resize((1200, new_h), Image.Resampling.LANCZOS)
        
        # Save
        name_part = os.path.splitext(img_name)[0][:30]  # Truncate long names
        output_name = f'img_{count:02d}_{name_part}.jpg'
        img.save(f'{dst}/{output_name}', 'JPEG', quality=75, optimize=True)
        print(f'Saved: {output_name} ({w}x{h})')
        count += 1
    except Exception as e:
        print(f'Error {img_name}: {e}')

print(f'\nTotal: {count} images saved!')
