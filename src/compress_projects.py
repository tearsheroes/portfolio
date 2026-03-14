from PIL import Image
import os

src = 'C:/Users/Admin/clawd/downloads/portfolio/images'
dst = 'C:/Users/Admin/clawd/portfolio/public/images'

# All project images - nén về max 1200px, quality 80
images = [
    'slide_016.png', 'slide_017.png', 'slide_018.png', 'slide_019.png',
    'slide_020.png', 'slide_021.png', 'slide_022.png', 'slide_023.png',
    'slide_024.png', 'slide_025.png', 'slide_026.png', 'slide_027.png',
    'slide_028.png', 'slide_029.png'
]

count = 0
for img_name in images:
    try:
        img = Image.open(f'{src}/{img_name}')
        w, h = img.size
        
        # Resize if too big
        if w > 1200:
            new_h = int(1200 * h / w)
            img = img.resize((1200, new_h), Image.Resampling.LANCZOS)
        
        output_name = f'project_{count+1:02d}.png'
        img.save(f'{dst}/{output_name}', 'PNG', optimize=True)
        print(f'Saved: {output_name} ({w}x{h})')
        count += 1
    except Exception as e:
        print(f'Error {img_name}: {e}')

print(f'\nTotal: {count} project images!')
