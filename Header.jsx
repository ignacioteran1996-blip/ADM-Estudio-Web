// ADM Estudio — Header (v2 brand guide)
const ADMHeader = ({ currentPage = 'inicio', onNav, menuOpen, onMenuToggle }) => {
  const navItems = [
    { id: 'quienes-somos', label: 'Quiénes Somos' },
    { id: 'metodologia', label: 'Metodología' },
    { id: 'proyectos', label: 'Proyectos' },
    { id: 'contacto', label: 'Contacto' },
  ];

  const dark = currentPage === 'inicio';
  const bg         = dark ? '#000a36' : '#e9e4e0';
  const borderClr  = dark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.1)';
  const navActive  = dark ? '#2550ff' : '#000';
  const navDefault = dark ? 'rgba(37,80,255,0.45)' : '#5a5a5a';
  const buscarClr  = dark ? 'rgba(37,80,255,0.4)' : '#8a8a8a';
  const hamClr     = dark ? '#2550ff' : '#000';

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      background: bg,
      borderBottom: `1px solid ${borderClr}`,
    }}>
      {/* Top bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 32px', height: '56px' }}>
        {/* Hamburger */}
        <button onClick={onMenuToggle} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          <span style={{ display: 'block', width: '22px', height: '1.5px', background: menuOpen ? 'transparent' : hamClr, transition: 'all 200ms' }}></span>
          <span style={{ display: 'block', width: '22px', height: '1.5px', background: hamClr, transform: menuOpen ? 'rotate(45deg) translate(4px, 4px)' : 'none', transition: 'all 200ms' }}></span>
          <span style={{ display: 'block', width: '22px', height: '1.5px', background: hamClr, transform: menuOpen ? 'rotate(-45deg) translate(4px, -4px)' : 'none', transition: 'all 200ms' }}></span>
        </button>

        {/* Logo — centered */}
        <button onClick={() => onNav('inicio')} style={{
          background: 'none', border: 'none', cursor: 'pointer',
          position: 'absolute', left: '50%', transform: 'translateX(-50%)',
          padding: 0, lineHeight: 0,
        }}>
          {dark ? (
            /* Dark mode: text logo in Azul Eléctrico */
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 400, fontSize: '22px', letterSpacing: '0.02em', textTransform: 'uppercase', color: '#2550ff', userSelect: 'none', lineHeight: 1, whiteSpace: 'nowrap' }}>
              <span style={{ fontWeight: 700 }}>ADM</span>ESTUDIO
            </span>
          ) : (
            /* Light mode: actual PNG logo */
            <img src="./assets/logo-black-on-white.png" alt="ADM Estudio" style={{ height: '22px', width: 'auto', display: 'block' }} />
          )}
        </button>

        {/* Right: buscar */}
        <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: "'Roboto', sans-serif", fontSize: '11px', fontWeight: 400, letterSpacing: '0.12em', textTransform: 'uppercase', color: buscarClr }}>
          Buscar
        </button>
      </div>

      {/* Nav row */}
      <div style={{ borderTop: `1px solid ${borderClr}`, display: 'flex', justifyContent: 'center', gap: '64px', padding: '0', height: '36px', alignItems: 'center' }}>
        {navItems.map(item => {
          const active = currentPage === item.id;
          return (
            <button key={item.id} onClick={() => onNav(item.id)} style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: active ? 500 : 400,
              letterSpacing: '0.12em', textTransform: 'uppercase',
              color: active ? navActive : navDefault,
              borderBottom: active ? `1px solid ${navActive}` : '1px solid transparent',
              paddingBottom: '2px',
              transition: 'color 200ms, border-color 200ms',
            }}>{item.label}</button>
          );
        })}
      </div>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div style={{ background: '#000a36', padding: '32px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {navItems.map(item => (
            <button key={item.id} onClick={() => { onNav(item.id); onMenuToggle(); }} style={{
              background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left',
              fontFamily: "'DM Sans', sans-serif", fontSize: '28px', fontWeight: 300,
              letterSpacing: '0.06em', textTransform: 'uppercase', color: '#fff',
              padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.08)',
            }}>{item.label}</button>
          ))}
        </div>
      )}
    </header>
  );
};

Object.assign(window, { ADMHeader });
