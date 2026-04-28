const API_URL = 'http://127.0.0.1:5000';

let currentId = null;

document.addEventListener('DOMContentLoaded', () => {
    loadHistory();
});

// FORMATEAR ANÁLISIS
function formatAnalysis(text) {
    return text
        .replace(/---ÉXITO---/g, '<div class="analysis-section"><div class="analysis-tag">🎯 Por qué tuvo éxito</div>')
        .replace(/---HOOK---/g, '</div><div class="analysis-section"><div class="analysis-tag">🪝 Técnicas de hook</div>')
        .replace(/---PATRONES---/g, '</div><div class="analysis-section"><div class="analysis-tag">🔁 Patrones identificados</div>')
        .replace(/---REPLICAR---/g, '</div><div class="analysis-section"><div class="analysis-tag">✅ Qué replicar</div>')
        .replace(/---PUNTUACIÓN---/g, '</div><div class="analysis-section"><div class="analysis-tag">⭐ Puntuación</div>')
        .replace(/---ESTRATEGIA---/g, '</div><div class="analysis-section"><div class="analysis-tag">📊 Estrategia de contenido</div>')
        .replace(/---FORTALEZAS---/g, '</div><div class="analysis-section"><div class="analysis-tag">💪 Fortalezas</div>')
        .replace(/---ESTRUCTURA---/g, '</div><div class="analysis-section"><div class="analysis-tag">📋 Estructura recomendada</div>')
        .replace(/---COPY---/g, '</div><div class="analysis-section"><div class="analysis-tag">✍️ Texto y CTA</div>')
        .replace(/---VISUAL---/g, '</div><div class="analysis-section"><div class="analysis-tag">🎨 Estilo visual</div>')
        .replace(/---ERRORES---/g, '</div><div class="analysis-section"><div class="analysis-tag">⚠️ Errores a evitar</div>')
        .replace(/---HEADLINES---/g, '</div><div class="analysis-section"><div class="analysis-tag">📣 Headlines para probar</div>')
        .replace(/---CONSEJO---/g, '</div><div class="analysis-section"><div class="analysis-tag">💡 Consejo final</div>')
        .replace(/---CONTENIDO---/g, '</div><div class="analysis-section"><div class="analysis-tag">📝 Contenido del video</div>')
        .replace(/---DIALOGO---/g, '</div><div class="analysis-section"><div class="analysis-tag">🎙️ Diálogo y tono</div>')
        .replace(/---PRODUCCION---/g, '</div><div class="analysis-section"><div class="analysis-tag">🎬 Estilo de producción</div>')
        .replace(/\n/g, '<br>')
        + '</div>';
}

