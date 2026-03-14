from PIL import Image
import os

src = 'C:/Users/Admin/Downloads/portfolio'
dst = 'C:/Users/Admin/clawd/portfolio/public/images'

# Avatar - resize to 400x400
avatar = Image.open(f'{src}/481994530_4071181939872201_785628022452994689_n.jpg')
avatar = avatar.resize((400, 400), Image.Resampling.LANCZOS)
avatar.save(f'{dst}/avatar.jpg', 'JPEG', quality=85)
print('Avatar saved')

# Personal photos - nén về max 1200px width, quality 75
personal = [
    '503501066_4164545387202522_6760341701217337464_n.jpg',
    'JAN00579.JPG', 'JAN00834.JPG', 'JAN01474.JPG', 'JAN09930.JPG'
]

for img_name in personal:
    try:
        img = Image.open(f'{src}/{img_name}')
        w, h = img.size
        if w > 1200:
            new_h = int(1200 * h / w)
            img = img.resize((1200, new_h), Image.Resampling.LANCZOS)
        name_part = img_name.split('.')[0]
        output_name = f'personal_{name_part}.jpg'
        img.save(f'{dst}/{output_name}', 'JPEG', quality=75, optimize=True)
        print(f'Saved: {output_name}')
    except Exception as e:
        print(f'Error {img_name}: {e}')

print('Done!')
