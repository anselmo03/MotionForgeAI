from PIL import Image


def generate_frames(image_path):

    image = Image.open(image_path)

    frames = []

    for i in range(90):

        scale = 1 + (i * 0.002)

        w = int(image.width * scale)
        h = int(image.height * scale)

        frame = image.resize((w, h))

        frames.append(frame)

    return frames