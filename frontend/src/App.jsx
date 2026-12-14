import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:3000';

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '');
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  // Auth states
  const [authMode, setAuthMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authMessage, setAuthMessage] = useState('');

  // Comics states
  const [comics, setComics] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [type, setType] = useState('Manhwa');
  const [genres, setGenres] = useState('');
  const [totalChapters, setTotalChapters] = useState(1);
  const [isCompleted, setIsCompleted] = useState(false);
  const [coverUrl, setCoverUrl] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const fetchComics = async () => {
    try {
      const res = await fetch(`${API_URL}/comics`);
      const data = await res.json();
      if (Array.isArray(data)) setComics(data);
    } catch {
      setStatusMsg('Gagal memuat daftar komik dari server.');
    }
  };

  useEffect(() => {
    fetchComics();
  }, []);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthMessage('');

    const endpoint = authMode === 'register' ? '/auth/register' : '/auth/login';
    const body =
      authMode === 'register' ? { name, email, password } : { email, password };

    try {
      const res = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
      const data = await res.json();

      if (!res.ok) {
        setAuthMessage(
          `Error ${res.status}: ${
            Array.isArray(data.message) ? data.message.join(', ') : data.message
          }`,
        );
        return;
      }

      if (authMode === 'register') {
        setAuthMessage('Registrasi berhasil! Silakan login.');
        setAuthMode('login');
        setPassword('');
      } else {
        localStorage.setItem('token', data.accessToken);
        localStorage.setItem('user', JSON.stringify(data.user));
        setToken(data.accessToken);
        setUser(data.user);
        setAuthMessage('Login berhasil!');
      }
    } catch {
      setAuthMessage('Tidak dapat terhubung ke server.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken('');
    setUser(null);
    setAuthMessage('Logout berhasil.');
  };

  const handleCreateComic = async (e) => {
    e.preventDefault();
    setStatusMsg('');

    try {
      const res = await fetch(`${API_URL}/comics`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          author,
          type,
          genres: genres
            .split(',')
            .map((g) => g.trim())
            .filter(Boolean),
          totalChapters: Number(totalChapters),
          isCompleted,
          coverUrl: coverUrl || undefined,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(`Gagal (${res.status}): ${data.message}`);
        return;
      }

      setStatusMsg('Komik berhasil ditambahkan!');
      setTitle('');
      setAuthor('');
      setGenres('');
      setTotalChapters(1);
      setIsCompleted(false);
      setCoverUrl('');
      fetchComics();
    } catch {
      setStatusMsg('Gagal mengirim data ke server.');
    }
  };

  const handleIncrementChapter = async (comic) => {
    setStatusMsg('');
    try {
      const res = await fetch(`${API_URL}/comics/${comic.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ totalChapters: comic.totalChapters + 1 }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(`Akses Ditolak (${res.status}): ${data.message}`);
        return;
      }
      fetchComics();
    } catch {
      setStatusMsg('Gagal memperbarui chapter.');
    }
  };

  const handleDeleteComic = async (id) => {
    setStatusMsg('');
    try {
      const res = await fetch(`${API_URL}/comics/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg(`Akses Ditolak (${res.status}): ${data.message}`);
        return;
      }
      setStatusMsg('Komik berhasil dihapus.');
      fetchComics();
    } catch {
      setStatusMsg('Gagal menghapus komik.');
    }
  };

  return (
    <div className="container">
      <header className="navbar">
        <div>
          <h1>KomikVerse</h1>
          <p className="subtitle">Platform Komik dengan JWT Auth &amp; Security</p>
        </div>
        {user ? (
          <div className="user-badge">
            <span>Halo, {user.name}</span>
            <button onClick={handleLogout} className="btn-danger">
              Logout
            </button>
          </div>
        ) : (
          <span className="guest-badge">Mode Tamu (Belum Login)</span>
        )}
      </header>

      {!token && (
        <section className="card auth-card">
          <div className="tabs">
            <button
              type="button"
              className={authMode === 'login' ? 'tab active' : 'tab'}
              onClick={() => setAuthMode('login')}
            >
              Login
            </button>
            <button
              type="button"
              className={authMode === 'register' ? 'tab active' : 'tab'}
              onClick={() => setAuthMode('register')}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="form-grid">
            {authMode === 'register' && (
              <input
                type="text"
                placeholder="Nama Lengkap"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password (min. 6 karakter)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="btn-primary">
              {authMode === 'login' ? 'Masuk & Dapatkan JWT' : 'Daftar Akun'}
            </button>
          </form>
          {authMessage && <p className="alert">{authMessage}</p>}
        </section>
      )}

      <section className="card">
        <h2>Upload Karya Komik Baru (Endpoint Privat)</h2>
        <form onSubmit={handleCreateComic} className="form-grid">
          <input
            type="text"
            placeholder="Judul Komik"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Nama Kreator / Author"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="Manhwa">Manhwa</option>
            <option value="Manga">Manga</option>
            <option value="Manhua">Manhua</option>
            <option value="Indie">Komik Indie</option>
          </select>
          <input
            type="text"
            placeholder="Genre (pisahkan koma: Action, Fantasy)"
            value={genres}
            onChange={(e) => setGenres(e.target.value)}
            required
          />
          <input
            type="number"
            min="1"
            placeholder="Total Chapter"
            value={totalChapters}
            onChange={(e) => setTotalChapters(e.target.value)}
            required
          />
          <input
            type="url"
            placeholder="URL Cover (opsional)"
            value={coverUrl}
            onChange={(e) => setCoverUrl(e.target.value)}
          />
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={isCompleted}
              onChange={(e) => setIsCompleted(e.target.checked)}
            />
            Status Tamat (Completed)
          </label>
          <button type="submit" className="btn-primary">
            + Publish Karya
          </button>
        </form>
        {statusMsg && <p className="alert">{statusMsg}</p>}
      </section>

      <section>
        <h2>Katalog Komik ({comics.length} Judul)</h2>
        <div className="comic-grid">
          {comics.map((comic) => (
            <article key={comic.id} className="comic-card">
              <div className="comic-meta">
                <span className="tag">{comic.type}</span>
                <span className="chapter">
                  {comic.isCompleted ? 'Completed' : 'Ongoing'} &bull; Ch.{' '}
                  {comic.totalChapters}
                </span>
              </div>
              <h3>{comic.title}</h3>
              <p className="author">Oleh: {comic.author}</p>
              <p className="genres">Genre: {comic.genres?.join(', ')}</p>
              <div className="card-actions">
                <button
                  onClick={() => handleIncrementChapter(comic)}
                  className="btn-secondary"
                >
                  +1 Chapter
                </button>
                <button
                  onClick={() => handleDeleteComic(comic.id)}
                  className="btn-danger"
                >
                  Hapus
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}