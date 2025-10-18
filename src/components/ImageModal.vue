<template>
  <div class="image-modal" @click.self="close">
    <div class="image-modal-inner">
      <img :src="src" alt="imagen ampliada" />
      <div style="display:flex;gap:8px">
        <button class="btn secondary" @click="close">Cerrar</button>
        <a :href="src" download class="btn">Descargar</a>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({ src: String });
const emit = defineEmits(['close']);
const close = () => emit('close');
</script>

<style scoped>
.image-modal{
  position:fixed;inset:0;background:rgba(10,20,40,0.6);display:flex;align-items:center;justify-content:center;z-index:80;padding:20px;
}
.image-modal-inner{background:#fff;padding:14px;border-radius:12px;max-width:95%;max-height:95%;display:flex;flex-direction:column;gap:10px;align-items:center}
.image-modal-inner img{max-width:100%;max-height:70vh;border-radius:8px;object-fit:contain}
</style>