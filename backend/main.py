"""
=========================================
 MotionForge AI
 Arquivo: main.py
 Versão: 1.0.0-beta.29
 Sistema de Upload + Fila
=========================================
"""

from fastapi import FastAPI, UploadFile, File, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware

import os
import shutil

from task_queue.manager import create_task, get_tasks, get_task
from worker.processor import process_task
from fastapi.staticfiles import StaticFiles
from ia.engine import get_ai_info
from ia.model_loader import load_model
from history import get_history

# =====================================
# APP
# =====================================

app = FastAPI(
    title="MotionForge AI",
    version="1.0.0-beta.29"
)

@app.on_event("startup")
async def startup():

    load_model()
# =====================================
# ARQUIVOS ESTÁTICOS
# =====================================

app.mount(
    "/results",
    StaticFiles(directory="results"),
    name="results"
)
# =====================================
# CORS
# =====================================

app.add_middleware(

    CORSMiddleware,

    allow_origins=["*"],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)


# =====================================
# HOME
# =====================================

@app.get("/")
def home():

    return {

        "application": "MotionForge AI",

        "status": "online",

        "version": "1.0.0-beta.29"

    }



# =====================================
# HEALTH
# =====================================

@app.get("/health")
def health():

    return {

        "server": "online",

        "ai": "not_loaded",

        "queue": 0

    }
# =====================================
# IA
# =====================================

@app.get("/ai")
def ai_status():

    return get_ai_info()


# =====================================
# UPLOAD DE IMAGEM
# =====================================
# =====================================
# UPLOAD DE IMAGEM
# =====================================

@app.post("/upload")
async def upload_image(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...)
):
#@app.post("/upload")
#async def upload_image(
   # background_tasks: BackgroundTasks,
   # file: UploadFile = File(...)
#):
#async def upload_image(file: UploadFile = File(...)):


    # Cria a pasta uploads se não existir

    os.makedirs(
        "uploads",
        exist_ok=True
    )


    # Caminho onde a imagem será salva

    filepath = os.path.join(

        "uploads",

        file.filename

    )


    # Salva o arquivo

    with open(filepath, "wb") as buffer:

        shutil.copyfileobj(

            file.file,

            buffer

        )

# Cria uma tarefa na fila

    task = create_task(file.filename)
    background_tasks.add_task(process_task, task)
    #process_task(task)

    return {

        "success": True,

        "filename": file.filename,

        "path": filepath,

        "task": task

    }
    # Cria uma tarefa na fila

# =====================================
# =====================================
# LISTAR TAREFAS
# =====================================

@app.get("/tasks")
def tasks_list():

    return get_tasks()


# =====================================
# CONSULTAR UMA TAREFA
# =====================================

@app.get("/task/{task_id}")
def task_info(task_id: str):

    task = get_task(task_id)

    if task is None:

        return {
            "success": False,
            "message": "Tarefa não encontrada"
        }

    return task
    # =====================================
# HISTÓRICO
# =====================================

@app.get("/history")
def history_list():

    return get_history()