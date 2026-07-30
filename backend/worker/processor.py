"""
=========================================
 MotionForge AI
 Worker
=========================================
"""

import os

from ia.liveportrait import generate_animation
from history import add_history


def process_task(task):

    print("--------------------------------")
    print("Processando tarefa...")
    print("ID:", task["id"])
    print("Imagem:", task["filename"])
    print("--------------------------------")

    task["status"] = "processing"

    # Caminho da imagem enviada
    image_path = os.path.join(
        "uploads",
        task["filename"]
    )

    # Nome do vídeo
    video_name = task["id"] + ".mp4"

    # Caminho onde será salvo
    output_path = os.path.join(
        "results",
        video_name
    )

    # Chama a IA (simulada)
    generate_animation(
        image_path,
        output_path
    )

    task["status"] = "completed"
    task["video"] = video_name
    
    add_history(task)

    print("--------------------------------")
    print("Processamento finalizado.")
    print("Vídeo:", video_name)
    print("--------------------------------")