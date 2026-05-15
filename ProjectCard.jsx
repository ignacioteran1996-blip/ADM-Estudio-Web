// ADM Estudio — Project Card (v2 brand guide)
const ProjectCard = ({ title, category, location, area, year, index = 0, onClick }) => {
  const [hov, setHov] = React.useState(false);
  // Alternating: white, navy, material
  const variants = [
    { bg: '#fff', imgBg: '#e9e4e0', titleColor: '#000', tagColor: '#8a8a8a', lineColor: 'rgba(0,0,0,0.08)', metaColor: '#aaa' },
    { bg: '#000a36', imgBg: '#001364', titleColor: '#fff', tagColor: '#3a4a6a', lineColor: 'rgba(255,255,255,0.07)', metaColor: '#3a4a6a' },
    { bg: '#e9e4e0', imgBg: '#dddddd', titleColor: '#000', tagColor: '#8a8a8a', lineColor: 'rgba(0,0,0,0.08)', metaColor: '#aaa' },
  ];
  const v = variants[index % 3];

  return (
    <div onClick={onClick} onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)} style={{
      background: v.bg, cursor: 'pointer', padding: '20px',
      transition: 'transform 300ms ease-in-out',
      transform: hov ? 'translateY(-2px)' : 'translateY(0)',
    }}>
      {/* Image */}
      <div style={{
        width: '100%', height: '200px', background: v.imgBg,
        marginBottom: '16px', overflow: 'hidden', position: 'relative',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: v.tagColor, fontFamily: "'Roboto', sans-serif", opacity: hov ? 0 : 0.5, transition: 'opacity 200ms' }}>Imagen</span>
        {/* Hover indicator */}
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', background: '#2550ff', transform: hov ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 300ms ease-in-out', transformOrigin: 'left' }}></div>
      </div>

      <div style={{ fontFamily: "'Roboto', sans-serif", fontSize: '10px', fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: v.tagColor, marginBottom: '6px' }}>
        {category} · {location}
      </div>
      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '18px', fontWeight: 400, letterSpacing: '0.03em', textTransform: 'uppercase', color: v.titleColor, lineHeight: 1.1, marginBottom: '14px' }}>
        {title}
      </div>
      <div style={{ borderTop: `1px solid ${v.lineColor}`, paddingTop: '12px', display: 'flex', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: v.metaColor }}>{area}</span>
        <span style={{ fontFamily: "'Roboto', sans-serif", fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: v.metaColor }}>{year}</span>
      </div>
    </div>
  );
};

Object.assign(window, { ProjectCard });
