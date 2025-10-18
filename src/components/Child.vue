<template>
  <article class="post">
    <div class="meta">
      <img class="avatar" :src="post.avatar" alt="avatar" @error="imgError" />
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div>
            <strong>{{ post.author }}</strong>
            <div class="small">{{ relativeTime(post) }}</div>
          </div>

          <div style="display:flex;gap:8px">
            <button class="action-btn" @click="startEdit">Editar</button>
            <button class="action-btn" @click="confirmDelete">Eliminar</button>
          </div>
        </div>
      </div>
    </div>

    <div class="content">
      <template v-if="!editing">
        <p>{{ post.content }}</p>
      </template>

      <template v-else>
        <textarea v-model="editText" style="width:100%;min-height:80px;margin-bottom:8px"></textarea>
        <div style="display:flex;gap:8px;justify-content:flex-end">
          <button class="btn" @click="saveEdit" :disabled="!editText.trim()">Guardar</button>
          <button class="btn secondary" @click="cancelEdit">Cancelar</button>
        </div>
      </template>

      <div v-if="post.images && post.images.length">
        <div class="image-grid">
          <img v-for="(src,i) in post.images" :key="i" :src="src" class="post-image" @error="imgError" @click="openImage(src)" />
        </div>
      </div>

      <div class="small counter">{{ post.likes }} Me gusta · {{ post.comments.length }} comentarios</div>

      <div class="actions">
        <button class="action-btn" @click="toggleLike" :class="{ 'like active': post.liked }">👍 <span>{{ post.liked ? 'Ya no me gusta' : 'Me gusta' }}</span></button>
        <button class="action-btn" @click="showComment = !showComment">💬 Comentar</button>
        <button class="action-btn" @click="share">🔗 Compartir</button>
      </div>

      <div v-if="showComment" class="comments">
        <input v-model="commentText" placeholder="Escribe un comentario..." @keyup.enter="sendComment" />
        <div style="display:flex;justify-content:flex-end;margin-top:8px">
          <button class="btn" @click="sendComment" :disabled="!commentText.trim()">Enviar</button>
        </div>
      </div>

      <div v-if="post.comments.length" class="comments">
        <div v-for="c in post.comments" :key="c.id" class="comment">
          <strong>{{ c.author }}</strong> <span class="small">· {{ timeAgo(c.createdAt) }}</span>
          <div>{{ c.text }}</div>
        </div>
      </div>
    </div>

    <ImageModal v-if="modalSrc" :src="modalSrc" @close="modalSrc = null" />
  </article>
</template>

<script setup>
import { ref } from 'vue';
import ImageModal from './ImageModal.vue';
const props = defineProps({ post: Object });
const emits = defineEmits(['like','comment','delete','edit']);

const showComment = ref(false);
const commentText = ref('');
const editing = ref(false);
const editText = ref('');
const modalSrc = ref(null);

// placeholder SVG (data URL) para imágenes rotas
const PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%25' height='100%25' fill='%23f0f6ff'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239aa' font-size='18'>Imagen no disponible</text></svg>";

const toggleLike = () => emits('like', props.post.id);

const sendComment = () => {
  if (!commentText.value.trim()) return;
  emits('comment', { postId: props.post.id, text: commentText.value.trim() });
  commentText.value = '';
  showComment.value = false;
};

const confirmDelete = () => { if (confirm('¿Eliminar publicación?')) emits('delete', props.post.id); };
const startEdit = () => { editing.value = true; editText.value = props.post.content; };
const saveEdit = () => { if (!editText.value.trim()) return; emits('edit', { id: props.post.id, newContent: editText.value.trim() }); editing.value = false; };
const cancelEdit = () => { editing.value = false; editText.value = ''; };

const share = async () => {
  const textToShare = `${props.post.author}: ${props.post.content}` + (props.post.images?.length ? ' [con imágenes]' : '');
  try {
    if (navigator.share) await navigator.share({ title: 'Publicación', text: textToShare });
    else if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(textToShare); alert('Copiado al portapapeles'); }
    else { const ta = document.createElement('textarea'); ta.value = textToShare; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta); alert('Copiado al portapapeles'); }
  } catch { alert('No se pudo compartir'); }
};

const openImage = (src) => modalSrc.value = src;
const timeAgo = (t) => {
  if (!t) return '';
  const s = Math.floor((Date.now() - t) / 1000); if (s < 60) return `${s}s`;
  const m = Math.floor(s/60); if (m < 60) return `${m}m`;
  const h = Math.floor(m/60); if (h < 24) return `${h}h`;
  const d = Math.floor(h/24); return `${d}d`;
};
const relativeTime = (p) => timeAgo(p.comments?.[p.comments.length-1]?.createdAt || Date.now());

// manejo de imagen rota
const imgError = (e) => {
  if (!e || !e.target) return;
  e.target.onerror = null;
  e.target.src = PLACEHOLDER;
  e.target.style.objectFit = 'cover';
};
</script>

<style scoped>
.post {
  border: 1px solid #ccc;
  padding: 10px;
  margin: 10px 0;
  border-radius: 5px;
  background-color: #f9f9f9;
}

.meta {
  display: flex;
  align-items: center;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 10px;
}

.content {
  margin-top: 10px;
}

.actions {
  margin-top: 10px;
}

.like {
  background-color: transparent;
  border: 1px solid #007bff;
  color: #007bff;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}

.like.active {
  background-color: #007bff;
  color: white;
}

.comments {
  margin-top: 10px;
}

.comment {
  margin-bottom: 5px;
}

.small {
  font-size: 0.9em;
  color: #666;
}

.counter {
  font-weight: bold;
}

.post-image {
  max-width: 100%;
  height: auto;
  margin-top: 10px;
  border-radius: 5px;
}

.action-btn {
  background-color: transparent;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  margin-right: 10px;
}

.action-btn span {
  margin-left: 5px;
}

.btn {
  background-color: #007bff;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 5px;
  cursor: pointer;
}

.btn:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}

.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #333;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  opacity: 0;
  transition: opacity 0.5s;
}

.toast.show {
  opacity: 1;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 10px;
  margin-top: 10px;
}

.image-grid img {
  width: 100%;
  height: auto;
  cursor: pointer;
  border-radius: 5px;
}
</style>