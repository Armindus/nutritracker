// State
let currentDate = new Date();
let currentMealType = '';

// DOM Elements
const dateDisplay = document.getElementById('current-date');
const totalCaloriesEl = document.getElementById('total-calories');
const totalProteinEl = document.getElementById('total-protein');
const totalCarbsEl = document.getElementById('total-carbs');
const modal = document.getElementById('add-modal');
const addFoodForm = document.getElementById('add-food-form');

// AI & Settings Elements
const settingsBtn = document.getElementById('settings-btn');
const settingsModal = document.getElementById('settings-modal');
const closeSettingsBtn = document.getElementById('close-settings');
const settingsForm = document.getElementById('settings-form');
const apiKeyInput = document.getElementById('api-key');
const aiAnalyzeBtn = document.getElementById('ai-analyze-btn');
const aiLoading = document.getElementById('ai-loading');
const aiTextBtn = document.getElementById('ai-text-btn');
const foodNameInput = document.getElementById('food-name');
const imageInput = document.getElementById('image-input');

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    // Set default API key if provided by user
    const DEFAULT_API_KEY = 'AIzaSyDf5-pvIJ9mxPEk42bswkSjA7BOqlhBqT8';
    if (!localStorage.getItem('gemini_api_key')) {
        localStorage.setItem('gemini_api_key', DEFAULT_API_KEY);
    }

    updateDateDisplay();
    loadDayData();
    loadSettings();
    setupEventListeners();
});

function setupEventListeners() {
    // Date Navigation
    document.getElementById('prev-day').addEventListener('click', () => changeDate(-1));
    document.getElementById('next-day').addEventListener('click', () => changeDate(1));

    // Modal Controls
    document.querySelector('.close-modal').addEventListener('click', closeModal);
    window.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
        if (e.target === settingsModal) closeSettings();
    });

    // Settings Controls
    settingsBtn.addEventListener('click', openSettings);
    closeSettingsBtn.addEventListener('click', closeSettings);
    settingsForm.addEventListener('submit', saveSettings);

    // AI Controls
    aiAnalyzeBtn.addEventListener('click', () => imageInput.click());
    imageInput.addEventListener('change', handleImageUpload);
    aiTextBtn.addEventListener('click', handleTextAnalysis);

    // Form Submission
    addFoodForm.addEventListener('submit', handleAddFood);
}

// Date Management
function formatDateKey(date) {
    return date.toISOString().split('T')[0];
}

function updateDateDisplay() {
    const today = new Date();
    const isToday = currentDate.toDateString() === today.toDateString();

    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    let dateString = currentDate.toLocaleDateString('pt-PT', options);

    // Capitalize first letter
    dateString = dateString.charAt(0).toUpperCase() + dateString.slice(1);

    dateDisplay.textContent = isToday ? 'Hoje' : dateString;
}

function changeDate(days) {
    currentDate.setDate(currentDate.getDate() + days);
    updateDateDisplay();
    loadDayData();
}

// Data Management
function getDayData() {
    const key = formatDateKey(currentDate);
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : {
        breakfast: [],
        lunch: [],
        snack: [],
        dinner: [],
        supper: []
    };
}

function saveDayData(data) {
    const key = formatDateKey(currentDate);
    localStorage.setItem(key, JSON.stringify(data));
    updateUI(data);
}

function loadDayData() {
    const data = getDayData();
    updateUI(data);
}

