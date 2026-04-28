from groq import Groq
from dotenv import load_dotenv
import os

load_dotenv()

client = Groq(api_key=os.getenv('GROQ_API_KEY'))

def analyze_content(data):
    prompt = f"""
Eres un experto en marketing de contenido y análisis de redes sociales.
Analiza estos datos y responde EXACTAMENTE en este formato, sin agregar nada extra:

PLATAFORMA: {data.get('platform', 'No especificada')}
TÍTULO: {data.get('title', 'No especificado')}
VISTAS: {data.get('views', 'No especificadas')} | LIKES: {data.get('likes', 'No especificados')} | COMENTARIOS: {data.get('comments', 'No especificados')} | DURACIÓN: {data.get('duration', 'No especificada')}

---ÉXITO---
[Explica en 3-4 puntos concretos por qué tuvo éxito]

---HOOK---
[Explica qué técnicas de enganche usó en los primeros segundos]

---PATRONES---
[Lista los patrones clave que identificas]

---REPLICAR---
[Da 3-4 acciones concretas que puedo hacer yo]

---PUNTUACIÓN---
[Número del 1 al 10] — [Justificación breve]
"""
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}]
        )
        return {
            "success": True,
            "analysis": response.choices[0].message.content
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


def analyze_content_deep(data, transcript):
    prompt = f"""
Eres un experto en análisis de contenido de video, marketing y producción audiovisual.
Tienes acceso a la transcripción completa del video. Analiza TODO en detalle.

TÍTULO: {data.get('title', 'No especificado')}
PLATAFORMA: {data.get('platform', 'YouTube')}
VISTAS: {data.get('views', 'No especificadas')} | LIKES: {data.get('likes', 'No especificados')} | DURACIÓN: {data.get('duration', 'No especificada')}

TRANSCRIPCIÓN COMPLETA:
{transcript}

Responde EXACTAMENTE en este formato:

---HOOK---
[Analiza los primeros 30 segundos: qué dice exactamente, cómo engancha, qué promesa hace al espectador]

---CONTENIDO---
[Analiza el contenido del video: qué temas cubre, cómo los explica, qué ejemplos usa, qué tan claro es]

---DIALOGO---
[Analiza cómo habla: tono, ritmo, vocabulario, si usa humor, si es formal o informal, cómo se conecta con la audiencia]

---ESTRUCTURA---
[Analiza cómo está estructurado: intro, desarrollo, cierre, transiciones entre temas, duración de cada sección]

---PRODUCCION---
[Infiere el estilo de producción basándote en el diálogo: si hay cortes rápidos, si usa pantalla, si hay música, el ritmo visual]

---ÉXITO---
[Explica con precisión por qué este video específico tuvo éxito basándote en la transcripción]

---REPLICAR---
[Da 5 acciones muy concretas y específicas que puedo aplicar en mis videos de programación]

---PUNTUACIÓN---
[Número del 1 al 10] — [Justificación detallada]
"""
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            max_tokens=4000
        )
        return {
            "success": True,
            "analysis": response.choices[0].message.content
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


def analyze_creator(data):
    prompt = f"""
Eres un experto en marketing de contenido y growth de redes sociales.
Analiza este perfil y responde EXACTAMENTE en este formato, sin agregar nada extra:

CREADOR: {data.get('name', 'No especificado')}
PLATAFORMA: {data.get('platform', 'No especificada')}
NICHO: {data.get('niche', 'No especificado')}
SEGUIDORES: {data.get('followers', 'No especificados')} | VIDEOS: {data.get('videos', 'No especificado')} | FRECUENCIA: {data.get('frequency', 'No especificada')} | AÑOS ACTIVO: {data.get('years', 'No especificado')}

---ÉXITO---
[Explica en 3-4 puntos por qué este creador tiene tanto éxito]

---ESTRATEGIA---
[Describe la estrategia de contenido que usa]

---PATRONES---
[Lista los patrones que repite en sus videos más exitosos]

---FORTALEZAS---
[Lista las fortalezas clave de su marca personal]

---REPLICAR---
[Da 3-4 acciones concretas que puedo aplicar yo]

---PUNTUACIÓN---
[Número del 1 al 10] — [Justificación breve]
"""
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}]
        )
        return {
            "success": True,
            "analysis": response.choices[0].message.content
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


def analyze_flyer(data):
    prompt = f"""
Eres un experto en marketing visual y copywriting.
Analiza este brief y responde EXACTAMENTE en este formato, sin agregar nada extra:

PRODUCTO: {data.get('product', 'No especificado')}
AUDIENCIA: {data.get('audience', 'No especificado')}
TIPO: {data.get('type', 'No especificado')}
OBJETIVO: {data.get('goal', 'No especificado')}

---HOOK---
[Cómo captar atención en los primeros 3 segundos]

---ESTRUCTURA---
[Estructura recomendada paso a paso]

---COPY---
[Texto principal y CTA que usarías]

---VISUAL---
[Colores, estilo y elementos visuales recomendados]

---ERRORES---
[3 errores comunes a evitar]

---HEADLINES---
[3 variaciones de título o headline para probar]

---CONSEJO---
[Consejo final para maximizar resultados]
"""
    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}]
        )
        return {
            "success": True,
            "analysis": response.choices[0].message.content
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }


