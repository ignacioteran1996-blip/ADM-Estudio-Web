# ADM Estudio — Sitio Web

Sitio listo para desplegar en Vercel.

## Deploy en Vercel

1. Ir a https://vercel.com/new
2. Hacer clic en "Browse" o arrastrar esta carpeta completa
3. Vercel detecta que es un sitio estático automáticamente
4. Clic en "Deploy"
5. En 30 segundos te da un link público (ej: adm-estudio.vercel.app)

## Conectar dominio propio

Una vez desplegado:
1. Settings → Domains
2. Agregar admestudio.com.ar
3. Vercel te da 2 valores DNS para configurar en NIC.ar
4. Pegar esos valores en NIC.ar → DNS
5. Esperar de 1 a 24 hs hasta que propague

## Archivos

- index.html — Página principal
- Header.jsx, Footer.jsx, ProjectCard.jsx, ContactForm.jsx — Componentes
- assets/ — Logos y fotos
- fonts/ — Tipografía Roboto

## Próximos pasos sugeridos

- Conectar formulario de Contacto a Formspree o Netlify Forms
- Agregar más fotos de proyectos en assets/
- Agregar Google Analytics