// UI Updates
function updateUI(data) {
    let totalCalories = 0;
    let totalProtein = 0;
    let totalCarbs = 0;

    // Update each meal section
    ['breakfast', 'lunch', 'snack', 'dinner', 'supper'].forEach(meal => {
        const listEl = document.getElementById(`list-${meal}`);
        const sectionEl = document.querySelector(`.meal-section[data-meal="${meal}"]`);
        const totalEl = sectionEl.querySelector('.meal-total');

        listEl.innerHTML = '';
        let mealCalories = 0;

        data[meal].forEach((item, index) => {
            const itemCalories = item.calories || 0;
            const itemProtein = item.protein || 0;
            const itemCarbs = item.carbs || 0;

            mealCalories += itemCalories;
            totalCalories += itemCalories;
            totalProtein += itemProtein;
            totalCarbs += itemCarbs;

            const li = document.createElement('li');
            li.className = 'food-item';

            const infoDiv = document.createElement('div');
            infoDiv.className = 'food-info';
            infoDiv.innerHTML = `
                <span class="food-name">${item.name}</span>
                <span class="food-macros">${itemCalories} kcal • ${itemProtein}g prot • ${itemCarbs}g hidr</span>
            `;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.innerHTML = '<i class="fas fa-trash"></i>';
            deleteBtn.onclick = () => deleteFood(meal, index);

            li.appendChild(infoDiv);
            li.appendChild(deleteBtn);
            listEl.appendChild(li);
        });

        totalEl.textContent = `${mealCalories} kcal`;
    });

    // Animate numbers if elements exist
    if (totalCaloriesEl) {
        animateValue(totalCaloriesEl, parseInt(totalCaloriesEl.textContent) || 0, totalCalories, 500);
    }
    if (totalProteinEl) {
        animateValue(totalProteinEl, parseInt(totalProteinEl.textContent) || 0, totalProtein, 500);
    }
    if (totalCarbsEl) {
        animateValue(totalCarbsEl, parseInt(totalCarbsEl.textContent) || 0, totalCarbs, 500);
    }
}

function animateValue(obj, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.innerHTML = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// Modal Functions
window.openModal = function (mealType) {
    currentMealType = mealType;
    modal.classList.add('active');
    document.getElementById('food-name').focus();
}

function closeModal() {
    modal.classList.remove('active');
    addFoodForm.reset();
    aiLoading.classList.add('hidden');
}

// Settings Functions
function openSettings() {
    settingsModal.classList.add('active');
}

function closeSettings() {
    settingsModal.classList.remove('active');
}

function loadSettings() {
    const key = localStorage.getItem('gemini_api_key');
    if (key) apiKeyInput.value = key;
}

function saveSettings(e) {
    e.preventDefault();
    const key = apiKeyInput.value.trim();
    if (key) {
        localStorage.setItem('gemini_api_key', key);
        closeSettings();
        alert('API Key guardada com sucesso!');
    }
}

// AI Functions
async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey) {
        alert('Por favor, configure a sua API Key do Google Gemini nas configurações primeiro.');
        openSettings();
        return;
    }

    try {
        aiLoading.classList.remove('hidden');
        aiAnalyzeBtn.disabled = true;

        const base64Data = await convertToBase64(file);
        const result = await analyzeImageWithGemini(base64Data, apiKey);

        if (result) {
            document.getElementById('food-name').value = result.name;
            document.getElementById('food-calories').value = result.calories;
            document.getElementById('food-protein').value = result.protein;
            document.getElementById('food-carbs').value = result.carbs || 0;
        }
    } catch (error) {
        console.error('Erro na análise:', error);
        alert('Erro ao analisar a imagem. Verifique a sua API Key e tente novamente.');
    } finally {
        aiLoading.classList.add('hidden');
        aiAnalyzeBtn.disabled = false;
        imageInput.value = ''; // Reset input
    }
}

function convertToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
            const base64String = reader.result.split(',')[1];
            resolve(base64String);
        };
        reader.onerror = error => reject(error);
    });
}

