// Food Calorie Calculator - Main JavaScript File

class FoodCalorieCalculator {
    constructor() {
        this.goals = {
            Breakfast: 400,
            Snack_Morning: 150,
            Lunch: 600,
            Snack_Evening: 200,
            Dinner: 500,
            Total: 1850
        };
        
        this.foodEntries = [];
        this.nutrients = {
            calories: 0,
            protein: 0,
            carbs: 0,
            fat: 0,
            fiber: 0,
            sugar: 0,
            sodium: 0,
            calcium: 0,
            iron: 0,
            vitaminC: 0
        };
        
        this.init();
    }
    
    init() {
        this.loadStoredData();
        this.bindEvents();
        this.updateDisplay();
        this.loadDefaultGoals();
    }
    
    loadDefaultGoals() {
        document.getElementById('breakfastGoal').value = this.goals.Breakfast;
        document.getElementById('snackMorningGoal').value = this.goals.Snack_Morning;
        document.getElementById('lunchGoal').value = this.goals.Lunch;
        document.getElementById('snackEveningGoal').value = this.goals.Snack_Evening;
        document.getElementById('dinnerGoal').value = this.goals.Dinner;
        document.getElementById('totalGoal').value = this.goals.Total;
    }
    
    bindEvents() {
        // Form submission
        document.getElementById('foodForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.addFoodEntry();
        });
        
