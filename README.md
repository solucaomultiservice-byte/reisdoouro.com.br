
# Site — Curso de Ourives (Reis do Ouro)

Projeto Next.js + Tailwind pronto para **hospedar**.

## Como rodar localmente
```bash
npm install
npm run dev
```

## Deploy na Vercel (recomendado)
1. Crie uma conta em https://vercel.com
2. Clique em **New Project** → selecione **Import** do GitHub ou faça **Upload** do ZIP.
3. Build Command: `npm run build`  • Output: `.next` (detectado automaticamente)
4. Deploy.
5. Em **Domains**, conecte seu domínio (ex.: `reisdoouro.com.br`) e siga as instruções de DNS.

## Deploy na Netlify
1. Crie uma conta em https://netlify.com
2. New site → Import an existing project (ou Upload do ZIP)  
3. Build: `npm run build`  • Publish directory: use o adaptador Next (Netlify Plugin).
4. Conecte o domínio na aba Domains.

## Hospedar em Hostinger (cPanel/Nginx)
- **Opção Node**: use um plano que suporte Node.js e rode `npm run build && npm start`.
- **Opção estática**: `next build && next export` → pasta `out/` (algumas interações podem ser limitadas).

## Personalização
- Substitua `public/logo-reis-do-ouro.png` pela sua logomarca real.
- Ajuste SEO em `app/layout.tsx` (title, description, Open Graph).
- Troque imagens/cores conforme necessidade.
