// ==========================================
// DATOS DE VIDEOS
// ==========================================
const videosData = [
    { 
        id: 'v1', 
        title: '🔥 This was Satisfying', 
        type: 'Basket', 
        src: 'assets/videos/video1.mp4', 
        duration: '0:15', 
        views: '504K',
        gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    { 
        id: 'v2', 
        title: '🎮 La Kill Más Épica de la Historia de Fortnite', 
        type: 'Gaming', 
        src: 'assets/videos/video2.mp4', 
        duration: '0:18', 
        views: '485K',
        gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    },
    { 
        id: 'v3', 
        title: '🎵 Como bailar salsa', 
        type: 'Música y baile', 
        src: 'assets/videos/video3.mp4', 
        duration: '0:15', 
        views: '149K',
        gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
    },
    { 
        id: 'v4', 
        title: '🍕 Receta deliciosa paso a paso', 
        type: 'Comida', 
        src: 'assets/videos/video4.mp4', 
        duration: '0:36', 
        views: '212K',
        gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    },
    { 
        id: 'v5', 
        title: '✈️ Viaje increíble por el mundo', 
        type: 'Viajes', 
        src: 'assets/videos/video5.mp4', 
        duration: '0:09', 
        views: '398K',
        gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    },
    { 
        id: 'v6', 
        title: '💪 Rutina de ejercicios efectiva', 
        type: 'Fitness', 
        src: 'assets/videos/video6.mp4', 
        duration: '7:20', 
        views: '120K',
        gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    }
];

// ==========================================
// PLANTILLAS DE COMENTARIOS
// ==========================================
const commentTemplates = [
    'Esto está brutal 🔥',
    'Me encantó, gracias por compartir 🙌',
    'Increíble edición 😱',
    'Qué nivel, bro! 💯',
    'Lo voy a intentar hoy mismo 💪',
    'Bárbaro ✨',
    'Demasiado duro 🌟',
    'Esto me alegró el día 😊',
    'Top, sigue posteando contenido así 👏',
    'No puedo parar de verlo 😂',
    'Brutal la calidad 🎯',
    'Se merece más vistas 🔥',
    'Excelente producción 👌',
    'Me inspiraste a comenzar un proyecto 💡',
    'Qué canción es esa? 🎵'
];

const commentUsers = [
    '@alex_dev',
    '@maria_tech',
    '@carlos_dev',
    '@ana_design',
    '@luis_crea',
    '@sofia_artist'
];

// ==========================================
// GENERAR COMENTARIOS ALEATORIOS
// ==========================================
function generateComments(count = 12) {
    const comments = [];
    const totalComments = count + Math.floor(Math.random() * 6);
    
    for (let i = 0; i < totalComments; i++) {
        const user = commentUsers[Math.floor(Math.random() * commentUsers.length)];
        const text = commentTemplates[Math.floor(Math.random() * commentTemplates.length)];
        comments.push({ user, text });
    }
    
    return comments;
}

// ==========================================
// CAMBIO DE TEMA
// ==========================================
function toggleTheme() {
    document.body.classList.toggle('light-mode');
    
    const icons = [
        document.getElementById('themeIcon'),
        document.getElementById('themeIconDesktop')
    ];
    
    const texts = [
        document.getElementById('themeText'),
        document.getElementById('themeTextDesktop')
    ];
    
    const isLightMode = document.body.classList.contains('light-mode');
    
    icons.forEach(icon => {
        if (icon) {
            icon.className = isLightMode ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
        }
    });
    
    texts.forEach(text => {
        if (text) {
            text.textContent = isLightMode ? 'Modo Claro' : 'Modo Oscuro';
        }
    });
    
    localStorage.setItem('theme', isLightMode ? 'light' : 'dark');
}

// Cargar tema guardado
function loadTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        const icons = [
            document.getElementById('themeIcon'),
            document.getElementById('themeIconDesktop')
        ];
        const texts = [
            document.getElementById('themeText'),
            document.getElementById('themeTextDesktop')
        ];
        
        icons.forEach(icon => {
            if (icon) icon.className = 'bi bi-sun-fill';
        });
        
        texts.forEach(text => {
            if (text) text.textContent = 'Modo Claro';
        });
    }
}

