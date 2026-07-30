MotionForgeAI/

frontend/
│
├── css/
|-- style.css
|-- theme.css
|
├── js/
|-- api.js
|-- app.js
|-- config.js
|-- monitor.js
|-- project.js
|-- queue.js
|-- summary.js
|-- upload.js
|-- utils.js
|
├── assets/
|-- icons/
|-- images/
├── index.html
|-- pages/
├── manifest.json
└── service-worker.js
|-- README.md
backend/
│
├── api/
├── uploads/
├── outputs/
|-- modles/
├── config.py
├── main.py
└── requirements.txt
|
|-- ia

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


    return task



def get_tasks():

    return tasks
liveportrait.py