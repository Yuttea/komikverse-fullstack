const API_URL = 'http://localhost:3000/comics';

const comicGrid = document.getElementById('comicGrid');
const comicCount = document.getElementById('comicCount');
const uploadForm = document.getElementById('uploadForm');

// 1. READ: Ambil semua data dari NestJS Backend
async function fetchComics() {
  try {
    const res = await fetch(API_URL);
    const comics = await res.json();
    renderComics(comics);
  } catch (err) {
    comicGrid.innerHTML = `<p style="color:#f87171;">Gagal terhubung ke backend NestJS (${API_URL}). Pastikan server berjalan.</p>`;
  }
}

function renderComics(comics) {
  comicCount.textContent = `${comics.length} Judul`;
  comicGrid.innerHTML = '';

  comics.forEach((comic) => {
    const card = document.createElement('div');
    card.className = 'comic-card';
    card.innerHTML = `
      <img src="${comic.coverUrl}" alt="${comic.title}" class="comic-cover" />
      <div class="comic-body">
        <div class="tag-row">
          <span class="type-tag">${comic.type}</span>
          <span class="status-tag">${comic.isCompleted ? 'Tamat' : 'Ongoing'} • Ch. ${comic.totalChapters}</span>
        </div>
        <h3 class="comic-title">${comic.title}</h3>
        <p class="comic-author">Oleh: ${comic.author}</p>
        <p class="genres">Genre: ${comic.genres.join(', ')}</p>
        <div class="card-actions">
          <button class="btn-read" onclick="openReader('${comic.title}', '${comic.author}', ${comic.totalChapters})">📖 Baca Sekarang</button>
          <button class="btn-update" onclick="addChapter(${comic.id}, ${comic.totalChapters})">+1 Chapter</button>
          <button class="btn-delete" onclick="deleteComic(${comic.id}, '${comic.title}')">Hapus</button>
        </div>
      </div>
    `;
    comicGrid.appendChild(card);
  });
}

// 2. CREATE: Upload karya komik baru ke Backend
uploadForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    title: document.getElementById('title').value,
    author: document.getElementById('author').value,
    type: document.getElementById('type').value,
    genres: document
      .getElementById('genres')
      .value.split(',')
      .map((g) => g.trim())
      .filter(Boolean),
    totalChapters: Number(document.getElementById('totalChapters').value),
    isCompleted: document.getElementById('isCompleted').checked,
    coverUrl: document.getElementById('coverUrl').value || undefined,
  };

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json();

  if (!res.ok) {
    const msg = Array.isArray(data.message) ? data.message.join('\n') : data.message;
    alert(`Gagal Upload:\n${msg}`);
    return;
  }

  uploadForm.reset();
  fetchComics();
});

// 3. UPDATE: Tambah jumlah chapter (+1 Chapter)
async function addChapter(id, currentChapters) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ totalChapters: currentChapters + 1 }),
  });

  if (res.ok) {
    fetchComics();
  }
}

// 4. DELETE: Hapus komik dari katalog
async function deleteComic(id, title) {
  if (!confirm(`Yakin ingin menghapus komik "${title}"?`)) return;

  const res = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (res.ok) {
    fetchComics();
  }
}

// Simulasi Modal Baca Komik
function openReader(title, author, totalChapters) {
  document.getElementById('readerTitle').textContent = title;
  document.getElementById('readerMeta').textContent = `Kreator: ${author}`;
  document.getElementById('readerChapterInfo').textContent = `Menampilkan Chapter 1 dari ${totalChapters} Chapter tersedia`;
  document.getElementById('readerModal').classList.remove('hidden');
}

function closeReader() {
  document.getElementById('readerModal').classList.add('hidden');
}

// Muat data saat halaman pertama dibuka
fetchComics();