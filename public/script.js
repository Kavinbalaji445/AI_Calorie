const form = document.getElementById('foodForm');
const foodInput = document.getElementById('foodDescription');
const submitBtn = document.getElementById('submitBtn');
const resultsDiv = document.getElementById('results');
const errorDiv = document.getElementById('error');
const foodNameSpan = document.getElementById('foodName');
const caloriesSpan = document.getElementById('calories');
const servingSpan = document.getElementById('serving');
const servingContainer = document.getElementById('servingContainer');
const proteinSpan = document.getElementById('protein');
const carbsSpan = document.getElementById('carbs');
const fatSpan = document.getElementById('fat');
const fiberSpan = document.getElementById('fiber');
const sugarSpan = document.getElementById('sugar');
const sugarContainer = document.getElementById('sugarContainer');
const foodImage = document.getElementById('foodImage');
const imagePlaceholder = document.querySelector('.image-placeholder');

// Form submission handler
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const foodDescription = foodInput.value.trim();
    
    if (!foodDescription) {
        showError('Please enter a food description');
        return;
    }

    // Hide previous results and errors
    hideResults();
    hideError();
    
    // Show loading state
    setLoadingState(true);
    
    try {
        const response = await fetch('/api/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ foodDescription }),
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || 'Failed to analyze food');
        }

        // Display results
        displayResults(data);
        
        // Fetch and display food image
        fetchFoodImage(data.food || foodDescription);
        
    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'An error occurred. Please try again.');
    } finally {
        setLoadingState(false);
    }
});

function setLoadingState(isLoading) {
    if (isLoading) {
        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').style.display = 'none';
        submitBtn.querySelector('.btn-loader').style.display = 'inline';
    } else {
        submitBtn.disabled = false;
        submitBtn.querySelector('.btn-text').style.display = 'inline';
        submitBtn.querySelector('.btn-loader').style.display = 'none';
    }
}

function displayResults(data) {
    // Basic info
    foodNameSpan.textContent = data.food || 'Unknown';
    caloriesSpan.textContent = data.calories ? `${data.calories} kcal` : 'N/A';
    
    if (data.serving && data.serving !== 'null') {
        servingSpan.textContent = data.serving;
        servingContainer.style.display = 'flex';
    } else {
        servingContainer.style.display = 'none';
    }
    
    // Macronutrients
    proteinSpan.textContent = data.protein !== undefined ? data.protein.toFixed(1) : '0.0';
    carbsSpan.textContent = data.carbs !== undefined ? data.carbs.toFixed(1) : '0.0';
    fatSpan.textContent = data.fat !== undefined ? data.fat.toFixed(1) : '0.0';
    fiberSpan.textContent = data.fiber !== undefined ? data.fiber.toFixed(1) : '0.0';
    
    // Sugar (optional)
    if (data.sugar !== null && data.sugar !== undefined) {
        sugarSpan.textContent = data.sugar.toFixed(1);
        sugarContainer.style.display = 'block';
    } else {
        sugarContainer.style.display = 'none';
    }
    
    resultsDiv.classList.remove('hidden');
    
    // Scroll results into view smoothly
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showError(message) {
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
    
    // Scroll error into view
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function hideResults() {
    resultsDiv.classList.add('hidden');
}

function hideError() {
    errorDiv.classList.add('hidden');
}

// Fetch food image using a reliable image service
async function fetchFoodImage(foodName) {
    try {
        // Clean food name to extract main food item
        let searchTerm = foodName
            .toLowerCase()
            .replace(/\d+/g, '') // Remove numbers
            .replace(/\b(g|kg|oz|lb|ml|l|cup|cups|tbsp|tsp|slice|slices|piece|pieces|gram|grams)\b/gi, '') // Remove units
            .replace(/\b(large|small|medium|big|tiny|extra)\b/gi, '') // Remove size descriptors
            .replace(/\b(of|the|a|an|with|and|or)\b/gi, '') // Remove common words
            .trim()
            .split(/\s+/)
            .filter(word => word.length > 2)
            .slice(0, 1) // Take first meaningful word
            .join(' ');
        
        if (!searchTerm) {
            searchTerm = 'food';
        }
        
        // Map of common foods to reliable image URLs (using direct image links)
        const foodImageMap = {
            'apple': 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&h=400&fit=crop&auto=format',
            'chicken': 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=400&fit=crop&auto=format',
            'pizza': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&h=400&fit=crop&auto=format',
            'pasta': 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=600&h=400&fit=crop&auto=format',
            'bread': 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=400&fit=crop&auto=format',
            'rice': 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=600&h=400&fit=crop&auto=format',
            'banana': 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=600&h=400&fit=crop&auto=format',
            'orange': 'https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=600&h=400&fit=crop&auto=format',
            'salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=400&fit=crop&auto=format',
            'burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop&auto=format',
            'sandwich': 'https://images.unsplash.com/photo-1539252554453-80ab65ce3586?w=600&h=400&fit=crop&auto=format',
            'soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&h=400&fit=crop&auto=format',
            'fish': 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=600&h=400&fit=crop&auto=format',
            'steak': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop&auto=format',
            'egg': 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600&h=400&fit=crop&auto=format',
            'milk': 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600&h=400&fit=crop&auto=format',
            'cheese': 'https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=600&h=400&fit=crop&auto=format',
            'yogurt': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&h=400&fit=crop&auto=format',
            'cereal': 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=600&h=400&fit=crop&auto=format',
            'coffee': 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=600&h=400&fit=crop&auto=format',
        };
        
        // Get the main food keyword
        const foodKey = searchTerm.toLowerCase().trim();
        let finalImageUrl = foodImageMap[foodKey];
        
        // If no specific match, use a generic food image
        if (!finalImageUrl) {
            // Try to find partial match
            for (const [key, url] of Object.entries(foodImageMap)) {
                if (foodKey.includes(key) || key.includes(foodKey)) {
                    finalImageUrl = url;
                    break;
                }
            }
        }
        
        // Final fallback
        if (!finalImageUrl) {
            finalImageUrl = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&h=400&fit=crop&auto=format';
        }
        
        // Preload image
        const img = new Image();
        
        img.onload = () => {
            foodImage.src = finalImageUrl;
            foodImage.classList.remove('hidden');
            imagePlaceholder.style.display = 'none';
            foodImage.style.opacity = '0';
            setTimeout(() => {
                foodImage.style.transition = 'opacity 0.5s ease';
                foodImage.style.opacity = '1';
            }, 10);
        };
        
        img.onerror = () => {
            // Use a generic food placeholder
            const fallbackUrl = 'https://images.unsplash.com/photo-1504674900247-0877df9c836a?w=600&h=400&fit=crop&auto=format';
            foodImage.src = fallbackUrl;
            foodImage.classList.remove('hidden');
            imagePlaceholder.style.display = 'none';
        };
        
        img.src = finalImageUrl;
        
    } catch (error) {
        console.error('Error loading food image:', error);
        // Keep placeholder visible if image fails
        imagePlaceholder.style.display = 'flex';
        foodImage.classList.add('hidden');
    }
}

// Reset image when form is submitted
form.addEventListener('submit', () => {
    foodImage.classList.add('hidden');
    imagePlaceholder.style.display = 'flex';
});

// Allow Enter key to submit form
foodInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !submitBtn.disabled) {
        form.dispatchEvent(new Event('submit'));
    }
});


