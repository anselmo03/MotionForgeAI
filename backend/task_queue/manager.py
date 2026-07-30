"""
=========================================
 MotionForge AI
 Arquivo: manager.py
 Sistema de fila
=========================================
"""

import uuid
from datetime import datetime

tasks = []


def create_task(filename):

    task = {

        "id": str(uuid.uuid4()),
        "filename": filename,
        "status": "waiting",
        "created": str(datetime.now())

    }

    tasks.append(task)
    
    print("Fila atual:", tasks)

    return task


def get_tasks():

    return tasks


def get_task(task_id):

    for task in tasks:

        if task["id"] == task_id:

            return task

    return None