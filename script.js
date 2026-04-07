// --- JAVASCRIPT LOGIC ---
fetch('/info')
    .then(res => res.json())
    .then(data => {
        const galleryTitle = document.getElementById('gallery-title');
        if(galleryTitle) galleryTitle.innerText = data.app_name;
    });

const API_URL = 'https://dummyjson.com/recipes';
const container = document.getElementById('recipe-container');
const searchInput = document.getElementById('search');
const loadingEl = document.getElementById('loading');
const errorEl = document.getElementById('error');
const modal = document.getElementById('modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.getElementById('close-modal');

let allRecipes = [];

// 1. Fetch Data
async function fetchRecipes() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Gagal mengambil data dari server.');

        const data = await response.json();
        allRecipes = data.recipes;
        displayRecipes(allRecipes);
        loadingEl.style.display = 'none';
    } catch (err) {
        loadingEl.style.display = 'none';
        errorEl.textContent = `Error: ${err.message}`;
        errorEl.style.display = 'block';
    }
}

// 2. Render Functions (DOM Manipulation)
function displayRecipes(recipes) {
    container.innerHTML = '';

    if (recipes.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">Tidak ada resep yang ditemukan.</p>';
        return;
    }

    recipes.forEach(recipe => {
        const card = document.createElement('article');
        card.className = 'card';
        // HTML Semantik dan Aksesibilitas
        card.innerHTML = `
                    <img src="${recipe.image}" alt="Gambar masakan ${recipe.name}" class="card-image" loading="lazy">
                    <div class="card-content">
                        <div class="card-tags">
                            ${recipe.tags.slice(0, 3).map(tag => `<span class="tag">${tag}</span>`).join('')}
                        </div>
                        <h3 class="card-title">${recipe.name}</h3>
                        <div class="card-info">
                            <span>⭐ ${recipe.rating} (${recipe.reviewCount})</span>
                            <span>⏱ ${recipe.prepTimeMinutes + recipe.cookTimeMinutes} mnt</span>
                        </div>
                        <div style="font-size: 0.9rem; color: #64748b; margin-bottom: 1rem;">
                            Difficulty: <strong>${recipe.difficulty}</strong>
                        </div>
                        <button class="btn" onclick="openModal(${recipe.id})" aria-label="Lihat detail resep ${recipe.name}">Lihat Detail</button>
                    </div>
                `;
        container.appendChild(card);
    });
}

// 3. Search Logic
searchInput.addEventListener('input', (e) => {
    const term = e.target.value.toLowerCase();
    const filtered = allRecipes.filter(recipe =>
        recipe.name.toLowerCase().includes(term) ||
        recipe.cuisine.toLowerCase().includes(term)
    );
    displayRecipes(filtered);
});

// 4. Modal Logic & Accessibility (Focus Trapping)
window.openModal = function (id) {
    const recipe = allRecipes.find(r => r.id === id);
    if (!recipe) return;

    modalBody.innerHTML = `
                <h2 style="margin-bottom: 1rem;">${recipe.name}</h2>
                <img src="${recipe.image}" alt="${recipe.name}" style="width:100%; height: 250px; object-fit:cover; border-radius:8px; margin-bottom:1rem;">
                
                <h3>Bahan-bahan:</h3>
                <ul style="margin-bottom: 1rem; padding-left: 1.5rem;">
                    ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
                </ul>

                <h3>Instruksi:</h3>
                <ol style="padding-left: 1.5rem; margin-bottom: 1rem;">
                    ${recipe.instructions.map(inst => `<li style="margin-bottom:0.5rem;">${inst}</li>`).join('')}
                </ol>

                <p><strong>Kalori:</strong> ${recipe.caloriesPerServing} per porsi</p>
            `;

    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    closeModalBtn.focus(); // Move focus to modal
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
};

function closeModal() {
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = 'auto';
}

closeModalBtn.addEventListener('click', closeModal);

// Close on outside click
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// Initialize
fetchRecipes();