def get_transcript(video_id):
    try:
        from youtube_transcript_api import YouTubeTranscriptApi
        transcript_list = YouTubeTranscriptApi.get_transcript(video_id, languages=['es', 'en'])
        full_text = ' '.join([item['text'] for item in transcript_list])
        # Limitar a 6000 caracteres para no exceder el contexto
        return full_text[:6000]
    except Exception:
        return None


def get_youtube_data(url):
    import re
    from googleapiclient.discovery import build

    youtube_key = os.getenv('YOUTUBE_API_KEY')

    video_id = None
    patterns = [
        r'v=([a-zA-Z0-9_-]{11})',
        r'youtu\.be/([a-zA-Z0-9_-]{11})',
        r'shorts/([a-zA-Z0-9_-]{11})'
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            video_id = match.group(1)
            break

    if not video_id:
        return {"success": False, "error": "URL de YouTube no válida"}

    try:
        youtube = build('youtube', 'v3', developerKey=youtube_key)
        req = youtube.videos().list(
            part='snippet,statistics,contentDetails',
            id=video_id
        )
        response = req.execute()

        if not response['items']:
            return {"success": False, "error": "Video no encontrado"}

        video = response['items'][0]
        snippet = video['snippet']
        stats = video['statistics']
        details = video['contentDetails']

        duration_raw = details['duration']
        duration_match = re.match(r'PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', duration_raw)
        hours = int(duration_match.group(1) or 0)
        minutes = int(duration_match.group(2) or 0)
        seconds = int(duration_match.group(3) or 0)
        if hours > 0:
            duration = f"{hours}:{minutes:02d}:{seconds:02d}"
        else:
            duration = f"{minutes}:{seconds:02d}"

        data = {
            'platform': 'YouTube',
            'title': snippet.get('title', ''),
            'description': snippet.get('description', '')[:500],
            'hashtags': ' '.join(['#' + t for t in snippet.get('tags', [])[:10]]),
            'views': f"{int(stats.get('viewCount', 0)):,}",
            'likes': f"{int(stats.get('likeCount', 0)):,}",
            'comments': f"{int(stats.get('commentCount', 0)):,}",
            'duration': duration
        }

        # Intentar obtener transcripción
        transcript = get_transcript(video_id)

        if transcript:
            result = analyze_content_deep(data, transcript)
            result['has_transcript'] = True
        else:
            result = analyze_content(data)
            result['has_transcript'] = False

        result['video_data'] = data
        return result

    except Exception as e:
        return {"success": False, "error": str(e)}