import { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [todos, setTodos] = useState(() => {
    const kayitliGorevler = localStorage.getItem("gorevler");
    return kayitliGorevler ? JSON.parse(kayitliGorevler) : [];
  });

  const [yeniGorev, setYeniGorev] = useState("");

  useEffect(() => {
    localStorage.setItem("gorevler", JSON.stringify(todos));
  }, [todos]);

  const gorevEkle = () => {
    if (yeniGorev.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: yeniGorev }]);
    setYeniGorev(""); 
  };

  const gorevSil = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const gorevGuncelle = (id, eskiMetin) => {
    const yeniMetin = prompt("Görevi düzenle:", eskiMetin);
    if (yeniMetin !== null && yeniMetin.trim() !== "") {
      setTodos(todos.map((todo) => (todo.id === id ? { ...todo, text: yeniMetin } : todo)));
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 flex flex-col items-center py-12 px-4 font-sans selection:bg-emerald-500/30">
      
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl shadow-emerald-900/20 w-full max-w-lg border border-slate-700">
        
        <div className="flex items-center gap-3 mb-6 border-b border-slate-700 pb-4">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
          <h1 className="text-2xl font-bold tracking-wide text-white">Sistem Yöneticisi</h1>
        </div>

        {/* Ekleme Alanı */}
        <div className="flex gap-3 mb-8">
          <input
            type="text"
            value={yeniGorev}
            onChange={(e) => setYeniGorev(e.target.value)}
            // ENTER TUŞUNU DİNLEDİĞİMİZ YENİ SATIR BURASI:
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                gorevEkle();
              }
            }}
            className="flex-1 bg-slate-900 border border-slate-600 p-3 rounded-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            placeholder="Yeni bir görev veya süreç ekle..."
          />
          <button
            onClick={gorevEkle}
            className="bg-emerald-600 text-white px-5 py-3 rounded-lg font-medium hover:bg-emerald-500 active:scale-95 transition-all shadow-lg shadow-emerald-600/30"
          >
            Ekle
          </button>
        </div>

        {/* Listeleme Alanı */}
        <ul className="space-y-3">
          {todos.map((todo) => (
            <li key={todo.id} className="bg-slate-700/50 p-4 rounded-lg border border-slate-600 flex justify-between items-center group hover:border-slate-500 transition-colors">
              <span className="text-slate-100 font-medium break-all mr-4">{todo.text}</span>
              
              <div className="flex gap-2 opacity-80 group-hover:opacity-100 transition-opacity flex-shrink-0">
                <button
                  onClick={() => gorevGuncelle(todo.id, todo.text)}
                  className="text-amber-400 hover:text-amber-300 hover:bg-slate-700 px-3 py-1.5 rounded text-sm transition-colors border border-transparent hover:border-amber-500/30"
                >
                  Düzenle
                </button>
                <button
                  onClick={() => gorevSil(todo.id)}
                  className="text-rose-400 hover:text-rose-300 hover:bg-slate-700 px-3 py-1.5 rounded text-sm transition-colors border border-transparent hover:border-rose-500/30"
                >
                  Sil
                </button>
              </div>
            </li>
          ))}
          
          {todos.length === 0 && (
            <div className="text-center py-8 text-slate-500 border-2 border-dashed border-slate-700 rounded-lg">
              <p>Bekleyen bir işlem yok.</p>
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;