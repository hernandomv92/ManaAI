# Lumora Partner

Sitio web de Lumora Partner. Usa Next.js con App Router, React, TypeScript y Tailwind CSS.

## Desarrollo local

Usa Node.js 22 y npm. Instala las dependencias con el archivo de bloqueo:

```sh
npm ci
npm run dev
```

Abre [localhost:3000](http://localhost:3000). Si necesitas variables de entorno para trabajar con una integración, configúralas en `.env.local`. No subas ese archivo a Git.

## Código

- `app/`: páginas y endpoints. `app/page.tsx` es la portada y `app/procesamiento-de-ordenes/page.tsx` es la landing de pedidos.
- `components/`: componentes compartidos y de marketing.
- `lib/content.ts`: contenido y configuración compartida.
- `public/`: imágenes y otros recursos públicos.

## Verificación

```sh
npm run lint
npm run build
```

El sitio se despliega en Vercel. La rama `main` está vinculada a producción; usa una rama de trabajo y revisa el cambio antes de integrarlo.