async function analyzeImageWithGemini(base64Image, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const prompt = `
        Analise esta imagem de um produto alimentar (pode incluir código de barras ou embalagem).
        
        INSTRUÇÕES:
        1. Identifique o produto pelo nome visível na embalagem ou pelo tipo de alimento
        2. Procure a TABELA NUTRICIONAL na imagem (geralmente perto do código de barras)
        3. Extraia os valores de Calorias (kcal), Proteína (g) e Hidratos de Carbono (g) POR PORÇÃO TÍPICA
        4. Se a tabela nutricional não estiver visível ou legível, estime valores aproximados baseados no tipo de produto
        
        Retorne APENAS um objeto JSON válido com este formato, sem markdown ou texto adicional:
        {
            "name": "Nome do produto (em Português)",
            "calories": 0,
            "protein": 0,
            "carbs": 0
        }
    `;

    const payload = {
        contents: [{
            parts: [
                { text: prompt },
                {
                    inline_data: {
                        mime_type: "image/jpeg",
                        data: base64Image
                    }
                }
            ]
        }]
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;

    // Clean markdown if present (```json ... ```)
    const jsonString = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonString);
}

async function handleTextAnalysis() {
    const foodName = foodNameInput.value.trim();
    if (!foodName) {
        alert('Por favor, digite o nome do alimento primeiro.');
        return;
    }

    const apiKey = localStorage.getItem('gemini_api_key');
    if (!apiKey) {
        alert('Por favor, configure a sua API Key do Google Gemini nas configurações primeiro.');
        openSettings();
        return;
    }

    try {
        aiTextBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        aiTextBtn.disabled = true;

        const result = await analyzeTextWithGemini(foodName, apiKey);

        if (result) {
            document.getElementById('food-calories').value = result.calories;
            document.getElementById('food-protein').value = result.protein;
            document.getElementById('food-carbs').value = result.carbs || 0;
        }
    } catch (error) {
        console.error('Erro na análise de texto:', error);
        alert('Erro ao estimar valores. Tente novamente.');
    } finally {
        aiTextBtn.innerHTML = '<i class="fas fa-magic"></i>';
        aiTextBtn.disabled = false;
    }
}

async function analyzeTextWithGemini(foodName, apiKey) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;

    const prompt = `
        Estime as calorias (kcal), proteína (g) e hidratos de carbono (g) para uma porção média de: ${foodName}.
        Retorne APENAS um objeto JSON válido com este formato:
        {
            "calories": 0,
            "protein": 0,
            "carbs": 0
        }
    `;

    const payload = {
        contents: [{
            parts: [{ text: prompt }]
        }]
    };

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
    });

    if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
    }

    const data = await response.json();
    const text = data.candidates[0].content.parts[0].text;

    const jsonString = text.replace(/```json|```/g, '').trim();
    return JSON.parse(jsonString);
}

// Actions
function handleAddFood(e) {
    e.preventDefault();

    const name = document.getElementById('food-name').value;
    const calories = parseInt(document.getElementById('food-calories').value) || 0;
    const protein = parseInt(document.getElementById('food-protein').value) || 0;
    const carbs = parseInt(document.getElementById('food-carbs').value) || 0;

    const data = getDayData();
    data[currentMealType].push({ name, calories, protein, carbs });

    saveDayData(data);
    closeModal();
}

window.deleteFood = function (mealType, index) {
    if (confirm('Tem a certeza que quer remover este item?')) {
        const data = getDayData();
        data[mealType].splice(index, 1);
        saveDayData(data);
    }
}

// === EVOLUTION PAGE ===

// Chart instances
let charts = {
    calories: null,
    protein: null,
    carbs: null
};

// Tab Switching
document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', function () {
        const targetPage = this.getAttribute('data-page');

        // Update nav items
        document.querySelectorAll('.nav-item').forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');

        // Update pages
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        document.getElementById(targetPage).classList.add('active');

        // If switching to evolution page, update charts
        if (targetPage === 'evolution-page') {
            updateEvolutionCharts();
        }
    });
});

// Get last 7 days of data
function getLast7DaysData() {
    const data = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateKey = formatDateForStorage(date);
        const dayData = JSON.parse(localStorage.getItem(dateKey) || 'null');

        let totalCalories = 0;
        let totalProtein = 0;
        let totalCarbs = 0;

        if (dayData) {
            ['breakfast', 'lunch', 'snack', 'dinner', 'supper'].forEach(meal => {
                dayData[meal].forEach(item => {
                    totalCalories += item.calories || 0;
                    totalProtein += item.protein || 0;
                    totalCarbs += item.carbs || 0;
                });
            });
        }

        data.push({
            date: formatDate(date, true),
            calories: totalCalories,
            protein: totalProtein,
            carbs: totalCarbs
        });
    }

    return data;
}

