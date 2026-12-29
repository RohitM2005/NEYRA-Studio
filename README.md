# NEYRA Studio

Use Node 22.12+ or Node 24. Run `npm install`, then `npm run dev`. Use `npm run build` and `npm run preview` to check production output. Vercel can use the Vite preset, the build script and the dist directory. The build generates HTML metadata for each route, including new case studies. No backend or environment variables are required.

## Before launch

- Set email and whatsapp in src/data/studio.js. Use international digits only for WhatsApp. Until configured, the site displays unavailable contact channels. Add approved people as introduction strings and social links as pairs of title and URL.
- The header and footer display public/neyra.png. The placement in src/index.css uses the original 1536 × 1024 artwork.
- Add approved WebP captures to public/projects and set each project's image (for example /projects/vishwakarma-cover.webp), alt and gallery (objects containing src and alt). Concept art appears until an image is supplied. Hero interfaces are illustrative design concepts.
- Check both external demos and review case study copy against approved materials. Add only confirmed technologies, outcomes and client names.

## Portfolio

Copy an object in src/data/projects.js. Use a unique lowercase URL slug and id. The category and optional tags become filters. Set featured to include a project on Home. The caseStudy overview serves as the long description. Empty gallery, client, technology and repository fields are hidden. Rebuild after changing the data.
