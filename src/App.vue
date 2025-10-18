<template>
  <div id="app">
    <header class="topbar">
      <div class="brand">Mi Facebook</div>
      <div class="search">
        <input v-model="query" placeholder="Buscar amigos, publicaciones..." />
      </div>
      <nav class="nav">
        <router-link to="/" class="navlink">Inicio</router-link>
        <router-link to="/profile" class="navlink">Perfil</router-link>
      </nav>
      <div class="user" @click="$router.push('/profile')">
        <img class="avatar-sm" :src="profilePic" alt="avatar" @error="imgError" />
        <div class="user-info">
          <div class="user-name">{{ $store.user.name }}</div>
          <div class="small">Código: {{ $store.user.code }}</div>
        </div>
      </div>
    </header>

    <main class="layout">
      <aside class="sidebar">
        <div class="card">
          <h4>Tu tarjeta</h4>
          <div style="display:flex;gap:12px;align-items:center">
            <img :src="profilePic" alt="avatar" style="width:72px;height:72px;border-radius:10px;object-fit:cover" @error="imgError" />
            <div>
              <strong>{{ $store.user.name }}</strong>
              <div class="small">Código: {{ $store.user.code }}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <h4>Galería</h4>
          <div class="sample-grid">
            <img v-for="(s,i) in gallery" :key="i" :src="s" class="preview-img" @error="imgError" />
          </div>
        </div>
      </aside>

      <section class="content">
        <router-view />
      </section>

      <aside class="rightbar">
        <div class="card">
          <h4>Sugerencias</h4>
          <p class="small">Usa la galería o sube tus fotos para publicar. Prueba editar y compartir.</p>
        </div>
      </aside>
    </main>

    <footer class="footer">
      <small>Nombre Apellido - Código: 000000</small>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return { query: '' };
  },
  computed: {
    profilePic() {
      return this.$store.user.profilePic || '/fotos/photo1.jpg';
    },
    gallery() {
      return ['/fotos/photo1.jpg','/fotos/photo2.jpg','/fotos/photo3.jpg','/fotos/photo4.jpg','/fotos/photo5.jpg','/fotos/photo6.jpg'];
    }
  },
  methods: {
    imgError(e) {
      if (!e || !e.target) return;
      const PLACEHOLDER = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='120'><rect width='100%25' height='100%25' fill='%23f0f6ff'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%239aa' font-size='12'>Imagen no disponible</text></svg>";
      e.target.onerror = null;
      e.target.src = PLACEHOLDER;
      e.target.style.objectFit = 'cover';
    }
  }
};
</script>

<style>
@import './assets/styles/main.css';
</style>