// ==========================================
// RENDERIZAR REELS
// ==========================================
function renderReels() {
    const reelsContainer = document.getElementById('reelsContainer');
    
    videosData.forEach((video, index) => {
        const comments = generateComments();
        const hoursAgo = 1 + Math.floor(Math.random() * 23);
        
        const reelCard = document.createElement('article');
        reelCard.className = 'reel-card';
        reelCard.dataset.id = video.id;
        
        reelCard.innerHTML = `
            <div class="video-wrapper">
                <video 
                    playsinline 
                    preload="metadata" 
                    loop 
                    muted 
                    id="video-${video.id}"
                    style="background: ${video.gradient};"
                >
                    <source src="${video.src}" type="video/mp4">
                    Tu navegador no soporta video.
                </video>
                
                <div class="video-overlay"></div>
                
                <div class="video-info-overlay">
                    <h6>${video.title}</h6>
                    <small>${video.type} • ${video.views} vistas • ${video.duration}</small>
                </div>
                
                <div class="video-controls">
                    <button class="btn-video-control btn-fullscreen" title="Pantalla completa">
                        <i class="bi bi-arrows-fullscreen"></i>
                    </button>
                    <button class="btn-video-control btn-mini" title="Mini reproductor">
                        <i class="bi bi-pip"></i>
                    </button>
                </div>
            </div>
            
            <div class="reel-meta">
                <div class="reel-meta-info">
                    <h5>${video.title}</h5>
                    <p class="description">Contenido recomendado · ${video.type}</p>
                    <small class="stats">
                        <i class="bi bi-eye"></i> ${video.views} vistas • 
                        <i class="bi bi-clock"></i> subida hace ${hoursAgo}h
                    </small>
                </div>
                
                <div class="reel-actions">
                    <button class="btn-reel-action like-btn">
                        <i class="bi bi-heart"></i>
                        <span>0</span>
                    </button>
                    <button class="btn-reel-action comment-toggle">
                        <i class="bi bi-chat"></i>
                        <span>${comments.length}</span>
                    </button>
                    <button class="btn-reel-action share-btn">
                        <i class="bi bi-share"></i>
                        <span>Compartir</span>
                    </button>
                </div>
                
                <div class="comments-section">
                    <div class="comments-list">
                        ${comments.map(comment => `
                            <div class="comment-item">
                                <div class="comment-avatar">
                                    ${comment.user.replace('@', '').charAt(0).toUpperCase()}
                                </div>
                                <div class="comment-body">
                                    <strong>${comment.user}</strong> ${comment.text}
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="add-comment-form">
                        <input 
                            type="text" 
                            class="comment-input" 
                            placeholder="Añadir comentario..."
                        >
                        <button class="btn-send-comment">
                            <i class="bi bi-send-fill"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        reelsContainer.appendChild(reelCard);
    });
}

// ==========================================
// INTERSECTION OBSERVER (Reproducir video visible)
// ==========================================
function setupVideoObserver() {
    const options = {
        root: document.querySelector('.explore-feed'),
        threshold: 0.6
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target.querySelector('video');
            if (!video) return;
            
            if (entry.isIntersecting) {
                video.muted = false;
                video.play().catch(() => {
                    video.muted = true;
                    video.play().catch(() => {});
                });
            } else {
                video.pause();
            }
        });
    }, options);
    
    document.querySelectorAll('.reel-card').forEach(reel => {
        observer.observe(reel);
    });
}

