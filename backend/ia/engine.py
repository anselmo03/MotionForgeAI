"""
=========================================
 MotionForge AI
 Engine da IA
=========================================
"""

import ia.config as config


def get_ai_info():

    return {
        "name": config.MODEL_NAME,
        "loaded": config.MODEL_LOADED
    }