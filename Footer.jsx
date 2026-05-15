// ADM Estudio — Footer (v2 brand guide)
const ADMFooter = () => (
  <footer style={{ background: '#000a36', color: '#fff', fontFamily: "'Roboto', sans-serif" }}>
    <div style={{ padding: '56px 48px 40px', display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr', gap: '48px' }}>
      {/* Brand column */}
      <div>
        <img
          src="./assets/logo-black-on-white.png"
          alt="ADM Estudio"
          style={{ height: '18px', width: 'auto', display: 'block', filter: 'invert(1)', marginBottom: '8px' }}
        />
        <div style={{ fontFamily: "'Roboto', sans-serif", fontSize: '10px', fontWeight: 400, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#3a4a6a', marginBottom: '20px' }}>
          Helguera · Terán · Helguera
        </div>
        <p style={{ fontSize: '12px', fontWeight: 300, lineHeight: 1.8, color: '#5a6a8a', maxWidth: '220px' }}>
          Arquitectura e interiorismo con una mirada precisa y contemporánea.
        </p>
      </div>

      {/* Nav */}
      <div>
        <div style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3a4a6a', marginBottom: '18px', fontFamily: "'DM Sans', sans-serif" }}>Navegación</div>
        {['Origen', 'Atelier', 'Proyectos', 'Contacto'].map(item => (
          <div key={item} style={{ fontSize: '12px', fontWeight: 400, color: '#7a8ab0', letterSpacing: '0.06em', marginBottom: '12px', cursor: 'pointer', transition: 'color 200ms' }}>{item}</div>
        ))}
      </div>

      {/* Contact */}
      <div>
        <div style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#3a4a6a', marginBottom: '18px', fontFamily: "'DM Sans', sans-serif" }}>Contacto</div>
        <div style={{ fontSize: '12px', fontWeight: 400, color: '#7a8ab0', lineHeight: 2 }}>
          <div>estudio@admestudio.com</div>
          <div>+54 381 000 0000</div>
          <div style={{ marginTop: '8px', color: '#5a6a8a' }}>Tucumán, Argentina</div>
        </div>
      </div>
    </div>

    <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '20px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div style={{ fontSize: '10px', fontWeight: 300, letterSpacing: '0.08em', color: '#3a4a6a' }}>© 2024 ADM Estudio. Todos los derechos reservados.</div>
      <div style={{ display: 'flex', gap: '24px' }}>
        {["Instagram", 'LinkedIn'].map(s => (
          <span key={s} style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#3a4a6a', cursor: 'pointer', fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
        ))}
      </div>
    </div>
  </footer>
);

Object.assign(window, { ADMFooter });
