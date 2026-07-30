"""
Simulação do LivePortrait
"""

import shutil
import os


def generate_video(task):

    image = os.path.join(
        "uploads",
        task["filename"]
    )

    output = os.path.join(
        "results",
        task["id"] + ".mp4"
    )

    # Simulação temporária
    shutil.copy(
        image,
        output
    )

    return output