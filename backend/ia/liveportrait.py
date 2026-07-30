"""
=========================================
 MotionForge AI
 LivePortrait Wrapper
=========================================
"""

import os
import time


def generate_animation(image_path, output_path):

    print("--------------------------------")
    print("IA LivePortrait")
    print("Imagem:", image_path)
    print("--------------------------------")

    # Simula a IA trabalhando
    time.sleep(3)

    # Garante que a pasta de saída exista
    os.makedirs(
        os.path.dirname(output_path),
        exist_ok=True
    )

    # Cria um vídeo MP4 simulado
    with open(output_path, "wb") as video:
        video.write(b"")

    print("--------------------------------")
    print("Vídeo salvo:")
    print(output_path)
    print("--------------------------------")

    return output_path