        // Food name input for suggestions
        document.getElementById('foodName').addEventListener('input', (e) => {
            this.showFoodSuggestions(e.target.value);
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.form-group')) {
                this.hideFoodSuggestions();
            }
        });
    }
    
    async showFoodSuggestions(query) {
        if (query.length < 2) {
            this.hideFoodSuggestions();
            return;
        }
        
        const suggestions = this.getCommonFoodSuggestions(query);
        const suggestionsDiv = document.getElementById('foodSuggestions');
        
        if (suggestions.length > 0) {
            suggestionsDiv.innerHTML = suggestions.map(food => 
                `<div class="food-suggestion-item" onclick="app.selectFoodSuggestion('${food}')">${food}</div>`
            ).join('');
            suggestionsDiv.style.display = 'block';
        } else {
            this.hideFoodSuggestions();
        }
    }
    
    getCommonFoodSuggestions(query) {
        const commonFoods = [
            'Apple', 'Banana', 'Orange', 'Grapes', 'Strawberries', 'Blueberries',
            'Rice', 'Bread', 'Pasta', 'Quinoa', 'Oats', 'Cereal',
            'Chicken Breast', 'Salmon', 'Tuna', 'Eggs', 'Tofu', 'Beef',
            'Milk', 'Yogurt', 'Cheese', 'Butter', 'Olive Oil',
            'Broccoli', 'Spinach', 'Carrots', 'Tomatoes', 'Potatoes', 'Sweet Potato',
            'Almonds', 'Walnuts', 'Peanut Butter', 'Avocado',
            'Pizza', 'Burger', 'Sandwich', 'Salad', 'Soup'
        ];
        
        return commonFoods.filter(food => 
            food.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 8);
    }
    
    selectFoodSuggestion(food) {
        document.getElementById('foodName').value = food;
        this.hideFoodSuggestions();
    }
    
    hideFoodSuggestions() {
        document.getElementById('foodSuggestions').style.display = 'none';
    }
    
    async addFoodEntry() {
        const foodName = document.getElementById('foodName').value.trim();
        const mealTime = document.getElementById('mealTime').value;
        const foodQuantity = document.getElementById('foodQuantity').value;
        const foodAmount = parseFloat(document.getElementById('foodAmount').value);
        
        if (!foodName || !mealTime || !foodQuantity || !foodAmount) {
            alert('Please fill in all required fields');
            return;
        }
        
        this.showLoading(true);
        
        try {
            const nutritionData = await this.getNutritionData(foodName, foodQuantity, foodAmount);
            
            const foodEntry = {
                id: Date.now(),
                name: foodName,
                mealTime: mealTime,
                quantity: foodQuantity,
                amount: foodAmount,
                nutrition: nutritionData,
                timestamp: new Date().toISOString()
            };
            
            this.foodEntries.push(foodEntry);
            this.updateNutrients();
            this.updateDisplay();
            this.saveData();
            this.clearForm();
            this.generateSuggestions();
            
        } catch (error) {
            console.error('Error adding food entry:', error);
            alert('Error fetching nutrition data. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }
    
    async getNutritionData(foodName, quantity, amount) {
        // Simulate API call with comprehensive nutrition database
        return new Promise((resolve) => {
            setTimeout(() => {
                const nutritionDB = this.getNutritionDatabase();
                const baseFood = nutritionDB[foodName.toLowerCase()] || nutritionDB['generic food'];
                
                // Calculate multiplier based on quantity and amount
                let multiplier = amount;
                switch(quantity) {
                    case 'Cup': multiplier *= 1; break;
                    case 'Bowl': multiplier *= 1.5; break;
                    case 'Number': multiplier *= 1; break;
                    case 'Small': multiplier *= 0.7; break;
                    case 'Medium': multiplier *= 1; break;
                    case 'Large': multiplier *= 1.5; break;
                }
                
                const nutrition = {};
                Object.keys(baseFood).forEach(key => {
                    nutrition[key] = Math.round(baseFood[key] * multiplier * 10) / 10;
                });
                
                resolve(nutrition);
            }, 1000);
        });
    }
    
    getNutritionDatabase() {
        return {
            'apple': { calories: 52, protein: 0.3, carbs: 14, fat: 0.2, fiber: 2.4, sugar: 10, sodium: 1, calcium: 6, iron: 0.1, vitaminC: 5 },
            'banana': { calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, sugar: 12, sodium: 1, calcium: 5, iron: 0.3, vitaminC: 9 },
            'orange': { calories: 47, protein: 0.9, carbs: 12, fat: 0.1, fiber: 2.4, sugar: 9, sodium: 0, calcium: 40, iron: 0.1, vitaminC: 53 },
            'rice': { calories: 130, protein: 2.7, carbs: 28, fat: 0.3, fiber: 0.4, sugar: 0, sodium: 1, calcium: 10, iron: 0.8, vitaminC: 0 },
            'bread': { calories: 265, protein: 9, carbs: 49, fat: 3.2, fiber: 2.7, sugar: 5, sodium: 491, calcium: 147, iron: 3.6, vitaminC: 0 },
            'chicken breast': { calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, sugar: 0, sodium: 74, calcium: 15, iron: 0.9, vitaminC: 0 },
            'salmon': { calories: 208, protein: 22, carbs: 0, fat: 12, fiber: 0, sugar: 0, sodium: 59, calcium: 12, iron: 0.8, vitaminC: 0 },
            'eggs': { calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, sugar: 1.1, sodium: 124, calcium: 56, iron: 1.8, vitaminC: 0 },
            'milk': { calories: 42, protein: 3.4, carbs: 5, fat: 1, fiber: 0, sugar: 5, sodium: 44, calcium: 113, iron: 0, vitaminC: 0 },
            'broccoli': { calories: 34, protein: 2.8, carbs: 7, fat: 0.4, fiber: 2.6, sugar: 1.5, sodium: 33, calcium: 47, iron: 0.7, vitaminC: 89 },
            'pasta': { calories: 131, protein: 5, carbs: 25, fat: 1.1, fiber: 1.8, sugar: 0.8, sodium: 1, calcium: 7, iron: 0.9, vitaminC: 0 },
            'yogurt': { calories: 59, protein: 10, carbs: 3.6, fat: 0.4, fiber: 0, sugar: 3.2, sodium: 36, calcium: 110, iron: 0.1, vitaminC: 0 },
            'almonds': { calories: 579, protein: 21, carbs: 22, fat: 50, fiber: 12, sugar: 4, sodium: 1, calcium: 269, iron: 3.7, vitaminC: 0 },
            'avocado': { calories: 160, protein: 2, carbs: 9, fat: 15, fiber: 7, sugar: 0.7, sodium: 7, calcium: 12, iron: 0.6, vitaminC: 10 },
            'pizza': { calories: 266, protein: 11, carbs: 33, fat: 10, fiber: 2.3, sugar: 3.8, sodium: 598, calcium: 144, iron: 2.5, vitaminC: 2 },
            'burger': { calories: 295, protein: 17, carbs: 23, fat: 16, fiber: 2, sugar: 4, sodium: 396, calcium: 102, iron: 2.5, vitaminC: 1 },
            'generic food': { calories: 100, protein: 5, carbs: 15, fat: 3, fiber: 2, sugar: 5, sodium: 50, calcium: 50, iron: 1, vitaminC: 5 }
        };
    }
    
    updateNutrients() {
        // Reset nutrients
        Object.keys(this.nutrients).forEach(key => {
            this.nutrients[key] = 0;
        });
        
        // Sum up all food entries
        this.foodEntries.forEach(entry => {
            Object.keys(this.nutrients).forEach(key => {
                this.nutrients[key] += entry.nutrition[key] || 0;
            });
        });
        
        // Round values
        Object.keys(this.nutrients).forEach(key => {
            this.nutrients[key] = Math.round(this.nutrients[key] * 10) / 10;
        });
    }
    
    updateDisplay() {
        this.updateProgressBars();
        this.updateFoodLog();
        this.updateNutrientDisplay();
    }
    
    updateProgressBars() {
        const mealCalories = this.getMealCalories();
        const totalCalories = this.nutrients.calories;
        const totalGoal = this.goals.Total;
        
        // Update total progress circle
        const totalProgress = Math.min((totalCalories / totalGoal) * 360, 360);
        document.getElementById('totalProgress').style.setProperty('--progress', `${totalProgress}deg`);
        document.getElementById('totalCalories').textContent = Math.round(totalCalories);
        document.getElementById('totalGoalDisplay').textContent = totalGoal;
        
        // Update meal progress bars
        Object.keys(mealCalories).forEach(meal => {
            const calories = mealCalories[meal];
            const goal = this.goals[meal];
            const percentage = goal > 0 ? Math.min((calories / goal) * 100, 100) : 0;
            
            const progressElement = document.getElementById(`${meal.toLowerCase()}Progress`);
            const textElement = document.getElementById(`${meal.toLowerCase()}Text`);
            
            if (progressElement && textElement) {
                progressElement.style.width = `${percentage}%`;
                textElement.textContent = `${Math.round(calories)}/${goal} cal`;
            }
        });
    }
    
    getMealCalories() {
        const mealCalories = {
            Breakfast: 0,
            Snack_Morning: 0,
            Lunch: 0,
            Snack_Evening: 0,
            Dinner: 0
        };
        
        this.foodEntries.forEach(entry => {
            if (mealCalories.hasOwnProperty(entry.mealTime)) {
                mealCalories[entry.mealTime] += entry.nutrition.calories || 0;
            }
        });
        
        return mealCalories;
    }
    
    updateFoodLog() {
        const foodLog = document.getElementById('foodLog');
        
        if (this.foodEntries.length === 0) {
            foodLog.innerHTML = '<p class="empty-state">No food entries yet. Add your first meal above!</p>';
            return;
        }
        
        const sortedEntries = [...this.foodEntries].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
        
        foodLog.innerHTML = sortedEntries.map(entry => `
            <div class="food-item">
                <div class="food-item-info">
                    <div class="food-item-name">${entry.name}</div>
                    <div class="food-item-details">
                        ${entry.mealTime.replace('_', ' ')} • ${entry.amount} ${entry.quantity}
                    </div>
                </div>
                <div class="food-item-calories">${Math.round(entry.nutrition.calories)} cal</div>
                <div class="food-item-actions">
                    <button class="btn-danger" onclick="app.removeFoodEntry(${entry.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    updateNutrientDisplay() {
        const nutrientsSection = document.getElementById('nutrientsSection');
        const nutrientsGrid = document.getElementById('nutrientsGrid');
        
        if (this.foodEntries.length === 0) {
            nutrientsSection.style.display = 'none';
            return;
        }
        
        nutrientsSection.style.display = 'block';
        
        const nutrientLabels = {
            calories: { name: 'Calories', unit: 'kcal' },
            protein: { name: 'Protein', unit: 'g' },
            carbs: { name: 'Carbohydrates', unit: 'g' },
            fat: { name: 'Fat', unit: 'g' },
            fiber: { name: 'Fiber', unit: 'g' },
            sugar: { name: 'Sugar', unit: 'g' },
            sodium: { name: 'Sodium', unit: 'mg' },
            calcium: { name: 'Calcium', unit: 'mg' },
            iron: { name: 'Iron', unit: 'mg' },
            vitaminC: { name: 'Vitamin C', unit: 'mg' }
        };
        
        nutrientsGrid.innerHTML = Object.keys(this.nutrients).map(key => {
            const label = nutrientLabels[key];
            const value = this.nutrients[key];
            
            return `
                <div class="nutrient-card">
                    <div class="nutrient-name">${label.name}</div>
                    <div class="nutrient-value">${value}</div>
                    <div class="nutrient-unit">${label.unit}</div>
                </div>
            `;
        }).join('');
    }
    
    generateSuggestions() {
        const suggestions = [];
        const mealCalories = this.getMealCalories();
        const totalCalories = this.nutrients.calories;
        
        // Calorie-based suggestions
        if (totalCalories > this.goals.Total * 1.1) {
            suggestions.push({
                type: 'Warning',
                text: 'You\'ve exceeded your daily calorie goal. Consider lighter meals for the rest of the day.'
            });
        } else if (totalCalories < this.goals.Total * 0.7) {
            suggestions.push({
                type: 'Tip',
                text: 'You\'re under your calorie goal. Make sure to eat enough to maintain your energy levels.'
            });
        }
        
        // Meal-specific suggestions
        Object.keys(mealCalories).forEach(meal => {
            const calories = mealCalories[meal];
            const goal = this.goals[meal];
            
            if (calories > goal * 1.2) {
                suggestions.push({
                    type: 'Warning',
                    text: `Your ${meal.replace('_', ' ').toLowerCase()} was quite high in calories. Try smaller portions next time.`
                });
            }
        });
        
        // Nutrient-based suggestions
        if (this.nutrients.protein < totalCalories * 0.15 / 4) {
            suggestions.push({
                type: 'Nutrition',
                text: 'Consider adding more protein-rich foods like chicken, fish, eggs, or legumes to your meals.'
            });
        }
        
        if (this.nutrients.fiber < 25) {
            suggestions.push({
                type: 'Nutrition',
                text: 'Try to include more fiber-rich foods like fruits, vegetables, and whole grains in your diet.'
            });
        }
        
        if (this.nutrients.sodium > 2300) {
            suggestions.push({
                type: 'Health',
                text: 'Your sodium intake is high. Try to reduce processed foods and add less salt to your meals.'
            });
        }
        
        // General health suggestions
        const currentHour = new Date().getHours();
        if (currentHour > 20 && mealCalories.Dinner === 0) {
            suggestions.push({
                type: 'Reminder',
                text: 'Don\'t forget to log your dinner! Tracking all meals helps maintain accurate nutrition data.'
            });
        }
        
        this.displaySuggestions(suggestions);
    }
    
    displaySuggestions(suggestions) {
        const suggestionsSection = document.getElementById('suggestionsSection');
        const suggestionsList = document.getElementById('suggestionsList');
        
        if (suggestions.length === 0) {
            suggestionsSection.style.display = 'none';
            return;
        }
        
        suggestionsSection.style.display = 'block';
        
        suggestionsList.innerHTML = suggestions.map(suggestion => `
            <div class="suggestion-item">
                <div class="suggestion-type">${suggestion.type}</div>
                <div class="suggestion-text">${suggestion.text}</div>
            </div>
        `).join('');
    }
    
    removeFoodEntry(id) {
        this.foodEntries = this.foodEntries.filter(entry => entry.id !== id);
        this.updateNutrients();
        this.updateDisplay();
        this.saveData();
        this.generateSuggestions();
    }
    
    clearForm() {
        document.getElementById('foodForm').reset();
        this.hideFoodSuggestions();
    }
    
    showLoading(show) {
        const overlay = document.getElementById('loadingOverlay');
        overlay.style.display = show ? 'flex' : 'none';
    }
    
    saveData() {
        localStorage.setItem('foodEntries', JSON.stringify(this.foodEntries));
        localStorage.setItem('calorieGoals', JSON.stringify(this.goals));
    }
    
    loadStoredData() {
        const storedEntries = localStorage.getItem('foodEntries');
        const storedGoals = localStorage.getItem('calorieGoals');
        
        if (storedEntries) {
            this.foodEntries = JSON.parse(storedEntries);
            this.updateNutrients();
        }
        
        if (storedGoals) {
            this.goals = { ...this.goals, ...JSON.parse(storedGoals) };
        }
    }
}

// Global functions
function saveGoals() {
    const goals = {
        Breakfast: parseInt(document.getElementById('breakfastGoal').value) || 400,
        Snack_Morning: parseInt(document.getElementById('snackMorningGoal').value) || 150,
        Lunch: parseInt(document.getElementById('lunchGoal').value) || 600,
        Snack_Evening: parseInt(document.getElementById('snackEveningGoal').value) || 200,
        Dinner: parseInt(document.getElementById('dinnerGoal').value) || 500,
        Total: parseInt(document.getElementById('totalGoal').value) || 1850
    };
    
    app.goals = goals;
    app.updateDisplay();
    app.saveData();
    app.generateSuggestions();
    
    // Show success message
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-check"></i> Saved!';
    button.style.background = '#48bb78';
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.style.background = '';
    }, 2000);
}

// Initialize the app when the page loads
let app;
document.addEventListener('DOMContentLoaded', () => {
    app = new FoodCalorieCalculator();
});

// Add some demo data for testing (remove in production)
function addDemoData() {
    const demoEntries = [
        { name: 'Oatmeal', mealTime: 'Breakfast', quantity: 'Bowl', amount: 1 },
        { name: 'Apple', mealTime: 'Snack_Morning', quantity: 'Medium', amount: 1 },
        { name: 'Chicken Salad', mealTime: 'Lunch', quantity: 'Large', amount: 1 },
        { name: 'Yogurt', mealTime: 'Snack_Evening', quantity: 'Cup', amount: 1 }
    ];
    
    demoEntries.forEach(async (entry, index) => {
        setTimeout(async () => {
            document.getElementById('foodName').value = entry.name;
            document.getElementById('mealTime').value = entry.mealTime;
            document.getElementById('foodQuantity').value = entry.quantity;
            document.getElementById('foodAmount').value = entry.amount;
            await app.addFoodEntry();
        }, index * 1500);
    });
}