// ANALIZAR VIDEO
async function analyzeContent() {
    const data = {
        platform: document.getElementById('platform').value,
        title: document.getElementById('title').value,
        description: document.getElementById('description').value,
        hashtags: document.getElementById('hashtags').value,
        views: document.getElementById('views').value,
        likes: document.getElementById('likes').value,
        comments: document.getElementById('comments').value,
        duration: document.getElementById('duration').value
    };

    if (!data.title) {
        alert('Por favor ingresa al menos el título del video');
        return;
    }

    const btn = document.getElementById('analyze-btn');
    const resultCard = document.getElementById('result-card');
    const resultContent = document.getElementById('result-content');

    btn.disabled = true;
    btn.textContent = 'Analizando...';
    resultCard.style.display = 'block';
    resultContent.innerHTML = `
        <div class="loading-container">
            <div class="loading-dots">
                <span></span><span></span><span></span>
            </div>
            Analizando el contenido con IA...
        </div>
    `;

    try {
        const response = await fetch(`${API_URL}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            resultContent.innerHTML = formatAnalysis(result.analysis);
            document.getElementById('result-platform').textContent = data.platform;
            loadHistory();
        } else {
            resultContent.textContent = 'Error al analizar. Intenta de nuevo.';
        }

    } catch (error) {
        resultContent.textContent = 'Error de conexión. Asegúrate de que el servidor está corriendo.';
    }

    btn.disabled = false;
    btn.textContent = 'Analizar video';
}

// ANALIZAR CREADOR
async function analyzeCreator() {
    const data = {
        name: document.getElementById('creator-name').value,
        platform: document.getElementById('creator-platform').value,
        niche: document.getElementById('creator-niche').value,
        followers: document.getElementById('creator-followers').value,
        videos: document.getElementById('creator-videos').value,
        frequency: document.getElementById('creator-frequency').value,
        years: document.getElementById('creator-years').value,
        bio: document.getElementById('creator-bio').value,
        top_videos: document.getElementById('creator-top-videos').value
    };

    if (!data.name) {
        alert('Por favor ingresa el nombre del creador');
        return;
    }

    const resultCard = document.getElementById('creator-result-card');
    const resultContent = document.getElementById('creator-result-content');

    resultCard.style.display = 'block';
    resultContent.innerHTML = `
        <div class="loading-container">
            <div class="loading-dots">
                <span></span><span></span><span></span>
            </div>
            Analizando el perfil del creador...
        </div>
    `;

    try {
        const response = await fetch(`${API_URL}/analyze-creator`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            resultContent.innerHTML = formatAnalysis(result.analysis);
            document.getElementById('creator-result-platform').textContent = data.platform;
        } else {
            resultContent.textContent = 'Error al analizar. Intenta de nuevo.';
        }

    } catch (error) {
        resultContent.textContent = 'Error de conexión. Asegúrate de que el servidor está corriendo.';
    }
}

// ANALIZAR FLYER
async function analyzeFlyer() {
    const data = {
        product: document.getElementById('flyer-product').value,
        audience: document.getElementById('flyer-audience').value,
        type: document.getElementById('flyer-type').value,
        goal: document.getElementById('flyer-goal').value,
        extra: document.getElementById('flyer-extra').value
    };

    if (!data.product) {
        alert('Por favor ingresa qué quieres promocionar');
        return;
    }

    const resultCard = document.getElementById('flyer-result-card');
    const resultContent = document.getElementById('flyer-result-content');

    resultCard.style.display = 'block';
    resultContent.innerHTML = `
        <div class="loading-container">
            <div class="loading-dots">
                <span></span><span></span><span></span>
            </div>
            Creando tu estrategia de marketing...
        </div>
    `;

    try {
        const response = await fetch(`${API_URL}/analyze-flyer`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            resultContent.innerHTML = formatAnalysis(result.analysis);
            document.getElementById('flyer-result-platform').textContent = data.type;
        } else {
            resultContent.textContent = 'Error al analizar. Intenta de nuevo.';
        }

    } catch (error) {
        resultContent.textContent = 'Error de conexión. Asegúrate de que el servidor está corriendo.';
    }
}

// ANALIZAR POR URL
async function analyzeUrl() {
    const url = document.getElementById('url-input').value;

    if (!url) {
        alert('Por favor ingresa una URL de YouTube');
        return;
    }

    const resultCard = document.getElementById('url-result-card');
    const resultContent = document.getElementById('url-result-content');
    const videoData = document.getElementById('url-video-data');

    resultCard.style.display = 'block';
    videoData.innerHTML = '';
    resultContent.innerHTML = `
        <div class="loading-container">
            <div class="loading-dots">
                <span></span><span></span><span></span>
            </div>
            Obteniendo transcripción y analizando contenido...
        </div>
    `;

    try {
        const response = await fetch(`${API_URL}/analyze-url`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ url })
        });

        const result = await response.json();

        if (result.success) {
            const d = result.video_data;
            videoData.innerHTML = `
                <div class="url-video-info">
                    <div class="url-video-title">${d.title}</div>
                    <div class="url-video-stats">
                        <span>👁 ${d.views} vistas</span>
                        <span>👍 ${d.likes} likes</span>
                        <span>💬 ${d.comments} comentarios</span>
                        <span>⏱ ${d.duration}</span>
                        ${result.has_transcript ? '<span class="transcript-badge">📄 Transcripción obtenida</span>' : '<span class="transcript-badge no-transcript">⚠️ Sin transcripción</span>'}
                    </div>
                </div>
            `;
            resultContent.innerHTML = formatAnalysis(result.analysis);
        } else {
            resultContent.textContent = `Error: ${result.error}`;
            videoData.innerHTML = '';
        }

    } catch (error) {
        resultContent.textContent = 'Error de conexión. Asegúrate de que el servidor está corriendo.';
    }
}

// CARGAR HISTORIAL
async function loadHistory() {
    try {
        const response = await fetch(`${API_URL}/history`);
        const analyses = await response.json();
        renderHistory(analyses);
    } catch (error) {
        console.error('Error cargando historial');
    }
}

// RENDERIZAR HISTORIAL
function renderHistory(analyses) {
    const list = document.getElementById('history-list');

    if (analyses.length === 0) {
        list.innerHTML = `
            <div style="padding: 20px; text-align: center; color: rgba(255,255,255,0.3); font-size: 0.8rem;">
                Sin análisis aún
            </div>
        `;
        return;
    }

    list.innerHTML = analyses.map(a => `
        <div class="history-item ${currentId === a.id ? 'active' : ''}" onclick="loadAnalysis(${a.id})">
            <div class="history-item-title">${a.title || 'Sin título'}</div>
            <div class="history-item-meta">
                <span class="platform-badge">${a.platform}</span>
                <span>${a.created_at}</span>
            </div>
            <button class="delete-btn" onclick="deleteAnalysis(event, ${a.id})">✕</button>
        </div>
    `).join('');
}

// CARGAR ANÁLISIS DEL HISTORIAL
async function loadAnalysis(id) {
    currentId = id;

    try {
        const response = await fetch(`${API_URL}/history/${id}`);
        const analysis = await response.json();

        document.getElementById('platform').value = analysis.platform;
        document.getElementById('title').value = analysis.title || '';
        document.getElementById('description').value = analysis.description || '';
        document.getElementById('hashtags').value = analysis.hashtags || '';
        document.getElementById('views').value = analysis.views || '';
        document.getElementById('likes').value = analysis.likes || '';
        document.getElementById('comments').value = analysis.comments || '';
        document.getElementById('duration').value = analysis.duration || '';

        const resultCard = document.getElementById('result-card');
        const resultContent = document.getElementById('result-content');
        resultCard.style.display = 'block';
        resultContent.innerHTML = formatAnalysis(analysis.result);
        document.getElementById('result-platform').textContent = analysis.platform;

        switchSection('videos');
        document.querySelectorAll('.history-item').forEach(item => item.classList.remove('active'));
        event.currentTarget.classList.add('active');

    } catch (error) {
        console.error('Error cargando análisis');
    }
}

// ELIMINAR ANÁLISIS
async function deleteAnalysis(event, id) {
    event.stopPropagation();

    try {
        await fetch(`${API_URL}/history/${id}`, { method: 'DELETE' });
        if (currentId === id) {
            currentId = null;
            document.getElementById('result-card').style.display = 'none';
        }
        loadHistory();
    } catch (error) {
        console.error('Error eliminando análisis');
    }
}

// NUEVO ANÁLISIS
function newAnalysis() {
    currentId = null;
    document.getElementById('title').value = '';
    document.getElementById('description').value = '';
    document.getElementById('hashtags').value = '';
    document.getElementById('views').value = '';
    document.getElementById('likes').value = '';
    document.getElementById('comments').value = '';
    document.getElementById('duration').value = '';
    document.getElementById('result-card').style.display = 'none';
    document.querySelectorAll('.history-item').forEach(i => i.classList.remove('active'));
}

// CAMBIAR SECCIÓN
function switchSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active-section'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));

    document.getElementById(`section-${section}`).classList.add('active-section');

    const titles = {
        'videos': 'Analizador de videos',
        'creadores': 'Analizador de creadores',
        'flyers': 'Consultor de marketing',
        'url': 'Analizar por URL'
    };

    document.getElementById('topbar-section').textContent = titles[section];

    document.querySelectorAll('.nav-item').forEach(item => {
        if (item.getAttribute('onclick') === `switchSection('${section}')`) {
            item.classList.add('active');
        }
    });
}

// TOGGLE SIDEBAR MOBILE
function toggleSidebar() {
    document.querySelector('.sidebar').classList.toggle('open');
    document.querySelector('.sidebar-overlay').classList.toggle('open');
}