function formatDate(date, short = false) {
    if (short) {
        const options = { day: '2-digit', month: '2-digit' };
        return date.toLocaleDateString('pt-PT', options);
    }
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('pt-PT', options);
}

// Create/Update Charts
function updateEvolutionCharts() {
    const data = getLast7DaysData();
    const labels = data.map(d => d.date);

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                display: false
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    color: '#94a3b8'
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                }
            },
            x: {
                ticks: {
                    color: '#94a3b8'
                },
                grid: {
                    color: 'rgba(255, 255, 255, 0.05)'
                }
            }
        }
    };

    // Calories Chart
    if (charts.calories) charts.calories.destroy();
    charts.calories = new Chart(document.getElementById('calories-chart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Calorias',
                data: data.map(d => d.calories),
                backgroundColor: '#10b981',
                borderColor: '#10b981',
                borderWidth: 1
            }]
        },
        options: commonOptions
    });

    // Protein Chart
    if (charts.protein) charts.protein.destroy();
    charts.protein = new Chart(document.getElementById('protein-chart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Proteína',
                data: data.map(d => d.protein),
                backgroundColor: '#8b5cf6',
                borderColor: '#8b5cf6',
                borderWidth: 1
            }]
        },
        options: commonOptions
    });

    // Carbs Chart
    if (charts.carbs) charts.carbs.destroy();
    charts.carbs = new Chart(document.getElementById('carbs-chart'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'Hidratos',
                data: data.map(d => d.carbs),
                backgroundColor: '#3b82f6',
                borderColor: '#3b82f6',
                borderWidth: 1
            }]
        },
        options: commonOptions
    });
}

// PDF Export
document.getElementById('export-pdf-btn').addEventListener('click', exportToPDF);

function exportToPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const data = getLast7DaysData();

    // Title
    doc.setFontSize(20);
    doc.text('Relatório de Evolução Nutricional', 14, 20);

    doc.setFontSize(12);
    doc.text('Últimos 7 dias', 14, 30);

    let y = 45;

    // Table
    doc.setFontSize(10);
    doc.text('Data', 14, y);
    doc.text('Calorias', 50, y);
    doc.text('Proteína', 90, y);
    doc.text('Hidratos', 130, y);

    y += 10;

    data.forEach((day, index) => {
        doc.text(day.date, 14, y);
        doc.text(`${day.calories} kcal`, 50, y);
        doc.text(`${day.protein} g`, 90, y);
        doc.text(`${day.carbs} g`, 130, y);
        y += 8;
    });

    // Summary
    y += 10;
    doc.setFontSize(12);
    doc.text('Resumo', 14, y);
    y += 10;

    doc.setFontSize(10);
    const avgCalories = Math.round(data.reduce((sum, d) => sum + d.calories, 0) / 7);
    const avgProtein = Math.round(data.reduce((sum, d) => sum + d.protein, 0) / 7);
    const avgCarbs = Math.round(data.reduce((sum, d) => sum + d.carbs, 0) / 7);

    doc.text(`Média Diária de Calorias: ${avgCalories} kcal`, 14, y);
    y += 8;
    doc.text(`Média Diária de Proteína: ${avgProtein} g`, 14, y);
    y += 8;
    doc.text(`Média Diária de Hidratos: ${avgCarbs} g`, 14, y);

    // Save
    const today = new Date().toISOString().split('T')[0];
    doc.save(`relatorio-nutricional-${today}.pdf`);
}

// Service Worker Registration for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered:', registration);
            })
            .catch(error => {
                console.log('SW registration failed:', error);
            });
    });
}
