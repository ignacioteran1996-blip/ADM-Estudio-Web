// ADM Estudio — Contact Form (v2 brand guide)
const ContactForm = ({ onSubmit, darkMode = false }) => {
  const [form, setForm] = React.useState({ nombre: '', email: '', tipo: 'Vivienda', superficie: '', descripcion: '' });
  const [sent, setSent] = React.useState(false);

  const fg       = darkMode ? '#fff'  : '#000';
  const fgSub    = darkMode ? '#7a8ab0' : '#5a5a5a';
  const labelClr = darkMode ? '#3a4a6a' : '#8a8a8a';
  const borderClr= darkMode ? 'rgba(255,255,255,0.12)' : '#c8c8c8';
  const focusBdr = darkMode ? 'rgba(255,255,255,0.6)' : '#000';
  const placeholderStyle = darkMode ? '#3a4a6a' : '#c8c8c8';

  const inputStyle = {
    width: '100%', fontFamily: "'Roboto', sans-serif", fontSize: '13px',
    fontWeight: 400, color: fg, background: 'transparent',
    border: 'none', borderBottom: `1px solid ${borderClr}`,
    padding: '9px 0', outline: 'none', letterSpacing: '0.02em',
  };
  const labelStyle = {
    display: 'block', fontFamily: "'Roboto', sans-serif",
    fontSize: '10px', fontWeight: 500, letterSpacing: '0.15em',
    textTransform: 'uppercase', color: labelClr, marginBottom: '6px',
  };

  if (sent) return (
    <div style={{ padding: '40px 0' }}>
      <div style={{ fontFamily: "'Roboto', sans-serif", fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: labelClr, marginBottom: '10px' }}>Mensaje enviado</div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '24px', fontWeight: 300, letterSpacing: '0.06em', textTransform: 'uppercase', color: fg }}>Nos pondremos en contacto pronto.</div>
    </div>
  );

  return (
    <form onSubmit={e => { e.preventDefault(); setSent(true); onSubmit && onSubmit(form); }} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div>
          <label style={labelStyle}>Nombre</label>
          <input style={inputStyle} placeholder="Ana García" value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
        </div>
        <div>
          <label style={labelStyle}>Email</label>
          <input style={{...inputStyle}} type="email" placeholder="ana@ejemplo.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div>
          <label style={labelStyle}>Tipo de Proyecto</label>
          <select style={{...inputStyle, cursor: 'pointer', appearance: 'none'}} value={form.tipo} onChange={e => setForm({...form, tipo: e.target.value})}>
            {['Vivienda', 'Comercial', 'Oficina', 'Interiorismo', 'Reforma'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
        <div>
          <label style={labelStyle}>Superficie Aprox.</label>
          <input style={inputStyle} placeholder="200 m²" value={form.superficie} onChange={e => setForm({...form, superficie: e.target.value})} />
        </div>
      </div>
      <div>
        <label style={labelStyle}>Descripción</label>
        <textarea style={{...inputStyle, resize: 'none', height: '72px'}} placeholder="Cuéntanos sobre tu proyecto..." value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
      </div>
      <div>
        <button type="submit" style={{
          background: darkMode ? '#fff' : '#000',
          color: darkMode ? '#000a36' : '#fff',
          border: 'none', cursor: 'pointer',
          fontFamily: "'DM Sans', sans-serif", fontSize: '11px', fontWeight: 700,
          letterSpacing: '0.12em', textTransform: 'uppercase', padding: '14px 40px',
          transition: 'opacity 200ms',
        }} onMouseEnter={e => e.target.style.opacity = '0.75'} onMouseLeave={e => e.target.style.opacity = '1'}>
          Enviar Consulta
        </button>
      </div>
    </form>
  );
};

Object.assign(window, { ContactForm });
