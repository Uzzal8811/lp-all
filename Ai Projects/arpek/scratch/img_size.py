import os
import struct

def get_jpeg_size(file_path):
    with open(file_path, 'rb') as f:
        data = f.read(2)
        if data != b'\xff\xd8':
            return None
        while True:
            marker = f.read(2)
            if not marker:
                break
            if marker[0] != 0xff:
                break
            if marker[1] in [0xc0, 0xc2]: # SOF0 or SOF2
                f.seek(3, 1) # Skip length and precision
                h, w = struct.unpack('>HH', f.read(4))
                return w, h
            else:
                length = struct.unpack('>H', f.read(2))[0]
                f.seek(length - 2, 1)
    return None

images = ['img/6.jpg', 'img/2.jpg', 'img/12.jpg']
for img in images:
    full_path = os.path.join(os.path.dirname(__file__), '..', img)
    try:
        size = get_jpeg_size(full_path)
        if size:
            print(f"{img}: {size[0]}x{size[1]} (Ratio: {size[0]/size[1]})")
        else:
            print(f"{img}: failed to parse")
    except Exception as e:
        print(f"{img}: error {e}")
