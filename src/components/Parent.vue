<template>
  <div>
    <div class="card post-form">
      <h3>Crear publicación</h3>
      <textarea v-model="text" placeholder="¿Qué estás pensando?"></textarea>

      <div class="controls">
        <div style="display:flex;gap:12px;align-items:center">
          <input ref="fileRef" type="file" accept="image/*" multiple @change="onFiles" style="display:none" />
          <button class="btn secondary" @click="triggerFile">Adjuntar fotos</button>

          <div style="display:flex;flex-direction:column;margin-left:12px">
            <small class="small">Agregar por URL:</small>
            <div style="display:flex;gap:8px;margin-top:6px">
              <input v-model="urlInput" placeholder="https://..." style="padding:6px;border-radius:8px;border:1px solid #e6edf8" />
              <button class="btn ghost" @click="addByUrl" :disabled="!urlInput.trim()">Agregar</button>
            </div>
          </div>

          <div class="gallery-samples" style="margin-left:16px">
            <small class="small">Galería rápida:</small>
            <div class="sample-grid" style="margin-top:8px">
              <img v-for="src in sampleImages" :key="src" :src="src" class="preview-img" @error="imgError" @click="addSample(src)" title="Agregar a la publicación" />
            </div>
          </div>
        </div>

        <div style="display:flex;gap:8px">
          <button class="btn" @click="submit" :disabled="!text.trim() && !selectedImages.length">Publicar</button>
          <button class="btn secondary" @click="clear">Limpiar</button>
        </div>
      </div>

      <div v-if="selectedImages.length" style="margin-top:12px" class="attach-row">
        <div v-for="(p,i) in selectedImages" :key="i" style="display:flex;flex-direction:column;align-items:center">
          <img :src="p" class="preview-img" @error="imgError" />
          <button class="btn ghost" @click="removeSelected(i)">Quitar</button>
        </div>
      </div>
    </div>

    <div style="margin-top:12px">
      <Child v-for="post in posts" :key="post.id" :post="post" @like="onLike" @comment="onComment" @delete="onDelete" @edit="onEdit" />
      <div v-if="!posts.length" class="card small">No hay publicaciones aún.</div>
    </div>

    <div :class="['toast', toastVisible ? 'show' : '']">{{ toastText }}</div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue';
import Child from './Child.vue';
import { addPost } from '../store';

const store = inject('store');
const posts = store.posts;

const text = ref('');
const selectedImages = ref([]);
const fileRef = ref(null);
const urlInput = ref('');
const toastVisible = ref(false);
const toastText = ref('');

const sampleImages = ['/fotos/photo1.jpg','/fotos/photo2.jpg','/fotos/photo3.jpg','/fotos/photo4.jpg','/fotos/photo5.jpg','/fotos/photo6.jpg'];

const triggerFile = () => { if (fileRef.value) fileRef.value.click(); };

const onFiles = (e) => {
  const files = Array.from(e.target.files || []);
  files.forEach(f => {
    const reader = new FileReader();
    reader.onload = (ev) => selectedImages.value.push(ev.target.result);
    reader.readAsDataURL(f);
  });
  e.target.value = '';
  showToast('Imágenes seleccionadas');
};

const addByUrl = () => {
  const url = urlInput.value.trim();
  if (!url) return;
  selectedImages.value.push(url);
  urlInput.value = '';
  showToast('Imagen agregada por URL');
};

const addSample = (src) => {
  if (!selectedImages.value.includes(src)) selectedImages.value.push(src);
  showToast('Imagen agregada desde galería');
};
const removeSelected = (i) => selectedImages.value.splice(i,1);

const submit = () => {
  if (!text.value.trim() && !selectedImages.value.length) return;
  addPost({ content: text.value.trim(), images: selectedImages.value.slice() });
  text.value = '';
  selectedImages.value = [];
  showToast('Publicación creada');
};

const clear = () => { text.value = ''; selectedImages.value = []; urlInput.value = ''; };

const onLike = (postId) => store.toggleLike(postId);
const onComment = ({ postId, text }) => store.addComment(postId, text);
const onDelete = (id) => store.removePost(id); // ahora funciona porque store.removePost existe
const onEdit = ({ id, newContent }) => store.editPost(id, newContent);

const showToast = (msg) => {
  toastText.value = msg; toastVisible.value = true;
  setTimeout(() => (toastVisible.value = false), 2000);
};

// placeholder SVG para imágenes rotas
const PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='200'><rect width='100%25' height='100%25' fill='%23f0f6ff'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239aa' font-size='14'>Imagen no disponible</text></svg>";
const imgError = (e) => {
  if (!e || !e.target) return;
  e.target.onerror = null;
  e.target.src = PLACEHOLDER;
  e.target.style.objectFit = 'cover';
};
</script>

<style>
.parent {
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 5px;
}
</style>