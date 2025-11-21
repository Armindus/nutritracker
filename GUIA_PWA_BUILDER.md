# 🚀 Guia Completo: PWA Builder

## Passo 1: Hospedar a Aplicação Online

O PWA Builder precisa de um URL público. Aqui estão 3 opções GRATUITAS:

---

### Opção A: GitHub Pages (Recomendado) ⭐

#### 1.1 Criar Repositório no GitHub

1. Acesse https://github.com e faça login
2. Clique em **"New"** (novo repositório)
3. Nome: `nutritracker`
4. Marque **"Public"**
5. Clique em **"Create repository"**

#### 1.2 Fazer Upload dos Arquivos

**Via Web (Mais Fácil):**

1. No repositório criado, clique em **"Add file"** → **"Upload files"**
2. Arraste TODOS os arquivos da pasta `meal-tracker`:
   - index.html
   - style.css
   - script.js
   - manifest.json
   - sw.js
   - icon-192.png
   - icon-512.png
3. Clique em **"Commit changes"**

**Via Git (Alternativa):**

```bash
cd C:\Users\odnam\.gemini\antigravity\scratch\meal-tracker
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/SEU_USERNAME/nutritracker.git
git push -u origin main
```

#### 1.3 Ativar GitHub Pages

1. No repositório, vá em **Settings** → **Pages**
2. Em **"Source"**, selecione **"main"** branch
3. Clique em **"Save"**
4. Aguarde 1-2 minutos
5. Seu URL será: `https://SEU_USERNAME.github.io/nutritracker/`

---

### Opção B: Netlify (Mais Rápido) 🚀

1. Acesse https://app.netlify.com/
2. Faça login (pode usar GitHub)
3. Clique em **"Add new site"** → **"Deploy manually"**
4. Arraste a pasta `meal-tracker` completa
5. Aguarde o deploy
6. Seu URL será algo como: `https://random-name-123.netlify.app`
7. (Opcional) Clique em **"Domain settings"** para personalizar o nome

---

### Opção C: Vercel ⚡

1. Acesse https://vercel.com/
2. Faça login (pode usar GitHub)
3. Clique em **"Add New"** → **"Project"**
4. Arraste a pasta `meal-tracker`
5. Clique em **"Deploy"**
6. Seu URL será: `https://nutritracker.vercel.app`

---

## Passo 2: Usar o PWA Builder

### 2.1 Acessar PWA Builder

1. Vá para https://www.pwabuilder.com/
2. No campo **"Enter the URL of your PWA"**, cole o URL da sua aplicação hospedada
   - Exemplo: `https://seu-usuario.github.io/nutritracker/`
3. Clique em **"Start"**

### 2.2 Análise e Pontuação

O PWA Builder vai analisar sua aplicação e dar uma pontuação:

- ✅ Manifest válido
- ✅ Service Worker registrado
- ✅ HTTPS (GitHub Pages/Netlify/Vercel fornecem automaticamente)
- ✅ Ícones configurados

**Esperado:** Pontuação alta (80-100%)

### 2.3 Ajustar Manifest (Se Necessário)

1. Na aba **"Manifest"**, revise as configurações
2. Clique em **"Edit Your Manifest"** se quiser fazer ajustes
3. Certifique-se que:
   - Nome: **NutriTracker**
   - Ícones: 192x192 e 512x512 configurados
   - Display: **standalone**
   - Theme color: **#10b981**

### 2.4 Gerar Pacote Android

1. Vá para a aba **"Publish"**
2. Clique no botão **"Android"** ou **"Google Play"**
3. Escolha uma das opções:

   **Opção Simple (Quickstart):**
   - Clique em **"Download Package"**
   - Baixará um arquivo `.zip` com o APK pronto

   **Opção Advanced (Trusted Web Activity):**
   - Configure opções avançadas
   - SKU, versão, etc.
   - Baixe o pacote

4. Extraia o arquivo `.zip`
5. Dentro da pasta `Store Package`, encontrará:
   - `app-release-signed.apk` ← **Este é o APK final!**

---

## Passo 3: Instalar no Telemóvel

### 3.1 Transferir APK

**Opção 1: Via USB**
1. Conecte o telemóvel ao PC via USB
2. Copie o arquivo `app-release-signed.apk` para o telemóvel
3. No telemóvel, abra o gerenciador de arquivos
4. Toque no APK

**Opção 2: Via Email/Drive**
1. Envie o APK por email para si mesmo
2. No telemóvel, baixe o anexo
3. Toque no arquivo baixado

**Opção 3: Via ADB (Avançado)**
```bash
adb install app-release-signed.apk
```

### 3.2 Permitir Instalação de Fontes Desconhecidas

No Android:
1. Vá em **Configurações** → **Segurança**
2. Ative **"Fontes Desconhecidas"** ou **"Instalar apps desconhecidos"**
3. Permita para o navegador/gerenciador de arquivos que está usando

### 3.3 Instalar

1. Toque no APK
2. Clique em **"Instalar"**
3. Aguarde a instalação
4. Clique em **"Abrir"**

---

## Passo 4: Testar a Aplicação

✅ Teste todas as funcionalidades:
- Adicionar refeições
- Câmara (analisar com IA)
- Navegação entre datas
- Gráficos de evolução
- Exportar PDF
- Configurações da API

---

## 🔧 Resolução de Problemas

### Problema: PWA Builder diz "Manifest not found"

**Solução:**
1. Verifique se `manifest.json` está na raíz do site
2. Acesse manualmente: `https://seu-site.com/manifest.json`
3. Deve mostrar o JSON, não erro 404

### Problema: "Service Worker not registered"

**Solução:**
1. Certifique-se que `sw.js` está na raíz
2. HTTPS é obrigatório (GitHub Pages já fornece)
3. Teste: abra DevTools (F12) → Application → Service Workers

### Problema: Ícones não aparecem

**Solução:**
1. Verifique se `icon-192.png` e `icon-512.png` existem
2. Acesse: `https://seu-site.com/icon-512.png` (deve mostrar a imagem)
3. No manifest.json, confirme os caminhos

### Problema: APK não instala no telemóvel

**Solução:**
1. Habilite "Fontes Desconhecidas"
2. Certifique-se que baixou o arquivo completo (não corrompido)
3. Android 6.0+ é necessário

---

## 📊 Checklist Pre-Deploy

Antes de usar o PWA Builder, certifique-se:

- ✅ Todos os arquivos estão no repositório/servidor
- ✅ `manifest.json` está acessível
- ✅ `sw.js` está acessível
- ✅ Ícones `icon-192.png` e `icon-512.png` existem
- ✅ Site está acessível via HTTPS
- ✅ Service Worker registrado (verifique no console do navegador)

---

## 🎯 Resumo Rápido

1. **Hospedar** → GitHub Pages / Netlify / Vercel
2. **PWA Builder** → Cole URL → Clique "Start"
3. **Download** → Aba "Publish" → Android → Download Package
4. **Instalar** → Copie APK → Instale no telemóvel
5. **Aproveite!** 🎉

---

## 📞 Links Úteis

- PWA Builder: https://www.pwabuilder.com/
- GitHub Pages: https://pages.github.com/
- Netlify: https://www.netlify.com/
- Vercel: https://vercel.com/
- Teste PWA: https://web.dev/measure/

---

**Boa sorte! 🚀**
