import React, { useState, useEffect } from 'react';

function App() {
  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(12); 
  const [total, setTotal] = useState(0); 
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredId, setHoveredId] = useState(null);
  const [isChefLoading, setIsChefLoading] = useState(true);

  const myImageName = "1000_F_1368316586_kktVU0Nvy7fryDUf9qcHVjusjq2Uexw0.jpg";

  useEffect(() => {
    const timer = setTimeout(() => setIsChefLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  useEffect(() => {
    fetch(`http://localhost:5000/api/recipes?search=${search}&page=${page}&limit=${limit}`)
      .then(res => res.json())
      .then(response => {
        setRecipes(response.data || []);
        setTotal(response.total || 0);
      })
      .catch(() => console.log("Chef is busy!"));
  }, [search, page, limit]);

  const theme = {
    orange: '#fb8c00',
    glow: 'rgba(251, 140, 0, 0.9)', 
    border: 'rgba(251, 140, 0, 0.5)'
  };

  const renderAbstractIcon = (title, id) => {
    const colors = ['#fb8c00', '#ff5722', '#ffeb3b', '#4caf50', '#00bcd4', '#9c27b0'];
    const color = colors[id % colors.length];
    return (
      <div style={{
        width: '60px', height: '60px', borderRadius: '18px',
        background: `rgba(0,0,0,0.8)`,
        border: `2px solid ${color}`,
        display: 'flex', justifyContent: 'center', alignItems: 'center',
        fontSize: '1.6rem', fontWeight: '900', color: color,
        textShadow: `0 0 15px ${color}`, 
        boxShadow: `0 0 20px ${color}44`,
      }}>{title.charAt(0).toUpperCase()}</div>
    );
  };

  if (isChefLoading) {
    return (
      <div style={{ height: '100vh', backgroundColor: '#010409', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ fontSize: '10rem', filter: `drop-shadow(0 0 40px ${theme.orange})`, animation: 'dishSwipe 2s infinite ease-in-out' }}>🍳</div>
        <style>{`@keyframes dishSwipe { 0% { transform: translateX(-150vw) rotate(0deg); } 50% { transform: translateX(0) rotate(360deg); } 100% { transform: translateX(150vw) rotate(720deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ 
      color: '#fff', minHeight: '100vh', padding: '40px', cursor: 'none', position: 'relative', overflowX: 'hidden',
      fontFamily: "'Inter', sans-serif"
    }}>
      
      
      <div style={{
        position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
        backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.4)), url(${process.env.PUBLIC_URL + '/' + myImageName})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        zIndex: -1,
       
      }} />

    
      <div style={{ position: 'fixed', left: mousePos.x, top: mousePos.y, width: '12px', height: '12px', backgroundColor: theme.orange, borderRadius: '50%', zIndex: 9999, pointerEvents: 'none', transform: 'translate(-50%, -50%)', boxShadow: `0 0 20px ${theme.orange}, 0 0 40px ${theme.orange}` }} />

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '1200px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '80px' }}>
          <h1 style={{ 
            fontSize: '5.5rem', fontWeight: '900', letterSpacing: '-3px',
            textShadow: `0 0 20px rgba(0,0,0,1), 0 0 40px ${theme.glow}, 0 0 60px ${theme.glow}`
          }}>
            ORANGE <span style={{color: theme.orange}}>KITCHEN</span>
          </h1>
          <p style={{ 
            color: theme.orange, letterSpacing: '12px', fontSize: '0.8rem', fontWeight: 'bold', 
            textShadow: `0 0 10px #000, 0 0 15px ${theme.orange}`
          }}>SYSTEM ACCESS ONLINE</p>
          
          <input 
            placeholder="Search recipes..." 
            onChange={(e) => { setSearch(e.target.value); setPage(1); }} 
            style={{ marginTop: '50px', padding: '20px 40px', borderRadius: '40px', border: `2px solid ${theme.orange}`, background: 'rgba(0,0,0,0.8)', color: 'white', outline: 'none', backdropFilter: 'blur(20px)', width: '500px', fontSize: '1.1rem' }} 
            className="search-glow"
          />
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '35px' }}>
          {recipes.map((r) => (
            <div key={r.id} onMouseEnter={() => setHoveredId(r.id)} onMouseLeave={() => setHoveredId(null)} onClick={() => setSelectedRecipe(r)}
              style={{ 
                background: 'rgba(0, 0, 0, 0.7)', border: `2px solid ${hoveredId === r.id ? theme.orange : 'rgba(251, 140, 0, 0.3)'}`, 
                borderRadius: '45px', padding: '35px', backdropFilter: 'blur(15px)', transition: '0.4s', cursor: 'none',
                boxShadow: hoveredId === r.id ? `0 25px 50px rgba(0,0,0,0.8), 0 0 25px ${theme.glow}` : '0 10px 30px rgba(0,0,0,0.5)',
                transform: hoveredId === r.id ? 'translateY(-12px)' : 'none'
              }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '25px' }}>
                {renderAbstractIcon(r.title, r.id)}
                <div>
                  <h3 style={{ 
                    margin: 0, fontSize: '1.4rem', 
                    textShadow: `0 2px 5px #000, 0 0 15px ${theme.orange}` // Card Title Glow
                  }}>{r.title}</h3>
                  <span style={{ fontSize: '0.85rem', color: theme.orange, fontWeight: 'bold', textShadow: `0 0 10px ${theme.orange}` }}>{r.cuisine?.toUpperCase()}</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ color: theme.orange, textShadow: `0 0 10px ${theme.orange}` }}>{"★".repeat(Math.round(r.rating || 0))}</div>
                <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#fff', background: theme.orange, padding: '5px 12px', borderRadius: '12px', boxShadow: `0 0 15px ${theme.orange}` }}>{r.total_time} MIN</div>
              </div>
            </div>
          ))}
        </div>

      
        <div style={{ marginTop: '80px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '40px', paddingBottom: '80px' }}>
          <button disabled={page === 1} onClick={() => setPage(p => Math.max(1, p-1))} style={{ background: 'rgba(0,0,0,0.8)', border: `2px solid ${theme.orange}`, color: theme.orange, padding: '15px 45px', borderRadius: '50px', fontWeight: 'bold', cursor: 'none' }} className="btn-glow">PREV</button>
          <span style={{ color: '#fff', fontWeight: '900', fontSize: '1.8rem', textShadow: `0 0 25px ${theme.orange}`, background: 'rgba(0,0,0,0.6)', padding: '10px 25px', borderRadius: '20px' }}>
            {page} / {Math.ceil(total / limit) || 1}
          </span>
          <button disabled={page >= Math.ceil(total / limit)} onClick={() => setPage(p => p+1)} style={{ background: theme.orange, border: 'none', color: '#000', padding: '15px 45px', borderRadius: '50px', fontWeight: 'bold', boxShadow: `0 0 30px ${theme.orange}`, cursor: 'none' }} className="btn-glow">NEXT</button>
        </div>
      </div>

      {/* SIDEBAR */}
      {selectedRecipe && (
        <>
          <div onClick={() => setSelectedRecipe(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(10px)', zIndex: 100 }} />
          <div style={{ 
            position: 'fixed', top: '10px', right: '10px', bottom: '10px', width: '580px', 
            background: 'rgba(0, 0, 0, 0.95)', border: `2px solid ${theme.orange}`, 
            borderRadius: '50px', zIndex: 101, padding: '50px', overflowY: 'auto', boxShadow: `-20px 0 60px rgba(0,0,0,0.9)`
          }}>
            <h2 style={{ 
              color: theme.orange, fontSize: '3.8rem', fontWeight: '900', 
              textShadow: `0 0 30px ${theme.orange}`, marginBottom: '20px', lineHeight: '1' 
            }}>{selectedRecipe.title}</h2>
            
            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ccc', marginBottom: '40px', textShadow: '0 0 5px rgba(255,255,255,0.2)' }}>{selectedRecipe.description}</p>

            <div style={{ marginBottom: '40px' }}>
              <h4 style={{ color: theme.orange, letterSpacing: '4px', borderBottom: `2px solid ${theme.orange}55`, paddingBottom: '10px', marginBottom: '20px', textShadow: `0 0 10px ${theme.orange}` }}>INGREDIENTS</h4>
              <div style={{ display: 'grid', gap: '10px' }}>
                {selectedRecipe.ingredients?.map((ing, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(255,255,255,0.05)', padding: '12px 20px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)' }}>
                    <div style={{ width: '10px', height: '10px', background: theme.orange, borderRadius: '50%', boxShadow: `0 0 15px ${theme.orange}` }} />
                    <span style={{ fontSize: '1.05rem', textShadow: '0 0 8px rgba(255,255,255,0.3)' }}>{ing}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '50px' }}>
              <h4 style={{ color: theme.orange, letterSpacing: '4px', borderBottom: `2px solid ${theme.orange}55`, paddingBottom: '10px', marginBottom: '20px', textShadow: `0 0 10px ${theme.orange}` }}>NUTRITIONAL INFO</h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                {Object.entries(selectedRecipe.nutrients || {}).map(([key, val]) => (
                  <div key={key} style={{ background: 'rgba(251, 140, 0, 0.1)', padding: '15px', borderRadius: '20px', border: `1px solid ${theme.orange}33`, textAlign: 'center' }}>
                    <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.6, marginBottom: '5px' }}>{key}</div>
                    <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: theme.orange, textShadow: `0 0 10px ${theme.orange}` }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={() => setSelectedRecipe(null)} style={{ 
              width: '100%', padding: '22px', borderRadius: '35px', background: theme.orange, 
              border: 'none', fontWeight: '900', color: '#000', fontSize: '1.2rem', 
              boxShadow: `0 0 40px ${theme.orange}`, cursor: 'none' 
            }}>CLOSE ARCHIVE</button>
          </div>
        </>
      )}

      <style>{`
        @keyframes bgMove {
          0% { transform: scale(1) translate(0, 0); }
          100% { transform: scale(1.15) translate(-2%, -1%); }
        }
        .search-glow:focus { box-shadow: 0 0 40px ${theme.orange}; border-color: ${theme.orange} !important; width: 550px !important; transition: 0.3s; }
        .btn-glow:hover:not(:disabled) { background: ${theme.orange} !important; color: #000 !important; box-shadow: 0 0 30px ${theme.orange} !important; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-thumb { background: ${theme.orange}; border-radius: 10px; }
      `}</style>
    </div>
  );
}

export default App;