import { reactive, watch } from 'vue';

const STORAGE_KEY = 'fb-vue3-v2';
const defaultState = {
  user: { name: 'Alumno Ejemplo', code: '2025001', profilePic: '/fotos/photo1.jpg' },
  posts: [
    {
      id: 1,
      author: 'Ana López',
      avatar: '/fotos/photo2.jpg',
      content: '¡Hola a todos! Empezando con mi primera publicación en Vue. 😊',
      images: ['/fotos/photo3.jpg'],
      likes: 2,
      liked: false,
      comments: [{ id: 1, author: 'Luis', text: 'Bienvenida, se ve genial!', createdAt: Date.now() - 600000 }]
    },
    {
      id: 2,
      author: 'Carlos Pérez',
      avatar: '/fotos/photo4.jpg',
      content: 'Probando la nueva UI — ¿qué les parece este diseño?',
      images: ['/fotos/photo5.jpg','/fotos/photo6.jpg'],
      likes: 1,
      liked: false,
      comments: []
    }
  ]
};

let saved = null;
try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch (e) { saved = null; }
export const store = reactive(saved ? saved : defaultState);

// funciones operativas
export function addPost(payload) {
  const id = Date.now();
  const post = {
    id,
    author: payload.author || store.user.name,
    avatar: payload.avatar || store.user.profilePic || '/fotos/photo1.jpg',
    content: payload.content || '',
    images: payload.images ? [...payload.images] : [],
    likes: 0,
    liked: false,
    comments: []
  };
  store.posts.unshift(post);
  return post;
}

export function toggleLike(postId) {
  const p = store.posts.find(x => x.id === postId);
  if (!p) return;
  if (p.liked) { p.likes--; p.liked = false; } else { p.likes++; p.liked = true; }
}

export function addComment(postId, text) {
  const p = store.posts.find(x => x.id === postId);
  if (!p || !text) return;
  p.comments.push({ id: Date.now(), author: store.user.name, text, createdAt: Date.now() });
}

export function removePost(postId) {
  const idx = store.posts.findIndex(x => x.id === postId);
  if (idx !== -1) store.posts.splice(idx, 1);
}

export function editPost(postId, newContent) {
  const p = store.posts.find(x => x.id === postId);
  if (!p) return;
  p.content = newContent;
}

export function setProfilePic(src) {
  store.user.profilePic = src;
}

// adjunto las funciones también al propio objeto store (facilita uso anterior desde componentes)
store.addPost = addPost;
store.toggleLike = toggleLike;
store.addComment = addComment;
store.removePost = removePost;
store.editPost = editPost;
store.setProfilePic = setProfilePic;

// persistencia automática
watch(() => store, (val) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(val)); } catch (e) { /* ignore */ }
}, { deep: true });

export default {
  install(app) {
    app.config.globalProperties.$store = store;
    app.config.globalProperties.$addPost = addPost;
    app.config.globalProperties.$toggleLike = toggleLike;
    app.config.globalProperties.$addComment = addComment;
    app.config.globalProperties.$removePost = removePost;
    app.config.globalProperties.$editPost = editPost;
    app.config.globalProperties.$setProfilePic = setProfilePic;
  }
};