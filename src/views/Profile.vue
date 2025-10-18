<template>
  <div>
    <div class="card">
      <h2>Perfil</h2>
      <div style="display:flex;gap:12px;align-items:center">
        <img :src="$store.user.profilePic" alt="avatar" style="width:120px;height:120px;border-radius:12px;object-fit:cover" />
        <div>
          <h3>{{ $store.user.name }}</h3>
          <div class="small">Código: {{ $store.user.code }}</div>

          <div style="margin-top:8px;display:flex;gap:8px;align-items:center">
            <input ref="pfRef" type="file" accept="image/*" style="display:none" @change="onFile" />
            <button class="btn" @click="() => pfRef && pfRef.click()">Subir foto de perfil</button>

            <div style="display:flex;align-items:center;gap:8px;margin-left:8px">
              <input v-model="url" placeholder="URL de imagen..." style="padding:6px;border-radius:8px;border:1px solid #e6edf8" />
              <button class="btn secondary" @click="useUrl" :disabled="!url.trim()">Usar URL</button>
            </div>

            <button class="btn ghost" @click="useSample" style="margin-left:12px">Usar foto de galería</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <h3>Tus publicaciones</h3>
      <div v-if="$store.posts.length === 0" class="small">Aún no tienes publicaciones</div>
      <div v-else>
        <div v-for="p in $store.posts" :key="p.id" class="post">
          <div class="meta">
            <img class="avatar" :src="p.avatar" alt="avatar" />
            <div>
              <strong>{{ p.author }}</strong>
              <div class="small">Hace unos momentos</div>
            </div>
          </div>
          <div class="content"><p>{{ p.content }}</p></div>
          <div v-if="p.images && p.images.length" class="image-grid">
            <img v-for="(s,i) in p.images" :key="i" :src="s" class="post-image" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, inject } from 'vue';
import { setProfilePic } from '../store';

const store = inject('store');
const pfRef = ref(null);
const url = ref('');

const onFile = (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    setProfilePic(ev.target.result);
    alert('Foto de perfil actualizada');
  };
  reader.readAsDataURL(f);
  e.target.value = '';
};

const useUrl = () => {
  if (!url.value.trim()) return;
  setProfilePic(url.value.trim());
  alert('Foto de perfil actualizada desde URL');
  url.value = '';
};

const useSample = () => {
  const src = '/fotos/photo1.jpg';
  setProfilePic(src);
  alert('Foto de perfil actualizada desde la galería');
};
</script>

<style scoped>
.card {
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  margin-bottom: 20px;
}

.meta {
  display: flex;
  align-items: center;
  margin-bottom: 8px;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  margin-right: 8px;
}

.content {
  padding: 10px;
  background-color: #f9f9f9;
  border-radius: 8px;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
  gap: 8px;
  margin-top: 8px;
}

.post-image {
  width: 100%;
  border-radius: 8px;
}
</style>