"""
=========================================
 MotionForge AI
 Histórico
=========================================
"""

history = []


def add_history(task):

    history.append({
        "id": task["id"],
        "image": task["filename"],
        "video": task.get("video"),
        "status": task["status"]
    })


def get_history():

    return history