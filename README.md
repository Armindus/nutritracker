# 🍽️ NutriTracker

**Aplicação de rastreamento de refeições e nutrição diária com IA**

Criado por Armando Ferreira

---

## 📋 Características

✅ **Rastreamento de Refeições** - 5 refeições diárias (Pequeno-almoço, Almoço, Lanche, Jantar, Ceia)  
✅ **Análise com IA** - Detecta alimentos através da câmara usando Google Gemini AI  
✅ **Preenchimento Automático** - IA sugere informações nutricionais  
✅ **Gráficos de Evolução** - Visualize sua nutrição dos últimos 7 dias  
✅ **Exportação PDF** - Gere relatórios nutricionais  
✅ **Dark Mode Premium** - Design moderno e elegante  
✅ **PWA** - Funciona offline e pode ser instalado como app  

---

## 📂 Estrutura de Ficheiros

```
meal-tracker/
├── index.html          # Estrutura principal da aplicação
├── style.css           # Estilos e design
├── script.js           # Lógica e funcionalidades
├── manifest.json       # Configuração PWA
├── sw.js              # Service Worker para offline
├── GUIA_APK.md        # Guia para converter em APK
└── README.md          # Este arquivo
```

---

## 🚀 Como Usar

### Localmente (Navegador)

1. Abra `index.html` num navegador moderno
2. Configure sua API Key do Google Gemini nas configurações
3. Comece a adicionar refeições!

### Com Servidor Local

```bash
# Na pasta do projeto
npx -y http-server -p 8080 --cors
```

Depois acesse: `http://localhost:8080`

---

## 📱 Converter para APK

Consulte o arquivo `GUIA_APK.md` para instruções detalhadas sobre como converter esta aplicação web em APK para Android.

**Opções disponíveis:**
1. Capacitor (profissional)
2. PWA Builder (online)
3. Website2APK (rápido)

---

## 🔧 Configuração

### API Key do Google Gemini

1. Vá para https://makersuite.google.com/app/apikey
2. Crie uma nova API key
3. Na aplicação, clique no ícone ⚙️ (Configurações)
4. Cole sua API key
5. Clique em "Salvar"

A chave é guardada localmente no seu navegador (localStorage).

---

## 📊 Funcionalidades

### 1. Adicionar Alimentos

- **Manual**: Digite nome, calorias, proteína e hidratos
- **Com IA (Câmara)**: Tire foto do alimento, a IA detecta e preenche
- **Com IA (Texto)**: Digite o nome, a IA preenche os valores nutricionais

### 2. Visualizar Evolução

- Gráficos dos últimos 7 dias
- Calorias, Proteína e Hidratos de Carbono
- Exportar relatório em PDF

### 3. Navegar por Datas

- Use as setas ← → para ver dias anteriores/seguintes
- Os dados são salvos localmente no navegador

---

## 💾 Armazenamento de Dados

Todos os dados são armazenados localmente no navegador usando `localStorage`:

- `meals_YYYY-MM-DD` - Refeições de cada dia
- `geminiApiKey` - Chave API do Gemini

**Importante**: Limpar o cache do navegador apaga todos os dados!

---

## 🎨 Tecnologias Utilizadas

- **HTML5** - Estrutura
- **CSS3** - Design premium dark mode
- **JavaScript** - Lógica da aplicação
- **Google Gemini AI** - Análise de imagens e texto
- **Chart.js** - Gráficos de evolução
- **jsPDF** - Geração de relatórios PDF
- **Font Awesome** - Ícones
- **Google Fonts (Outfit)** - Tipografia

---

## 📄 Licença

Este projeto foi criado para uso pessoal. Todos os direitos reservados.

---

## 🤝 Contribuir

Este é um projeto pessoal, mas sugestões são bem-vindas!

---

## 📞 Suporte

Para questões ou melhorias, contacte Armando Ferreira.

---

## 🔄 Versões

**v1.0** (21 Nov 2024)
- Lançamento inicial
- Sistema de rastreamento de refeições
- Integração com IA
- Gráficos de evolução
- Exportação PDF
- PWA funcional

---

**Desenvolvido com ❤️ por Armando Ferreira | SUD**
