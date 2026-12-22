# Geração de IA — Landing Page de Aplicação (Tráfego Direto)

Landing page de alta conversão com formulário de aplicação em 3 etapas, construída com React, Vite e Tailwind CSS v4.

## Como rodar localmente

```bash
npm install
npm run dev
```

Build de produção:

```bash
npm run build
```

## Integração com Google Sheets (aba `Geracao IA`)

1. Configure a variável de ambiente `VITE_APPS_SCRIPT_URL` com a URL publicada (`/exec`) do Google Apps Script (localmente em `.env`, ou nas variáveis de ambiente da Vercel/Netlify/Cloudflare):
   ```env
   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/SEU_DEPLOY_ID/exec
   ```
2. O módulo isolado para a aba `Geracao IA` está disponível em `apps-script/GeracaoIA.gs`. Todos os leads são enviados com `origem: "geracao_ia"` e gravados exclusivamente na aba `Geracao IA`, sem interferir em pixels, CAPI ou gatilhos de outras abas.
