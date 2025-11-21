# Guia: Converter NutriTracker para APK

## 📱 Opções para Criar APK

### Opção 1: Capacitor (Recomendado) ⭐

O Capacitor é a forma moderna e profissional de converter aplicações web em apps nativas.

#### Pré-requisitos:
- Node.js instalado ✅ (você já tem)
- Android Studio instalado
- Java JDK 11 ou superior

#### Passos:

1. **Inicializar projeto Capacitor**
```bash
cd C:\Users\odnam\.gemini\antigravity\scratch\meal-tracker
npm init -y
npm install @capacitor/core @capacitor/cli
npx cap init
```

Quando solicitado:
- **App name**: NutriTracker
- **App ID**: com.armandoferreira.nutritracker
- **Web asset directory**: . (ponto, pois os arquivos já estão na raiz)

2. **Adicionar plataforma Android**
```bash
npm install @capacitor/android
npx cap add android
```

3. **Sincronizar arquivos**
```bash
npx cap sync
```

4. **Abrir no Android Studio**
```bash
npx cap open android
```

5. **No Android Studio:**
   - Aguarde o Gradle Build concluir
   - Clique em **Build** → **Build Bundle(s) / APK(s)** → **Build APK(s)**
   - Aguarde a compilação
   - O APK estará em: `android/app/build/outputs/apk/debug/app-debug.apk`

6. **Transferir para o telemóvel:**
   - Copie o arquivo `app-debug.apk` para o telemóvel
   - Instale (pode precisar habilitar "Fontes Desconhecidas" nas configurações)

---

### Opção 2: PWA Builder (Mais Simples) 🚀

Se não quiser instalar Android Studio, pode usar PWA Builder online.

#### Passos:

1. **Adicionar Manifest e Service Worker**

Crie o arquivo `manifest.json`:
```json
{
  "name": "NutriTracker",
  "short_name": "NutriTracker",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#0f1419",
  "theme_color": "#10b981",
  "icons": [
    {
      "src": "icon-192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "icon-512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
```

2. **Adicionar ao index.html** (no `<head>`):
```html
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#10b981">
```

3. **Fazer upload para GitHub Pages ou Netlify**

4. **Ir para https://www.pwabuilder.com/**
   - Colar a URL da sua aplicação hospedada
   - Fazer download do pacote Android
   - Seguir as instruções para gerar o APK

---

### Opção 3: APK Builder Online (Mais Rápido) ⚡

Use serviços online que não requerem instalação:

1. **Website2APK Builder** - https://websitetoapk.com/
2. **AppGeyser** - https://appgeyser.com/

**Passos:**
1. Faça upload dos seus arquivos (HTML, CSS, JS)
2. Configure o nome e ícone da app
3. Gere e baixe o APK

**Nota:** Estas opções online são menos profissionais mas funcionam para testes rápidos.

---

## 📦 Preparar Projeto para Modificações Futuras

### Criar Repositório Git

```bash
cd C:\Users\odnam\.gemini\antigravity\scratch\meal-tracker
git init
git add .
git commit -m "Initial commit - NutriTracker v1.0"
```

### Criar .gitignore

```
node_modules/
android/
ios/
*.backup
.DS_Store
```

### Fazer Backup

Copie toda a pasta `meal-tracker` para um local seguro:
- OneDrive
- Google Drive
- GitHub (recomendado)

---

## 🔧 Configurações Importantes para Mobile

Para melhor experiência no telemóvel, já incluí:

✅ Viewport configurado corretamente
✅ Touch-friendly (botões grandes)
✅ Responsive design
✅ Dark mode nativo
✅ Suporte para câmera (`capture="environment"`)

### Permissões Necessárias no AndroidManifest.xml

Se usar Capacitor, adicione em `android/app/src/main/AndroidManifest.xml`:

```xml
<uses-permission android:name="android.permission.INTERNET" />
<uses-permission android:name="android.permission.CAMERA" />
```

---

## 📱 Testar no Telemóvel (Sem APK)

Antes de gerar APK, pode testar diretamente:

1. **No telemóvel, abra o navegador**
2. **Acesse:** `http://[SEU_IP_PC]:8080`
   - Descubra seu IP: `ipconfig` (Windows) ou `ifconfig` (Mac/Linux)
   - Exemplo: `http://192.168.1.100:8080`

3. **O servidor já está rodando!** ✅

---

## 🎯 Recomendação Final

Para começar **AGORA**:
1. Use a **Opção 3** (APK Builder Online) para teste rápido
2. Teste no telemóvel primeiro via navegador (servidor já rodando)

Para projeto **PROFISSIONAL**:
1. Use a **Opção 1** (Capacitor)
2. Publique no Google Play Store

---

## 📞 Suporte

Se tiver dúvidas em qualquer passo, posso ajudá-lo a:
- Instalar Android Studio
- Configurar o Capacitor
- Criar ícones da app
- Fazer upload para GitHub
- Deploy online

Bom trabalho! 🚀