// ==========================================
// ACTIVAR FUNCIONALIDADES DE REELS
// ==========================================
function activateReelFunctions() {
    // Likes
    document.querySelectorAll('.like-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const countSpan = btn.querySelector('span');
            let count = parseInt(countSpan.textContent);
            
            if (btn.classList.toggle('liked')) {
                btn.querySelector('i').className = 'bi bi-heart-fill';
                countSpan.textContent = count + 1;
            } else {
                btn.querySelector('i').className = 'bi bi-heart';
                countSpan.textContent = Math.max(0, count - 1);
            }
        });
    });
    
    // Toggle comentarios
    document.querySelectorAll('.comment-toggle').forEach(btn => {
        btn.addEventListener('click', () => {
            const reel = btn.closest('.reel-card');
            const commentsSection = reel.querySelector('.comments-section');
            
            if (commentsSection.style.display === 'none') {
                commentsSection.style.display = 'block';
                const commentsList = commentsSection.querySelector('.comments-list');
                commentsList.scrollTop = commentsList.scrollHeight;
            } else {
                commentsSection.style.display = 'none';
            }
        });
    });
    
    // Añadir comentario
    document.querySelectorAll('.add-comment-form').forEach(form => {
        const input = form.querySelector('.comment-input');
        const btn = form.querySelector('.btn-send-comment');
        
        const addComment = () => {
            const text = input.value.trim();
            if (!text) return;
            
            const reel = form.closest('.reel-card');
            const commentsList = reel.querySelector('.comments-list');
            const commentToggle = reel.querySelector('.comment-toggle span');
            
            const newComment = document.createElement('div');
            newComment.className = 'comment-item';
            newComment.innerHTML = `
                <div class="comment-avatar">T</div>
                <div class="comment-body">
                    <strong>@tu</strong> ${text}
                </div>
            `;
            
            commentsList.appendChild(newComment);
            input.value = '';
            
            const currentCount = parseInt(commentToggle.textContent);
            commentToggle.textContent = currentCount + 1;
            
            commentsList.scrollTop = commentsList.scrollHeight;
        };
        
        btn.addEventListener('click', addComment);
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') addComment();
        });
    });
    
    // Compartir
    document.querySelectorAll('.share-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showNotification('🔗 Enlace copiado al portapapeles', 'success');
        });
    });
    
    // Pantalla completa
    document.querySelectorAll('.btn-fullscreen').forEach(btn => {
        btn.addEventListener('click', () => {
            const reel = btn.closest('.reel-card');
            const video = reel.querySelector('video');
            
            if (!document.fullscreenElement) {
                reel.requestFullscreen().catch(() => {});
            } else {
                document.exitFullscreen();
            }
        });
    });
    
    // Mini player
    document.querySelectorAll('.btn-mini').forEach(btn => {
        btn.addEventListener('click', () => {
            const reel = btn.closest('.reel-card');
            const video = reel.querySelector('video');
            openMiniPlayer(video);
        });
    });
}

// ==========================================
// MINI PLAYER
// ==========================================
function openMiniPlayer(sourceVideo) {
    const miniPlayer = document.getElementById('miniPlayer');
    const miniVideo = document.getElementById('miniVideo');
    
    miniVideo.src = sourceVideo.currentSrc || sourceVideo.querySelector('source')?.src;
    miniVideo.currentTime = sourceVideo.currentTime || 0;
    miniVideo.muted = false;
    
    miniPlayer.classList.add('active');
    miniVideo.play().catch(() => {});
    
    // Pausar otros videos
    document.querySelectorAll('.reel-card video').forEach(v => {
        if (v !== miniVideo) v.pause();
    });
}

function closeMiniPlayer() {
    const miniPlayer = document.getElementById('miniPlayer');
    const miniVideo = document.getElementById('miniVideo');
    
    miniVideo.pause();
    miniPlayer.classList.remove('active');
    miniVideo.src = '';
}

// Click en mini player para pausar/reproducir
document.addEventListener('DOMContentLoaded', () => {
    const miniVideo = document.getElementById('miniVideo');
    if (miniVideo) {
        miniVideo.addEventListener('click', () => {
            if (miniVideo.paused) {
                miniVideo.play().catch(() => {});
            } else {
                miniVideo.pause();
            }
        });
    }
});

// ==========================================
// NAVEGACIÓN CON TECLADO
// ==========================================
function setupKeyboardNavigation() {
    let currentIndex = 0;
    const reels = Array.from(document.querySelectorAll('.reel-card'));
    
    function goToIndex(index) {
        if (index < 0) index = 0;
        if (index >= reels.length) index = reels.length - 1;
        currentIndex = index;
        reels[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            goToIndex(currentIndex + 1);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            goToIndex(currentIndex - 1);
        } else if (e.key === 'Escape') {
            if (document.fullscreenElement) {
                document.exitFullscreen();
            }
            closeMiniPlayer();
        }
    });
}

// ==========================================
// NOTIFICACIONES
// ==========================================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.style.minWidth = '300px';
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ==========================================
// INICIALIZACIÓN
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
    renderReels();
    setupVideoObserver();
    activateReelFunctions();
    setupKeyboardNavigation();
    
    // Reproducir primer video automáticamente
    setTimeout(() => {
        const firstVideo = document.querySelector('.reel-card video');
        if (firstVideo) {
            firstVideo.muted = false;
            firstVideo.play().catch(() => {
                firstVideo.muted = true;
                firstVideo.play().catch(() => {});
            });
        }
    }, 500);
});