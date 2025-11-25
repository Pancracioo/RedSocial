// ==========================================
// VARIABLES GLOBALES
// ==========================================
let pollData = null;
let imagePreview = null;
let videoPreview = null;
let currentLocation = null;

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
    
    // Guardar preferencia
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
// GESTIÓN DE ENCUESTAS
// ==========================================
function addPollOption() {
    const container = document.getElementById('pollOptionsContainer');
    const optionCount = container.querySelectorAll('.poll-option-input').length + 1;
    
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'form-control poll-input mb-2 poll-option-input';
    input.placeholder = `Opción ${optionCount}`;
    
    container.appendChild(input);
}

function createPoll() {
    const question = document.getElementById('pollQuestion').value.trim();
    const optionInputs = document.querySelectorAll('.poll-option-input');
    const options = Array.from(optionInputs)
        .map(input => input.value.trim())
        .filter(val => val !== '');

    if (!question || options.length < 2) {
        showNotification('Debes escribir una pregunta y al menos 2 opciones', 'warning');
        return;
    }

    pollData = {
        question,
        options: options.map(opt => ({ text: opt, votes: 0 })),
        totalVotes: 0
    };

    showNotification('✅ Encuesta creada. Ahora publica tu post.', 'success');
    
    // Limpiar modal
    document.getElementById('pollQuestion').value = '';
    document.getElementById('pollOptionsContainer').innerHTML = `
        <input type="text" class="form-control poll-input mb-2 poll-option-input" placeholder="Opción 1">
        <input type="text" class="form-control poll-input mb-2 poll-option-input" placeholder="Opción 2">
    `;
}

// ==========================================
// GENERAR COMENTARIOS AUTOMÁTICOS
// ==========================================
function generateComments() {
    const commentTemplates = [
        { user: '@alex_dev', texts: ['Muy duro ese post 🔥', 'Excelente contenido 👍', 'Me encanta este proyecto 😍', 'Esto está increíble 🚀'] },
        { user: '@maria_tech', texts: ['Brutal! 💯', 'Qué genial esto! ✨', 'Necesitaba ver esto 🙌', 'Totalmente de acuerdo 👏'] },
        { user: '@carlos_dev', texts: ['Impresionante trabajo 🎯', 'Esto sí que es calidad 🌟', 'Me fascina tu estilo 👌', 'Sigue así! 🔥'] },
        { user: '@ana_design', texts: ['Wow, me dejaste sin palabras 😱', 'Esto es arte puro 🎨', 'Inspirador! 💫', 'Qué nivel! 🏆'] }
    ];

    const comments = [];
    const selectedUsers = commentTemplates.sort(() => 0.5 - Math.random()).slice(0, 4);

    selectedUsers.forEach(user => {
        const randomText = user.texts[Math.floor(Math.random() * user.texts.length)];
        comments.push(`
            <div class="comment-item">
                <strong class="text-danger">${user.user}:</strong> ${randomText}
            </div>
        `);
    });

    return comments.join('');
}

