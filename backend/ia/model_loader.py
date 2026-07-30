"""
=========================================
 MotionForge AI
 Carregador de Modelos
=========================================
"""

from ia import config


def load_model():

    print("--------------------------------")
    print("Carregando IA...")
    print(config.MODEL_NAME)
    print("--------------------------------")

    # Simulação de carregamento
    config.MODEL_LOADED = True

    print("IA carregada com sucesso!")

    return True