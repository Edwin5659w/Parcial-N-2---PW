<template>
  <div>
    <div class="card">
      <h2>Inicio</h2>
      <p class="small">Bienvenido, {{ $store.user.name }} — comparte lo que quieras con tus amigos.</p>
    </div>

    <Parent />
  </div>
</template>

<script>
import Parent from '../components/Parent.vue';
export default { name: 'HomeView', components: { Parent } };
</script>