// ==========================================
// GENERAR VIDEOS
// ==========================================
function generateVideos() {
    const videoGrid = document.getElementById('videoGrid');
    const videos = [
        { title: '🔥 Video Viral del Día', views: '504K', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
        { title: '🎮 Gaming Highlights', views: '485K', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
        { title: '🎵 Música Trending', views: '149K', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
        { title: '🍕 Recetas Deliciosas', views: '212K', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
        { title: '✈️ Viajes Increíbles', views: '398K', gradient: 'linear-gradient(135deg, #30cfd0 0%, #330867 100%)' },
        { title: '💪 Rutinas Fitness', views: '120K', gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)' }
    ];

    videoGrid.innerHTML = '';

    videos.forEach(video => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4 col-12';
        col.innerHTML = `
            <div class="video-card">
                <div class="video-thumbnail" style="background: ${video.gradient}">
                    <i class="bi bi-play-circle" style="font-size: 3rem;"></i>
                </div>
                <div class="video-info">
                    <h6 class="mb-1 fw-bold">${video.title}</h6>
                    <small class="text-muted">
                        <i class="bi bi-eye"></i> ${video.views} vistas
                    </small>
                </div>
            </div>
        `;
        videoGrid.appendChild(col);
    });
}

// ==========================================
// CREAR NUEVO POST
// ==========================================
function createNewPost(text, media) {
    const postsContainer = document.getElementById('postsContainer');
    const autoComments = generateComments();
    
    const article = document.createElement('article');
    article.className = 'card post-card mb-3';
    
    let mediaHTML = '';
    
    if (currentLocation) {
        mediaHTML += `
            <div class="mb-3">
                <span class="badge bg-secondary">
                    <i class="bi bi-geo-alt-fill"></i> ${currentLocation}
                </span>
            </div>
        `;
    }
    
    if (imagePreview) {
        mediaHTML += `<img src="${imagePreview}" alt="Post" class="post-image mb-3">`;
    }
    
    if (videoPreview) {
        mediaHTML += `<video src="${videoPreview}" class="post-image mb-3" controls></video>`;
    }
    
    if (pollData) {
        let pollHTML = `
            <div class="poll-container p-3 mb-3" style="background-color: var(--bg-tertiary); border-radius: 1rem;">
                <strong class="d-block mb-3">${pollData.question}</strong>
        `;
        
        pollData.options.forEach((opt, idx) => {
            pollHTML += `
                <div class="poll-option mb-2 p-3" data-index="${idx}" style="background-color: var(--bg-secondary); border-radius: 0.5rem; cursor: pointer; position: relative; overflow: hidden;">
                    <div class="poll-bar" style="position: absolute; top: 0; left: 0; height: 100%; width: 0%; background: linear-gradient(90deg, var(--accent-red), #ff5555); opacity: 0.3; transition: width 0.5s ease;"></div>
                    <div class="poll-text d-flex justify-content-between" style="position: relative; z-index: 1;">
                        <span>${opt.text}</span>
                        <span class="poll-percentage fw-bold" style="color: var(--accent-red);">0%</span>
                    </div>
                </div>
            `;
        });
        
        pollHTML += `<small class="text-muted poll-info">0 votos • Termina en 7 días</small></div>`;
        mediaHTML += pollHTML;
    }
    
    article.innerHTML = `
        <div class="card-body">
            <div class="d-flex justify-content-between align-items-start mb-3">
                <div class="d-flex gap-3">
                    <div class="avatar-circle">T</div>
                    <div>
                        <h6 class="mb-0 fw-bold">Tú</h6>
                        <small class="text-muted">@tu · Ahora</small>
                    </div>
                </div>
                <button class="btn btn-link text-muted p-0">
                    <i class="bi bi-three-dots"></i>
                </button>
            </div>
            
            <p class="post-text mb-3">${text || ''}</p>
            
            ${mediaHTML}
            
            <div class="post-actions-bar">
                <button class="btn-action like-btn">
                    <i class="bi bi-heart"></i>
                    <span>0</span>
                </button>
                <button class="btn-action comment-btn">
                    <i class="bi bi-chat"></i>
                    <span>4</span>
                </button>
                <button class="btn-action repost-btn">
                    <i class="bi bi-arrow-repeat"></i>
                    <span>0</span>
                </button>
                <button class="btn-action delete-btn">
                    <i class="bi bi-trash"></i>
                </button>
            </div>

            <div class="comments-section d-none">
                ${autoComments}
            </div>

            <div class="comment-input-group mt-3">
                <input type="text" class="form-control comment-input" placeholder="Escribe un comentario...">
                <button class="btn-send-comment">
                    <i class="bi bi-send-fill"></i>
                </button>
            </div>
        </div>
    `;
    
    postsContainer.insertBefore(article, postsContainer.firstChild);
    
    // Activar funcionalidades
    activatePostFunctions(article);
    
    if (pollData) {
        activatePoll(article);
    }
    
    // Limpiar
    imagePreview = null;
    videoPreview = null;
    pollData = null;
    currentLocation = null;
}

// ==========================================
// ACTIVAR FUNCIONES DE POST
// ==========================================
function activatePostFunctions(post) {
    const likeBtn = post.querySelector('.like-btn');
    const commentBtn = post.querySelector('.comment-btn');
    const repostBtn = post.querySelector('.repost-btn');
    const deleteBtn = post.querySelector('.delete-btn');
    const sendCommentBtn = post.querySelector('.btn-send-comment');
    const commentInput = post.querySelector('.comment-input');
    const commentsSection = post.querySelector('.comments-section');

    // Like
    if (likeBtn) {
        likeBtn.addEventListener('click', () => {
            const span = likeBtn.querySelector('span');
            let count = parseInt(span.textContent);
            
            if (likeBtn.classList.toggle('liked')) {
                likeBtn.querySelector('i').className = 'bi bi-heart-fill';
                span.textContent = count + 1;
            } else {
                likeBtn.querySelector('i').className = 'bi bi-heart';
                span.textContent = Math.max(0, count - 1);
            }
        });
    }

    // Comentarios
    if (commentBtn) {
        commentBtn.addEventListener('click', () => {
            commentsSection.classList.toggle('d-none');
        });
    }

    // Enviar comentario
    if (sendCommentBtn && commentInput) {
        const sendComment = () => {
            const text = commentInput.value.trim();
            if (!text) return;

            const newComment = document.createElement('div');
            newComment.className = 'comment-item';
            newComment.innerHTML = `<strong class="text-danger">@tu:</strong> ${text}`;
            
            commentsSection.appendChild(newComment);
            commentInput.value = '';
            
            const commentCount = commentBtn.querySelector('span');
            commentCount.textContent = parseInt(commentCount.textContent) + 1;
        };

        sendCommentBtn.addEventListener('click', sendComment);
        commentInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendComment();
        });
    }

    // Repost
    if (repostBtn) {
        repostBtn.addEventListener('click', () => {
            const span = repostBtn.querySelector('span');
            span.textContent = parseInt(span.textContent) + 1;
            showNotification('Has republicado esta publicación ✅', 'success');
        });
    }

    // Eliminar
    if (deleteBtn) {
        deleteBtn.addEventListener('click', () => {
            if (confirm('¿Seguro que deseas eliminar esta publicación?')) {
                post.remove();
                showNotification('Publicación eliminada', 'info');
            }
        });
    }
}

// ==========================================
// ACTIVAR ENCUESTA
// ==========================================
function activatePoll(post) {
    const pollOptions = post.querySelectorAll('.poll-option');
    const pollInfo = post.querySelector('.poll-info');
    let hasVoted = false;

    pollOptions.forEach(option => {
        option.addEventListener('click', () => {
            if (hasVoted) return;

            hasVoted = true;
            const index = parseInt(option.dataset.index);
            
            pollData.options[index].votes++;
            pollData.totalVotes++;

            pollOptions.forEach((opt, idx) => {
                const percentage = pollData.totalVotes > 0 
                    ? Math.round((pollData.options[idx].votes / pollData.totalVotes) * 100) 
                    : 0;
                
                const bar = opt.querySelector('.poll-bar');
                const percentageSpan = opt.querySelector('.poll-percentage');
                
                bar.style.width = percentage + '%';
                percentageSpan.textContent = percentage + '%';
                opt.style.cursor = 'default';
            });

            pollInfo.textContent = `${pollData.totalVotes} ${pollData.totalVotes === 1 ? 'voto' : 'votos'} • Termina en 7 días`;
        });
    });
}

// ==========================================
// NOTIFICACIONES
// ==========================================
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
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
    generateVideos();

    // Inputs de archivo
    const imageInput = document.createElement('input');
    imageInput.type = 'file';
    imageInput.accept = 'image/*';
    imageInput.style.display = 'none';
    document.body.appendChild(imageInput);

    const videoInput = document.createElement('input');
    videoInput.type = 'file';
    videoInput.accept = 'video/*';
    videoInput.style.display = 'none';
    document.body.appendChild(videoInput);

    // Opciones de post
    const imageOption = document.getElementById('imageOption');
    const videoOption = document.getElementById('videoOption');
    const locationOption = document.getElementById('locationOption');

    if (imageOption) {
        imageOption.addEventListener('click', () => {
            videoPreview = null;
            pollData = null;
            currentLocation = null;
            imageInput.click();
        });
    }

    if (videoOption) {
        videoOption.addEventListener('click', () => {
            imagePreview = null;
            pollData = null;
            currentLocation = null;
            videoInput.click();
        });
    }

    if (locationOption) {
        locationOption.addEventListener('click', () => {
            const locations = [
                'Santo Domingo, República Dominicana',
                'Miami, Florida, USA',
                'Nueva York, USA',
                'Barcelona, España',
                'Ciudad de México, México',
                'Buenos Aires, Argentina',
                'Madrid, España',
                'Los Ángeles, USA'
            ];
            currentLocation = locations[Math.floor(Math.random() * locations.length)];
            showNotification(`📍 Ubicación agregada: ${currentLocation}`, 'success');
        });
    }

    // Manejar carga de imagen
    imageInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imagePreview = e.target.result;
                showNotification('✅ Imagen cargada. Ahora escribe tu publicación.', 'success');
            };
            reader.readAsDataURL(file);
        }
    });

    // Manejar carga de video
    videoInput.addEventListener('change', (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                videoPreview = e.target.result;
                showNotification('✅ Video cargado. Ahora escribe tu publicación.', 'success');
            };
            reader.readAsDataURL(file);
        }
    });

    // Botón publicar
    const postButton = document.querySelector('.btn-publish');
    const textarea = document.querySelector('.create-post-textarea');

    if (postButton && textarea) {
        postButton.addEventListener('click', () => {
            const text = textarea.value.trim();
            
            if (!text && !imagePreview && !videoPreview && !pollData && !currentLocation) {
                showNotification('Escribe algo o adjunta contenido para publicar', 'warning');
                return;
            }

            createNewPost(text);
            textarea.value = '';
            imageInput.value = '';
            videoInput.value = '';
            
            showNotification('¡Publicación creada exitosamente! 🎉', 'success');
        });
    }

    // Activar posts existentes
    document.querySelectorAll('.post-card').forEach(post => {
        activatePostFunctions(post);
    });
});