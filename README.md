# 🌿 Scheda di Riconoscimento — Manutentore del Verde

App React per l'esame **Manutentore del Verde**
(Accordo CSR 22/02/2018 · Regione Abruzzo)

## Deploy → mv.francescolavella.it

### 1. Prima volta: crea il repo e fai il primo deploy

```bash
git init
git add .
git commit -m "init: scheda manutentore del verde"
git branch -M main
git remote add origin git@github.com:francescolv/scheda-verde.git
git push -u origin main
npm run deploy
```

`npm run deploy` fa build + push automatico sul branch `gh-pages`.

### 2. Configura GitHub Pages

Nel repo GitHub → **Settings → Pages**:
- Source: `Deploy from a branch`
- Branch: `gh-pages` / `/ (root)`
- Custom domain: `mv.francescolavella.it`
- ✅ Enforce HTTPS

### 3. DNS — aggiungi record CNAME

Nel pannello del tuo registrar/DNS (dove gestisci francescolavella.it):

| Tipo  | Nome | Valore                          | TTL  |
|-------|------|---------------------------------|------|
| CNAME | mv   | francescolv.github.io          | 3600 |

Aspetta 5–30 min per la propagazione DNS.

### 4. Aggiornamenti futuri

```bash
npm run deploy
```

Fine. Fa tutto da solo.

## Sviluppo locale

```bash
npm install
npm run dev
```
