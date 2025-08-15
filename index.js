let food = document.querySelector('.food');

let indian = document.querySelector('#Indian')
let canadian = document.querySelector('#Canadian')
let american = document.querySelector('#American')
let thai = document.querySelector('#Thai')
let british = document.querySelector('#British')
let russian = document.querySelector('#Russian')

let recipe;

const fetchData = async (area) => {
    try {
        // Show loading state
        showLoading();
        
        const api = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
        
        if (!api.ok) {
            throw new Error(`HTTP error! status: ${api.status}`);
        }
        
        const data = await api.json();
        recipe = data.meals;
        
        // Add a small delay to show loading animation
        setTimeout(() => {
            showData(recipe);
        }, 300);
        
    } catch (error) {
        console.error('Error fetching data:', error);
        showError('Failed to fetch recipes. Please try again.');
    }
};
const searchRecipe = () => {
    let input = document.querySelector('#search');

    input.addEventListener('keydown', async (e) => {
        if (e.key === 'Enter') {
            let inputValue = input.value.trim();
            
            if (!inputValue) {
                showError('Please enter a recipe name to search.');
                return;
            }

            try {
                // Show loading state
                showLoading();
                
                const api = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${inputValue}`);
                
                if (!api.ok) {
                    throw new Error(`HTTP error! status: ${api.status}`);
                }
                
                const data = await api.json();
                recipe = data.meals;

                // Add a small delay to show loading animation
                setTimeout(() => {
                    showData(recipe);
                }, 300);
                
            } catch (error) {
                console.error('Error searching recipes:', error);
                showError('Failed to search recipes. Please try again.');
            }
        }
    });
};
searchRecipe();

// Helper function to show loading state
const showLoading = () => {
    food.innerHTML = `
        <div class="col-12 text-center">
            <div class="loading"></div>
            <p class="text-light mt-3">Loading delicious recipes...</p>
        </div>
    `;
};

// Helper function to show error state
const showError = (message) => {
    food.innerHTML = `
        <div class="col-12 text-center">
            <div class="alert alert-danger" role="alert">
                <h4>Oops! Something went wrong</h4>
                <p>${message}</p>
            </div>
        </div>
    `;
};

let showData = (recipe) => {
    if (!recipe || recipe.length === 0) {
        food.innerHTML = `
            <div class="col-12 text-center">
                <div class="alert alert-warning" role="alert">
                    <h4>No recipes found!</h4>
                    <p>Try searching for a different recipe or cuisine.</p>
                </div>
            </div>
        `;
        return;
    }

    food.innerHTML = recipe
        .map(
            (meal) => `
            <div class="col-12 col-sm-6 col-md-4 col-lg-3 fade-in">
                <div class="recipe-card">
                    <img src="${meal.strMealThumb}" alt="${meal.strMeal}" class="recipe-image" loading="lazy" />
                    <h4 class="recipe-title">${meal.strMeal}</h4>
                </div>
            </div>
            `)
        .join("");
}


// Helper function to set active button
const setActiveButton = (activeButton) => {
    // Remove active class from all buttons
    document.querySelectorAll('.cuisine-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    // Add active class to clicked button
    activeButton.classList.add('active');
};

Canadian.addEventListener("click", (e) => {
    setActiveButton(e.target);
    fetchData("canadian");
});

American.addEventListener("click", (e) => {
    setActiveButton(e.target);
    fetchData("american");
});

Thai.addEventListener("click", (e) => {
    setActiveButton(e.target);
    fetchData("thai");
});

British.addEventListener("click", (e) => {
    setActiveButton(e.target);
    fetchData("british");
});

Russian.addEventListener("click", (e) => {
    setActiveButton(e.target);
    fetchData("russian");
});

indian.addEventListener("click", (e) => {
    setActiveButton(e.target);
    fetchData('indian');
});

// Initialize with Indian cuisine and set it as active
setActiveButton(indian);
fetchData('indian');

