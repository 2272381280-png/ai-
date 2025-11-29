// 数据存储
let appData = {
    meals: [],
    shoppingList: [],
    recommendations: [],
    healthReports: [],
    currentWeek: 0,
    chatHistory: [],
    currentShoppingFilter: 'all',
    shoppingSortBy: 'priority'
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    loadSampleData();
    renderTodayRecipes();
    renderMealCalendar();
    renderShoppingList();
    renderRecommendations();
    renderHealthReport();
    updateNotificationBadge();
    updateHomePageStats();
    setupEventListeners();
}

// 更新首页统计
function updateHomePageStats() {
    const today = new Date().toISOString().split('T')[0];
    const todayMeals = appData.meals.filter(m => m.date === today).length;
    const weekMeals = appData.meals.length;
    
    const todayMealsEl = document.getElementById('todayMeals');
    const weekMealsEl = document.getElementById('weekMeals');
    
    if (todayMealsEl) todayMealsEl.textContent = todayMeals;
    if (weekMealsEl) weekMealsEl.textContent = weekMeals;
    
    // 更新问候语
    const hour = new Date().getHours();
    let greeting = '早上好';
    if (hour >= 12 && hour < 18) {
        greeting = '下午好';
    } else if (hour >= 18) {
        greeting = '晚上好';
    }
    
    const greetingTimeEl = document.getElementById('greetingTime');
    if (greetingTimeEl) greetingTimeEl.textContent = greeting;
    
    const userGreetingEl = document.getElementById('userGreeting');
    if (userGreetingEl) {
        userGreetingEl.textContent = `${appData.userProfile.nickname}，${greeting}`;
    }
}

// 加载示例数据
function loadSampleData() {
    // 示例膳食数据
    const today = new Date();
    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        const dateStr = formatDate(date);
        
        appData.meals.push({
            id: `meal-${i}-1`,
            date: dateStr,
            type: 'breakfast',
            name: '燕麦粥 + 鸡蛋',
            portion: 300,
            calories: 350,
            protein: 18,
            carbs: 45,
            fat: 10
        });
        
        appData.meals.push({
            id: `meal-${i}-2`,
            date: dateStr,
            type: 'lunch',
            name: '番茄鸡蛋面',
            portion: 400,
            calories: 520,
            protein: 22,
            carbs: 65,
            fat: 15
        });
        
        appData.meals.push({
            id: `meal-${i}-3`,
            date: dateStr,
            type: 'dinner',
            name: '清蒸鱼 + 青菜',
            portion: 350,
            calories: 380,
            protein: 35,
            carbs: 20,
            fat: 12
        });
    }

    // 示例购物清单
    appData.shoppingList = [
        { id: '1', name: '西红柿', quantity: '2斤', priority: 'high', member: '我', completed: false },
        { id: '2', name: '鸡蛋', quantity: '1盒', priority: 'high', member: '妈妈', completed: false },
        { id: '3', name: '大米', quantity: '5kg', priority: 'medium', member: '爸爸', completed: true },
        { id: '4', name: '青菜', quantity: '1斤', priority: 'high', member: '我', completed: false },
        { id: '5', name: '苹果', quantity: '3斤', priority: 'low', member: '妈妈', completed: false },
        { id: '6', name: '牛奶', quantity: '1箱', priority: 'medium', member: '我', completed: false }
    ];

    // 示例推荐（包含更多选项用于换一批）- 使用更准确的图片URL
    appData.allRecommendations = [
        {
            id: '1',
            name: '蒜蓉西兰花',
            desc: '富含维生素C和膳食纤维，低卡路里',
            calories: 120,
            protein: 8,
            carbs: 15,
            reason: '根据您最近的饮食记录，建议增加绿色蔬菜的摄入',
            image: 'https://images.unsplash.com/photo-1596797038530-2c199229dbd0?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '2',
            name: '清蒸鲈鱼',
            desc: '优质蛋白质，富含Omega-3脂肪酸',
            calories: 180,
            protein: 25,
            carbs: 2,
            reason: '补充优质蛋白质，有助于肌肉修复和维持',
            image: 'https://images.unsplash.com/photo-1544943910-4c1dc44aab44?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '3',
            name: '紫薯燕麦粥',
            desc: '复合碳水化合物，提供持久能量',
            calories: 250,
            protein: 6,
            carbs: 50,
            reason: '适合早餐，提供充足能量，有助于控制血糖',
            image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '4',
            name: '番茄鸡蛋',
            desc: '经典家常菜，营养丰富',
            calories: 200,
            protein: 15,
            carbs: 12,
            reason: '简单易做，富含蛋白质和维生素',
            image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '5',
            name: '白切鸡',
            desc: '低脂高蛋白，清淡健康',
            calories: 220,
            protein: 28,
            carbs: 3,
            reason: '优质蛋白质来源，适合减脂期间食用',
            image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '6',
            name: '清炒时蔬',
            desc: '多种蔬菜搭配，维生素丰富',
            calories: 80,
            protein: 3,
            carbs: 12,
            reason: '增加蔬菜摄入，补充维生素和膳食纤维',
            image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '7',
            name: '红烧肉',
            desc: '传统美食，适量食用',
            calories: 350,
            protein: 20,
            carbs: 15,
            reason: '偶尔可以享受美食，注意控制份量',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '8',
            name: '蒸蛋羹',
            desc: '嫩滑营养，易消化',
            calories: 150,
            protein: 12,
            carbs: 5,
            reason: '优质蛋白质，适合早餐或加餐',
            image: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '9',
            name: '宫保鸡丁',
            desc: '经典川菜，蛋白质丰富',
            calories: 280,
            protein: 22,
            carbs: 18,
            reason: '营养均衡，口感丰富',
            image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '10',
            name: '麻婆豆腐',
            desc: '川菜经典，植物蛋白丰富',
            calories: 180,
            protein: 12,
            carbs: 10,
            reason: '植物蛋白来源，适合素食者',
            image: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '11',
            name: '糖醋排骨',
            desc: '酸甜可口，营养丰富',
            calories: 320,
            protein: 25,
            carbs: 20,
            reason: '优质蛋白质，适量食用',
            image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop&q=80'
        },
        {
            id: '12',
            name: '冬瓜排骨汤',
            desc: '清淡营养，补充水分',
            calories: 150,
            protein: 15,
            carbs: 8,
            reason: '低卡路里，适合晚餐',
            image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=300&fit=crop&q=80'
        }
    ];
    
    // 当前显示的推荐（默认显示前3个）
    appData.recommendations = appData.allRecommendations.slice(0, 3);
    
    // 用户信息
    appData.userProfile = {
        nickname: '用户',
        gender: 'male',
        age: 30,
        height: 170,
        weight: 65,
        goal: 'maintain'
    };
    
    // 消息通知
    appData.notifications = [
        { id: '1', type: 'info', title: '新推荐', content: '为您推荐了3道新菜品', time: '2小时前', read: false },
        { id: '2', type: 'success', title: '营养达标', content: '本周蛋白质摄入已达标', time: '5小时前', read: false },
        { id: '3', type: 'warning', title: '购物提醒', content: '购物清单中有3项高优先级物品', time: '1天前', read: false }
    ];
    
    // 团购列表
    appData.groupPurchases = [
        { id: '1', name: '周末家庭聚餐', creator: '张妈妈', members: 5, maxMembers: 10, deadline: '2024-12-25 18:00', items: ['西红柿', '鸡蛋', '青菜'] },
        { id: '2', name: '健康减脂团', creator: '李小姐', members: 8, maxMembers: 15, deadline: '2024-12-24 20:00', items: ['鸡胸肉', '西兰花', '糙米'] },
        { id: '3', name: '春节备货', creator: '王先生', members: 12, maxMembers: 20, deadline: '2024-12-30 12:00', items: ['大米', '食用油', '调料'] }
    ];
}

// 页面切换
function switchPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // 显示目标页面
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // 更新底部导航
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 根据页面ID激活对应导航
    const navMap = {
        'homePage': 0,
        'dietPage': 1,
        'shoppingPage': 2,
        'recommendPage': 3,
        'healthPage': 4,
        'assistantPage': 5
    };
    
    if (navMap[pageId] !== undefined) {
        const navItems = document.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));
        if (navItems[navMap[pageId]]) {
            navItems[navMap[pageId]].classList.add('active');
        }
    }
    
    // 页面特定渲染
    if (pageId === 'dietPage') {
        renderMealCalendar();
    } else if (pageId === 'shoppingPage') {
        renderShoppingList();
    } else if (pageId === 'recommendPage') {
        renderRecommendations();
    } else if (pageId === 'healthPage') {
        renderHealthReport();
    } else if (pageId === 'assistantPage') {
        renderChatHistory();
        updateChatSuggestions();
    }
}

// 渲染今日推荐
function renderTodayRecipes() {
    const container = document.getElementById('todayRecipes');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.recommendations.slice(0, 3).forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recipe-card';
        card.innerHTML = `
            <div class="recipe-image">
                <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='https://via.placeholder.com/120x120?text=${encodeURIComponent(recipe.name)}'">
            </div>
            <div class="recipe-info">
                <div class="recipe-title">${recipe.name}</div>
                <div class="recipe-desc">${recipe.desc}</div>
                <div class="recipe-meta">
                    <span><i class="fas fa-fire"></i> ${recipe.calories} kcal</span>
                    <span><i class="fas fa-drumstick-bite"></i> ${recipe.protein}g 蛋白</span>
                </div>
                <div class="recipe-actions">
                    <button class="btn-small btn-add-meal" onclick="addRecommendedMeal('${recipe.id}')">
                        <i class="fas fa-plus"></i> 加入菜单
                    </button>
                    <button class="btn-small btn-view-detail" onclick="viewRecipeDetail('${recipe.id}')">
                        详情
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 渲染膳食日历
function renderMealCalendar() {
    const container = document.getElementById('mealCalendar');
    if (!container) return;
    
    container.innerHTML = '';
    
    const view = appData.currentDateView || 'week';
    
    if (view === 'day') {
        // 日视图
        const selectedDate = appData.selectedDay || new Date().toISOString().split('T')[0];
        const date = new Date(selectedDate);
        const dateStr = formatDate(date);
        const dayName = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()];
        
        const dayMeals = appData.meals.filter(m => m.date === dateStr);
        const mealsByType = {
            breakfast: dayMeals.filter(m => m.type === 'breakfast'),
            lunch: dayMeals.filter(m => m.type === 'lunch'),
            dinner: dayMeals.filter(m => m.type === 'dinner'),
            snack: dayMeals.filter(m => m.type === 'snack')
        };
        
        const dayCard = document.createElement('div');
        dayCard.className = 'day-card day-view-card';
        dayCard.innerHTML = `
            <div class="day-header-large">
                <div class="day-info-large">
                    <div class="day-title-large">${dayName}</div>
                    <div class="day-date-large">${formatDateDisplay(date)}</div>
                </div>
                <button class="btn-add-meal-day" onclick="showAddMealModal('${dateStr}')">
                    <i class="fas fa-plus"></i> 添加菜品
                </button>
            </div>
            <div class="meals-list-large">
                <div class="meal-section">
                    <div class="meal-section-header">
                        <i class="fas fa-sun"></i> 早餐
                        <button class="btn-add-meal-section" onclick="showAddMealModal('${dateStr}', 'breakfast')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="meal-section-content">
                        ${mealsByType.breakfast.length > 0 ? mealsByType.breakfast.map(m => createMealItem(m, true)).join('') : '<div class="empty-meal">点击添加早餐</div>'}
                    </div>
                </div>
                <div class="meal-section">
                    <div class="meal-section-header">
                        <i class="fas fa-sun"></i> 午餐
                        <button class="btn-add-meal-section" onclick="showAddMealModal('${dateStr}', 'lunch')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="meal-section-content">
                        ${mealsByType.lunch.length > 0 ? mealsByType.lunch.map(m => createMealItem(m, true)).join('') : '<div class="empty-meal">点击添加午餐</div>'}
                    </div>
                </div>
                <div class="meal-section">
                    <div class="meal-section-header">
                        <i class="fas fa-moon"></i> 晚餐
                        <button class="btn-add-meal-section" onclick="showAddMealModal('${dateStr}', 'dinner')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="meal-section-content">
                        ${mealsByType.dinner.length > 0 ? mealsByType.dinner.map(m => createMealItem(m, true)).join('') : '<div class="empty-meal">点击添加晚餐</div>'}
                    </div>
                </div>
                ${mealsByType.snack.length > 0 ? `
                <div class="meal-section">
                    <div class="meal-section-header">
                        <i class="fas fa-cookie"></i> 加餐
                        <button class="btn-add-meal-section" onclick="showAddMealModal('${dateStr}', 'snack')">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="meal-section-content">
                        ${mealsByType.snack.map(m => createMealItem(m, true)).join('')}
                    </div>
                </div>
                ` : ''}
            </div>
        `;
        container.appendChild(dayCard);
    } else {
        // 周视图
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() - today.getDay() + appData.currentWeek * 7);
        
        const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i);
            const dateStr = formatDate(date);
            const dayName = weekDays[date.getDay()];
            const isToday = dateStr === formatDate(today);
            
            const dayMeals = appData.meals.filter(m => m.date === dateStr);
            const mealsByType = {
                breakfast: dayMeals.filter(m => m.type === 'breakfast'),
                lunch: dayMeals.filter(m => m.type === 'lunch'),
                dinner: dayMeals.filter(m => m.type === 'dinner'),
                snack: dayMeals.filter(m => m.type === 'snack')
            };
            
            const dayCard = document.createElement('div');
            dayCard.className = `day-card ${isToday ? 'today' : ''}`;
            dayCard.innerHTML = `
                <div class="day-header">
                    <div>
                        <div class="day-title">${dayName}${isToday ? ' <span class="today-badge">今天</span>' : ''}</div>
                        <div class="day-date">${formatDateDisplay(date)}</div>
                    </div>
                    <button class="btn-add-meal-small" onclick="showAddMealModal('${dateStr}')" title="添加菜品">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
                <div class="meals-list">
                    ${mealsByType.breakfast.length > 0 ? mealsByType.breakfast.map(m => createMealItem(m)).join('') : '<div class="meal-item empty"><span>暂无早餐</span></div>'}
                    ${mealsByType.lunch.length > 0 ? mealsByType.lunch.map(m => createMealItem(m)).join('') : '<div class="meal-item empty"><span>暂无午餐</span></div>'}
                    ${mealsByType.dinner.length > 0 ? mealsByType.dinner.map(m => createMealItem(m)).join('') : '<div class="meal-item empty"><span>暂无晚餐</span></div>'}
                </div>
            `;
            container.appendChild(dayCard);
        }
    }
    
    // 更新周显示
    const weekDisplay = document.getElementById('weekDisplay');
    if (weekDisplay) {
        if (appData.currentWeek === 0) {
            weekDisplay.textContent = '本周';
        } else if (appData.currentWeek === 1) {
            weekDisplay.textContent = '下周';
        } else if (appData.currentWeek === -1) {
            weekDisplay.textContent = '上周';
        } else {
            weekDisplay.textContent = `${appData.currentWeek > 0 ? '+' : ''}${appData.currentWeek}周`;
        }
    }
}

function createMealItem(meal, isLarge = false) {
    const typeNames = {
        breakfast: '早餐',
        lunch: '午餐',
        dinner: '晚餐',
        snack: '加餐'
    };
    
    if (isLarge) {
        return `
            <div class="meal-item-large">
                <div class="meal-info-large">
                    <div class="meal-name-large">${meal.name}</div>
                    <div class="meal-nutrition-large">
                        <span><i class="fas fa-fire"></i> ${meal.calories} kcal</span>
                        <span><i class="fas fa-drumstick-bite"></i> ${meal.protein}g 蛋白</span>
                        <span><i class="fas fa-bread-slice"></i> ${meal.carbs}g 碳水</span>
                        <span>${meal.portion}g</span>
                    </div>
                </div>
                <div class="meal-actions-large">
                    <button class="btn-icon" onclick="editMeal('${meal.id}')" title="编辑">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn-icon" onclick="deleteMeal('${meal.id}')" title="删除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    }
    
    return `
        <div class="meal-item">
            <div class="meal-info">
                <div class="meal-name">${typeNames[meal.type]} - ${meal.name}</div>
                <div class="meal-nutrition">
                    ${meal.calories} kcal | 蛋白 ${meal.protein}g | 碳水 ${meal.carbs}g | 脂肪 ${meal.fat}g
                </div>
            </div>
            <div class="meal-actions">
                <button class="btn-icon" onclick="editMeal('${meal.id}')" title="编辑">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon" onclick="deleteMeal('${meal.id}')" title="删除">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `;
}

// 渲染购物清单
function renderShoppingList() {
    const container = document.getElementById('shoppingList');
    const emptyState = document.getElementById('emptyShoppingList');
    if (!container) return;
    
    container.innerHTML = '';
    
    // 获取当前筛选条件
    const currentMember = appData.currentShoppingFilter || 'all';
    let filteredList = appData.shoppingList;
    
    if (currentMember !== 'all') {
        filteredList = filteredList.filter(item => item.member === currentMember);
    }
    
    // 更新统计信息
    updateShoppingStats();
    
    // 显示/隐藏空状态
    if (filteredList.length === 0) {
        container.style.display = 'none';
        if (emptyState) emptyState.style.display = 'block';
    } else {
        container.style.display = 'flex';
        if (emptyState) emptyState.style.display = 'none';
    }
    
    // 按优先级分组
    const groupedItems = {
        high: filteredList.filter(item => item.priority === 'high' && !item.completed),
        medium: filteredList.filter(item => item.priority === 'medium' && !item.completed),
        low: filteredList.filter(item => item.priority === 'low' && !item.completed),
        completed: filteredList.filter(item => item.completed)
    };
    
    // 渲染高优先级
    if (groupedItems.high.length > 0) {
        const groupHeader = document.createElement('div');
        groupHeader.className = 'shopping-group-header';
        groupHeader.innerHTML = '<i class="fas fa-exclamation-circle"></i> 高优先级';
        container.appendChild(groupHeader);
        groupedItems.high.forEach(item => {
            container.appendChild(createShoppingItem(item));
        });
    }
    
    // 渲染中优先级
    if (groupedItems.medium.length > 0) {
        const groupHeader = document.createElement('div');
        groupHeader.className = 'shopping-group-header';
        groupHeader.innerHTML = '<i class="fas fa-info-circle"></i> 中优先级';
        container.appendChild(groupHeader);
        groupedItems.medium.forEach(item => {
            container.appendChild(createShoppingItem(item));
        });
    }
    
    // 渲染低优先级
    if (groupedItems.low.length > 0) {
        const groupHeader = document.createElement('div');
        groupHeader.className = 'shopping-group-header';
        groupHeader.innerHTML = '<i class="fas fa-check-circle"></i> 低优先级';
        container.appendChild(groupHeader);
        groupedItems.low.forEach(item => {
            container.appendChild(createShoppingItem(item));
        });
    }
    
    // 渲染已完成
    if (groupedItems.completed.length > 0) {
        const groupHeader = document.createElement('div');
        groupHeader.className = 'shopping-group-header completed-header';
        groupHeader.innerHTML = '<i class="fas fa-check-double"></i> 已完成';
        container.appendChild(groupHeader);
        groupedItems.completed.forEach(item => {
            container.appendChild(createShoppingItem(item));
        });
        
        // 显示清除按钮
        const clearBtn = document.getElementById('clearCompletedBtn');
        if (clearBtn) clearBtn.style.display = 'block';
    } else {
        const clearBtn = document.getElementById('clearCompletedBtn');
        if (clearBtn) clearBtn.style.display = 'none';
    }
    
    // 更新列表标题
    updateListTitle();
}

// 创建购物清单项
function createShoppingItem(item) {
    const listItem = document.createElement('div');
    listItem.className = `shopping-item ${item.completed ? 'completed' : ''}`;
    
    const itemIcon = getItemIcon(item.name);
    
    listItem.innerHTML = `
        <div class="item-checkbox ${item.completed ? 'checked' : ''}" onclick="toggleShoppingItem('${item.id}')">
            ${item.completed ? '<i class="fas fa-check"></i>' : ''}
        </div>
        <div class="item-icon">
            ${itemIcon}
        </div>
        <div class="item-info">
            <div class="item-name-row">
                <div class="item-name ${item.completed ? 'completed' : ''}">${item.name}</div>
                <div class="item-quantity-badge">${item.quantity}</div>
            </div>
            <div class="item-meta">
                <span class="item-priority priority-${item.priority}">
                    <i class="fas fa-flag"></i> ${getPriorityText(item.priority)}
                </span>
                <span class="item-member">
                    <i class="fas fa-user"></i> ${item.member}
                </span>
            </div>
        </div>
        <div class="item-actions">
            <button class="btn-item-action" onclick="editShoppingItem('${item.id}')" title="编辑">
                <i class="fas fa-edit"></i>
            </button>
            <button class="btn-item-action" onclick="deleteShoppingItem('${item.id}')" title="删除">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `;
    return listItem;
}

// 获取商品图标
function getItemIcon(itemName) {
    const iconMap = {
        '西红柿': '🍅', '番茄': '🍅',
        '鸡蛋': '🥚', '蛋': '🥚',
        '大米': '🍚', '米': '🍚',
        '青菜': '🥬', '蔬菜': '🥬',
        '苹果': '🍎', '水果': '🍎',
        '牛奶': '🥛', '奶': '🥛',
        '肉': '🥩', '鸡肉': '🍗', '猪肉': '🥩', '牛肉': '🥩',
        '鱼': '🐟', '海鲜': '🦐',
        '豆腐': '🧈', '豆制品': '🧈'
    };
    
    for (const [key, icon] of Object.entries(iconMap)) {
        if (itemName.includes(key)) {
            return `<span class="item-emoji">${icon}</span>`;
        }
    }
    return '<i class="fas fa-shopping-bag"></i>';
}

// 更新购物清单统计
function updateShoppingStats() {
    const total = appData.shoppingList.length;
    const completed = appData.shoppingList.filter(item => item.completed).length;
    const pending = total - completed;
    
    const totalEl = document.getElementById('totalItems');
    const completedEl = document.getElementById('completedItems');
    const pendingEl = document.getElementById('pendingItems');
    
    if (totalEl) totalEl.textContent = total;
    if (completedEl) completedEl.textContent = completed;
    if (pendingEl) pendingEl.textContent = pending;
}

// 更新列表标题
function updateListTitle() {
    const titleEl = document.getElementById('listTitle');
    if (!titleEl) return;
    
    const currentMember = appData.currentShoppingFilter || 'all';
    const total = appData.shoppingList.length;
    const pending = appData.shoppingList.filter(item => !item.completed).length;
    
    if (currentMember === 'all') {
        titleEl.textContent = `全部商品 (${pending} 待采购)`;
    } else {
        titleEl.textContent = `${currentMember}的商品 (${pending} 待采购)`;
    }
}

// 按成员筛选
function filterByMember(member) {
    appData.currentShoppingFilter = member;
    
    // 更新成员标签状态
    document.querySelectorAll('.member-tag').forEach(tag => {
        tag.classList.remove('active');
    });
    event.target.closest('.member-tag')?.classList.add('active');
    
    renderShoppingList();
}

// 排序购物清单
function sortShoppingList(sortBy) {
    appData.shoppingSortBy = sortBy;
    
    // 更新排序按钮状态
    document.querySelectorAll('.sort-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // 排序逻辑
    if (sortBy === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        appData.shoppingList.sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            return priorityOrder[b.priority] - priorityOrder[a.priority];
        });
    } else if (sortBy === 'name') {
        appData.shoppingList.sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            return a.name.localeCompare(b.name);
        });
    } else if (sortBy === 'member') {
        appData.shoppingList.sort((a, b) => {
            if (a.completed !== b.completed) return a.completed ? 1 : -1;
            return a.member.localeCompare(b.member);
        });
    }
    
    renderShoppingList();
}

// 清除已完成项
function clearCompletedItems() {
    if (confirm('确定要清除所有已完成的商品吗？')) {
        appData.shoppingList = appData.shoppingList.filter(item => !item.completed);
        renderShoppingList();
        showNotification('已清除所有已完成商品', 'success');
    }
}

// 编辑购物项
function editShoppingItem(itemId) {
    const item = appData.shoppingList.find(i => i.id === itemId);
    if (!item) return;
    
    document.getElementById('itemName').value = item.name;
    document.getElementById('itemQuantity').value = item.quantity;
    document.getElementById('itemPriority').value = item.priority;
    
    showAddItemModal();
    
    // 修改保存逻辑
    const saveBtn = document.querySelector('#addItemModal .btn-primary');
    const originalOnclick = saveBtn.onclick;
    saveBtn.onclick = function() {
        item.name = document.getElementById('itemName').value;
        item.quantity = document.getElementById('itemQuantity').value;
        item.priority = document.getElementById('itemPriority').value;
        renderShoppingList();
        closeModal('addItemModal');
        showNotification('商品已更新', 'success');
        saveBtn.onclick = originalOnclick;
    };
}

// 删除购物项
function deleteShoppingItem(itemId) {
    if (confirm('确定要删除这个商品吗？')) {
        appData.shoppingList = appData.shoppingList.filter(i => i.id !== itemId);
        renderShoppingList();
        showNotification('商品已删除', 'success');
    }
}

function getPriorityText(priority) {
    const map = {
        high: '高优先级',
        medium: '中优先级',
        low: '低优先级'
    };
    return map[priority] || priority;
}

// 渲染推荐
function renderRecommendations() {
    const container = document.getElementById('aiRecommendations');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.recommendations.forEach(recipe => {
        const card = document.createElement('div');
        card.className = 'recommend-card';
        card.innerHTML = `
            <div class="recommend-image">
                <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='https://via.placeholder.com/400x300?text=${encodeURIComponent(recipe.name)}'">
                <div class="recommend-header-overlay">
                    <div class="recommend-title">${recipe.name}</div>
                    <div class="ai-badge">
                        <i class="fas fa-robot"></i> AI推荐
                    </div>
                </div>
            </div>
            <div class="recommend-body">
                <div class="recommend-desc">${recipe.desc}</div>
                <div class="recommend-reason">
                    <i class="fas fa-lightbulb"></i>
                    ${recipe.reason}
                </div>
                <div class="recommend-nutrition">
                    <div class="nutrition-badge">
                        <div class="nutrition-badge-label">卡路里</div>
                        <div class="nutrition-badge-value">${recipe.calories}</div>
                    </div>
                    <div class="nutrition-badge">
                        <div class="nutrition-badge-label">蛋白质</div>
                        <div class="nutrition-badge-value">${recipe.protein}g</div>
                    </div>
                    <div class="nutrition-badge">
                        <div class="nutrition-badge-label">碳水</div>
                        <div class="nutrition-badge-value">${recipe.carbs}g</div>
                    </div>
                </div>
                <div class="recommend-actions">
                    <button class="btn-primary" onclick="addRecommendedMeal('${recipe.id}')" style="flex: 1;">
                        <i class="fas fa-plus"></i> 加入菜单
                    </button>
                    <button class="btn-primary" onclick="addToShoppingList('${recipe.id}')" style="flex: 1;">
                        <i class="fas fa-shopping-cart"></i> 加入购物车
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// 换一批推荐
function refreshRecommendationsBatch() {
    // 随机选择3个不同的推荐
    const shuffled = [...appData.allRecommendations].sort(() => 0.5 - Math.random());
    appData.recommendations = shuffled.slice(0, 3);
    renderRecommendations();
    showNotification('已为您更换一批推荐', 'success');
}

// 渲染健康报告
function renderHealthReport() {
    const container = document.getElementById('healthReport');
    if (!container) return;
    
    const period = appData.currentReportPeriod || 'week';
    
    container.innerHTML = `
        <div class="report-summary-cards">
            <div class="summary-card">
                <div class="summary-card-icon" style="background: linear-gradient(135deg, #ff8c42 0%, #ff6b35 100%);">
                    <i class="fas fa-fire"></i>
                </div>
                <div class="summary-card-content">
                    <div class="summary-card-value">1,780</div>
                    <div class="summary-card-label">平均每日卡路里</div>
                    <div class="summary-card-status good">正常范围</div>
                </div>
            </div>
            <div class="summary-card">
                <div class="summary-card-icon" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);">
                    <i class="fas fa-drumstick-bite"></i>
                </div>
                <div class="summary-card-content">
                    <div class="summary-card-value">85%</div>
                    <div class="summary-card-label">蛋白质达标率</div>
                    <div class="summary-card-status good">优秀</div>
                </div>
            </div>
            <div class="summary-card">
                <div class="summary-card-icon" style="background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);">
                    <i class="fas fa-leaf"></i>
                </div>
                <div class="summary-card-content">
                    <div class="summary-card-value">68%</div>
                    <div class="summary-card-label">维生素达标率</div>
                    <div class="summary-card-status warning">需改善</div>
                </div>
            </div>
        </div>
        
        <div class="report-card">
            <div class="report-card-header">
                <div class="report-card-icon-wrapper" style="background: #ff8c42;">
                    <i class="fas fa-chart-pie"></i>
                </div>
                <div>
                    <div class="report-card-title">营养摄入分析</div>
                    <div class="report-card-subtitle">${getPeriodText(period)}饮食数据分析</div>
                </div>
            </div>
            <div class="report-content">
                <div class="nutrition-analysis-grid">
                    <div class="nutrition-analysis-item">
                        <div class="nutrition-analysis-header">
                            <span class="nutrition-name">蛋白质</span>
                            <span class="nutrition-percentage good">85%</span>
                        </div>
                        <div class="nutrition-progress">
                            <div class="nutrition-progress-bar" style="width: 85%; background: #ff8c42;"></div>
                        </div>
                        <div class="nutrition-detail">平均每日 60g，建议 70g</div>
                    </div>
                    <div class="nutrition-analysis-item">
                        <div class="nutrition-analysis-header">
                            <span class="nutrition-name">碳水化合物</span>
                            <span class="nutrition-percentage good">72%</span>
                        </div>
                        <div class="nutrition-progress">
                            <div class="nutrition-progress-bar" style="width: 72%; background: #4facfe;"></div>
                        </div>
                        <div class="nutrition-detail">平均每日 180g，建议 250g</div>
                    </div>
                    <div class="nutrition-analysis-item">
                        <div class="nutrition-analysis-header">
                            <span class="nutrition-name">脂肪</span>
                            <span class="nutrition-percentage good">65%</span>
                        </div>
                        <div class="nutrition-progress">
                            <div class="nutrition-progress-bar" style="width: 65%; background: #43e97b;"></div>
                        </div>
                        <div class="nutrition-detail">平均每日 45g，建议 70g</div>
                    </div>
                    <div class="nutrition-analysis-item">
                        <div class="nutrition-analysis-header">
                            <span class="nutrition-name">维生素</span>
                            <span class="nutrition-percentage warning">68%</span>
                        </div>
                        <div class="nutrition-progress">
                            <div class="nutrition-progress-bar" style="width: 68%; background: #ffc107;"></div>
                        </div>
                        <div class="nutrition-detail">建议增加蔬菜和水果摄入</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="report-card">
            <div class="report-card-header">
                <div class="report-card-icon-wrapper" style="background: #ff6b35;">
                    <i class="fas fa-lightbulb"></i>
                </div>
                <div>
                    <div class="report-card-title">AI健康建议</div>
                    <div class="report-card-subtitle">基于您的饮食数据生成</div>
                </div>
            </div>
            <div class="report-content">
                <div class="suggestions-list">
                    <div class="suggestion-item success">
                        <div class="suggestion-icon"><i class="fas fa-check-circle"></i></div>
                        <div class="suggestion-content">
                            <div class="suggestion-title">蛋白质摄入充足</div>
                            <div class="suggestion-desc">平均每日达到推荐量的85%，继续保持</div>
                        </div>
                    </div>
                    <div class="suggestion-item warning">
                        <div class="suggestion-icon"><i class="fas fa-exclamation-triangle"></i></div>
                        <div class="suggestion-content">
                            <div class="suggestion-title">蔬菜摄入偏少</div>
                            <div class="suggestion-desc">建议每日增加200-300g绿色蔬菜，补充维生素和膳食纤维</div>
                        </div>
                    </div>
                    <div class="suggestion-item info">
                        <div class="suggestion-icon"><i class="fas fa-info-circle"></i></div>
                        <div class="suggestion-content">
                            <div class="suggestion-title">增加深海鱼类</div>
                            <div class="suggestion-desc">建议每周2-3次，补充Omega-3脂肪酸</div>
                        </div>
                    </div>
                    <div class="suggestion-item info">
                        <div class="suggestion-icon"><i class="fas fa-info-circle"></i></div>
                        <div class="suggestion-content">
                            <div class="suggestion-title">早餐优化</div>
                            <div class="suggestion-desc">可以增加全谷物，提供更持久的能量</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="report-card">
            <div class="report-card-header">
                <div class="report-card-icon-wrapper" style="background: #ff8c42;">
                    <i class="fas fa-trophy"></i>
                </div>
                <div>
                    <div class="report-card-title">本周成就</div>
                    <div class="report-card-subtitle">您的饮食记录里程碑</div>
                </div>
            </div>
            <div class="report-content">
                <div class="achievements-grid">
                    <div class="achievement-item">
                        <div class="achievement-icon"><i class="fas fa-calendar-check"></i></div>
                        <div class="achievement-value">7</div>
                        <div class="achievement-label">连续用餐天数</div>
                    </div>
                    <div class="achievement-item">
                        <div class="achievement-icon"><i class="fas fa-check-double"></i></div>
                        <div class="achievement-value">21</div>
                        <div class="achievement-label">健康餐记录</div>
                    </div>
                    <div class="achievement-item">
                        <div class="achievement-icon"><i class="fas fa-star"></i></div>
                        <div class="achievement-value">100%</div>
                        <div class="achievement-label">蛋白质达标</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 切换报告周期
function switchReportPeriod(period) {
    appData.currentReportPeriod = period;
    
    // 更新标签状态
    document.querySelectorAll('.period-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.period === period) {
            tab.classList.add('active');
        }
    });
    
    renderHealthReport();
}

function getPeriodText(period) {
    const map = {
        week: '本周',
        month: '本月',
        quarter: '本季度'
    };
    return map[period] || period;
}

// 周切换
function changeWeek(delta) {
    appData.currentWeek += delta;
    renderMealCalendar();
}

// 显示添加菜品模态框
function showAddMealModal(selectedDate = null, selectedType = null) {
    const modal = document.getElementById('addMealModal');
    if (modal) {
        modal.classList.add('active');
        // 设置默认日期
        const today = new Date().toISOString().split('T')[0];
        const dateInput = document.getElementById('mealDate');
        if (dateInput) {
            dateInput.value = selectedDate || today;
        }
        
        // 设置默认餐次
        if (selectedType) {
            selectMealType(selectedType);
        } else {
            selectMealType('breakfast');
        }
        
        // 清空表单
        document.getElementById('mealName').value = '';
        document.getElementById('mealPortion').value = '';
        updateNutritionPreview();
    }
}

// 选择餐次
function selectMealType(type) {
    document.querySelectorAll('.meal-type-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.type === type) {
            btn.classList.add('active');
        }
    });
    document.getElementById('mealType').value = type;
}

// 设置快捷菜品
function setQuickMeal(name) {
    document.getElementById('mealName').value = name;
    updateNutritionPreview();
}

// 更新营养预览
function updateNutritionPreview() {
    const name = document.getElementById('mealName').value;
    const portion = parseInt(document.getElementById('mealPortion').value) || 0;
    
    const preview = document.getElementById('nutritionPreview');
    if (!preview) return;
    
    if (!name) {
        preview.innerHTML = '<span class="preview-text">输入菜品后自动计算</span>';
        return;
    }
    
    const nutrition = estimateNutrition(name, portion);
    preview.innerHTML = `
        <div class="preview-nutrition-item">
            <span class="preview-label">卡路里</span>
            <span class="preview-value">${nutrition.calories}</span>
        </div>
        <div class="preview-nutrition-item">
            <span class="preview-label">蛋白质</span>
            <span class="preview-value">${nutrition.protein}g</span>
        </div>
    `;
    
    // 监听输入变化
    document.getElementById('mealName').addEventListener('input', updateNutritionPreview);
    document.getElementById('mealPortion').addEventListener('input', updateNutritionPreview);
}

// 切换日期视图
function switchDateView(view) {
    document.querySelectorAll('.date-tab').forEach(tab => {
        tab.classList.remove('active');
        if (tab.dataset.view === view) {
            tab.classList.add('active');
        }
    });
    
    const weekSelector = document.getElementById('weekSelector');
    const daySelector = document.getElementById('daySelector');
    
    if (view === 'week') {
        weekSelector.style.display = 'flex';
        daySelector.style.display = 'none';
        appData.currentDateView = 'week';
        renderMealCalendar();
    } else {
        weekSelector.style.display = 'none';
        daySelector.style.display = 'flex';
        appData.currentDateView = 'day';
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('dayPicker').value = today;
        renderMealCalendar();
    }
}

// 改变选中的日期
function changeSelectedDay(date) {
    appData.selectedDay = date;
    renderMealCalendar();
}

// 跳转到今天
function goToToday() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('dayPicker').value = today;
    changeSelectedDay(today);
}

// 显示推荐菜品选择器
function showRecipeSelector() {
    const modal = document.getElementById('recipeSelectorModal');
    if (!modal) return;
    
    const container = document.getElementById('recipeSelectorList');
    if (!container) return;
    
    container.innerHTML = '';
    
    appData.allRecommendations.forEach(recipe => {
        const item = document.createElement('div');
        item.className = 'recipe-selector-item';
        item.onclick = () => selectRecipeForMeal(recipe);
        item.innerHTML = `
            <div class="recipe-selector-image">
                <img src="${recipe.image}" alt="${recipe.name}" onerror="this.src='https://via.placeholder.com/80x80?text=${encodeURIComponent(recipe.name)}'">
            </div>
            <div class="recipe-selector-info">
                <div class="recipe-selector-name">${recipe.name}</div>
                <div class="recipe-selector-desc">${recipe.desc}</div>
                <div class="recipe-selector-nutrition">
                    <span>${recipe.calories} kcal</span>
                    <span>${recipe.protein}g 蛋白</span>
                </div>
            </div>
        `;
        container.appendChild(item);
    });
    
    modal.classList.add('active');
}

// 选择推荐菜品
function selectRecipeForMeal(recipe) {
    document.getElementById('mealName').value = recipe.name;
    document.getElementById('mealPortion').value = 300; // 默认份量
    updateNutritionPreview();
    closeModal('recipeSelectorModal');
}

// 显示添加购物项模态框
function showAddItemModal() {
    const modal = document.getElementById('addItemModal');
    if (modal) {
        modal.classList.add('active');
    }
}

// 关闭模态框
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
    }
}

// 保存菜品
function saveMeal() {
    const date = document.getElementById('mealDate').value;
    const type = document.getElementById('mealType').value;
    const name = document.getElementById('mealName').value;
    const portion = parseInt(document.getElementById('mealPortion').value) || 0;
    
    if (!name) {
        showNotification('请输入菜品名称', 'warning');
        return;
    }
    
    // 估算营养信息（实际应用中应该从数据库获取）
    const nutrition = estimateNutrition(name, portion);
    
    const newMeal = {
        id: `meal-${Date.now()}`,
        date: date,
        type: type,
        name: name,
        portion: portion,
        ...nutrition
    };
    
    appData.meals.push(newMeal);
    renderMealCalendar();
    updateHomePageStats();
    closeModal('addMealModal');
    showNotification('菜品添加成功！', 'success');
    
    // 清空表单
    document.getElementById('mealName').value = '';
    document.getElementById('mealPortion').value = '';
    updateNutritionPreview();
}

// 保存购物项
function saveShoppingItem() {
    const name = document.getElementById('itemName').value;
    const quantity = document.getElementById('itemQuantity').value;
    const priority = document.getElementById('itemPriority').value;
    
    if (!name) {
        showNotification('请输入物品名称', 'warning');
        return;
    }
    
    const newItem = {
        id: `item-${Date.now()}`,
        name: name,
        quantity: quantity || '1',
        priority: priority,
        member: '我',
        completed: false
    };
    
    appData.shoppingList.push(newItem);
    renderShoppingList();
    closeModal('addItemModal');
    showNotification('购物项添加成功！', 'success');
    
    // 清空表单
    document.getElementById('itemName').value = '';
    document.getElementById('itemQuantity').value = '';
}

// 删除菜品
function deleteMeal(mealId) {
    if (confirm('确定要删除这个菜品吗？')) {
        appData.meals = appData.meals.filter(m => m.id !== mealId);
        renderMealCalendar();
        showNotification('菜品已删除', 'success');
    }
}

// 编辑菜品
function editMeal(mealId) {
    const meal = appData.meals.find(m => m.id === mealId);
    if (meal) {
        document.getElementById('mealDate').value = meal.date;
        document.getElementById('mealType').value = meal.type;
        document.getElementById('mealName').value = meal.name;
        document.getElementById('mealPortion').value = meal.portion;
        showAddMealModal();
        
        // 保存时更新而不是新增
        const saveBtn = document.querySelector('#addMealModal .btn-primary');
        const originalOnclick = saveBtn.onclick;
        saveBtn.onclick = function() {
            meal.date = document.getElementById('mealDate').value;
            meal.type = document.getElementById('mealType').value;
            meal.name = document.getElementById('mealName').value;
            meal.portion = parseInt(document.getElementById('mealPortion').value) || 0;
            const nutrition = estimateNutrition(meal.name, meal.portion);
            Object.assign(meal, nutrition);
            renderMealCalendar();
            closeModal('addMealModal');
            showNotification('菜品已更新', 'success');
            saveBtn.onclick = originalOnclick;
        };
    }
}

// 切换购物项完成状态
function toggleShoppingItem(itemId) {
    const item = appData.shoppingList.find(i => i.id === itemId);
    if (item) {
        item.completed = !item.completed;
        renderShoppingList();
    }
}

// 添加推荐菜品到菜单
function addRecommendedMeal(recipeId) {
    const recipe = appData.allRecommendations.find(r => r.id === recipeId) || 
                   appData.recommendations.find(r => r.id === recipeId);
    if (!recipe) return;
    
    const today = new Date().toISOString().split('T')[0];
    const newMeal = {
        id: `meal-${Date.now()}`,
        date: today,
        type: 'lunch',
        name: recipe.name,
        portion: 300,
        calories: recipe.calories,
        protein: recipe.protein,
        carbs: recipe.carbs,
        fat: Math.round(recipe.calories * 0.3 / 9) // 估算脂肪
    };
    
    appData.meals.push(newMeal);
    showNotification(`${recipe.name} 已添加到今日菜单`, 'success');
    if (document.getElementById('dietPage').classList.contains('active')) {
        renderMealCalendar();
    }
}

// 添加推荐到购物清单
function addToShoppingList(recipeId) {
    const recipe = appData.allRecommendations.find(r => r.id === recipeId) || 
                   appData.recommendations.find(r => r.id === recipeId);
    if (!recipe) return;
    
    // 根据菜谱名称生成购物项（简化版）
    const ingredients = extractIngredients(recipe.name);
    ingredients.forEach(ingredient => {
        const newItem = {
            id: `item-${Date.now()}-${Math.random()}`,
            name: ingredient,
            quantity: '适量',
            priority: 'medium',
            member: '我',
            completed: false
        };
        appData.shoppingList.push(newItem);
    });
    
    showNotification('相关食材已添加到购物清单', 'success');
    if (document.getElementById('shoppingPage').classList.contains('active')) {
        renderShoppingList();
    }
}

// 查看菜谱详情
function viewRecipeDetail(recipeId) {
    const recipe = appData.allRecommendations.find(r => r.id === recipeId) || 
                   appData.recommendations.find(r => r.id === recipeId);
    if (recipe) {
        alert(`菜谱详情：${recipe.name}\n\n${recipe.desc}\n\n推荐理由：${recipe.reason}\n\n营养信息：\n- 卡路里：${recipe.calories} kcal\n- 蛋白质：${recipe.protein}g\n- 碳水化合物：${recipe.carbs}g`);
    }
}

// 刷新推荐
function refreshRecommendations() {
    showNotification('正在为您生成新的推荐...', 'info');
    setTimeout(() => {
        refreshRecommendationsBatch();
    }, 1000);
}

// 显示消息通知模态框
function showNotificationModal() {
    const modal = document.getElementById('notificationModal');
    if (!modal) return;
    
    modal.classList.add('active');
    renderNotifications();
}

// 渲染消息通知
function renderNotifications() {
    const container = document.getElementById('notificationList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (appData.notifications.length === 0) {
        container.innerHTML = '<div class="empty-state">暂无消息</div>';
        return;
    }
    
    appData.notifications.forEach(notif => {
        const item = document.createElement('div');
        item.className = `notification-item ${notif.read ? 'read' : ''}`;
        item.onclick = () => markNotificationRead(notif.id);
        
        const iconMap = {
            info: 'fa-info-circle',
            success: 'fa-check-circle',
            warning: 'fa-exclamation-triangle',
            danger: 'fa-times-circle'
        };
        
        item.innerHTML = `
            <div class="notification-icon ${notif.type}">
                <i class="fas ${iconMap[notif.type]}"></i>
            </div>
            <div class="notification-content">
                <div class="notification-title">${notif.title}</div>
                <div class="notification-text">${notif.content}</div>
                <div class="notification-time">${notif.time}</div>
            </div>
            ${!notif.read ? '<div class="notification-dot"></div>' : ''}
        `;
        container.appendChild(item);
    });
}

// 标记消息已读
function markNotificationRead(id) {
    const notif = appData.notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        renderNotifications();
        updateNotificationBadge();
    }
}

// 更新通知徽章
function updateNotificationBadge() {
    const unreadCount = appData.notifications.filter(n => !n.read).length;
    const badge = document.querySelector('#notificationBtn .badge');
    if (badge) {
        badge.textContent = unreadCount;
        badge.style.display = unreadCount > 0 ? 'flex' : 'none';
    }
}

// 显示个人信息模态框
function showProfileModal() {
    const modal = document.getElementById('profileModal');
    if (!modal) return;
    
    const profile = appData.userProfile;
    document.getElementById('profileNickname').value = profile.nickname;
    document.getElementById('profileGender').value = profile.gender;
    document.getElementById('profileAge').value = profile.age;
    document.getElementById('profileHeight').value = profile.height;
    document.getElementById('profileWeight').value = profile.weight;
    document.getElementById('profileGoal').value = profile.goal;
    
    modal.classList.add('active');
}

// 保存个人信息
function saveProfile() {
    appData.userProfile = {
        nickname: document.getElementById('profileNickname').value,
        gender: document.getElementById('profileGender').value,
        age: parseInt(document.getElementById('profileAge').value),
        height: parseInt(document.getElementById('profileHeight').value),
        weight: parseInt(document.getElementById('profileWeight').value),
        goal: document.getElementById('profileGoal').value
    };
    
    closeModal('profileModal');
    showNotification('个人信息已保存', 'success');
}

// 更换头像
function changeAvatar() {
    showNotification('头像更换功能开发中', 'info');
}

// 打开团购买菜
function openGroupPurchase() {
    const modal = document.getElementById('groupPurchaseModal');
    if (!modal) return;
    
    modal.classList.add('active');
    switchGroupTab('join');
    renderGroupList();
}

// 切换团购标签
function switchGroupTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    if (tab === 'join') {
        document.querySelector('.tab-btn:first-child').classList.add('active');
        document.getElementById('joinGroupTab').classList.add('active');
        document.getElementById('groupActionBtn').textContent = '加入团购';
        document.getElementById('groupActionBtn').onclick = joinGroup;
    } else {
        document.querySelector('.tab-btn:last-child').classList.add('active');
        document.getElementById('createGroupTab').classList.add('active');
        document.getElementById('groupActionBtn').textContent = '发起团购';
        document.getElementById('groupActionBtn').onclick = createGroup;
    }
}

// 渲染团购列表
function renderGroupList() {
    const container = document.getElementById('groupList');
    if (!container) return;
    
    container.innerHTML = '';
    
    if (appData.groupPurchases.length === 0) {
        container.innerHTML = '<div class="empty-state">暂无团购活动</div>';
        return;
    }
    
    appData.groupPurchases.forEach(group => {
        const item = document.createElement('div');
        item.className = 'group-item';
        item.innerHTML = `
            <div class="group-item-header">
                <div class="group-item-title">${group.name}</div>
                <div class="group-item-status ${group.members >= group.maxMembers ? 'full' : 'available'}">
                    ${group.members >= group.maxMembers ? '已满员' : `还可加入${group.maxMembers - group.members}人`}
                </div>
            </div>
            <div class="group-item-info">
                <div class="group-item-creator">
                    <i class="fas fa-user"></i> 发起人：${group.creator}
                </div>
                <div class="group-item-members">
                    <i class="fas fa-users"></i> ${group.members}/${group.maxMembers}人
                </div>
                <div class="group-item-deadline">
                    <i class="fas fa-clock"></i> 截止：${group.deadline}
                </div>
            </div>
            <div class="group-item-items">
                <div class="group-items-label">商品：</div>
                <div class="group-items-tags">
                    ${group.items.map(item => `<span class="group-item-tag">${item}</span>`).join('')}
                </div>
            </div>
            <button class="btn-primary btn-block" onclick="joinSpecificGroup('${group.id}')" ${group.members >= group.maxMembers ? 'disabled' : ''}>
                ${group.members >= group.maxMembers ? '已满员' : '加入团购'}
            </button>
        `;
        container.appendChild(item);
    });
}

// 加入团购
function joinGroup() {
    showNotification('请选择要加入的团购', 'info');
}

// 加入指定团购
function joinSpecificGroup(groupId) {
    const group = appData.groupPurchases.find(g => g.id === groupId);
    if (group && group.members < group.maxMembers) {
        group.members++;
        renderGroupList();
        showNotification(`已成功加入"${group.name}"`, 'success');
    }
}

// 创建团购
function createGroup() {
    const name = document.getElementById('groupName').value;
    const deadline = document.getElementById('groupDeadline').value;
    const maxMembers = parseInt(document.getElementById('groupMaxMembers').value);
    
    if (!name) {
        showNotification('请输入团购名称', 'warning');
        return;
    }
    
    if (!deadline) {
        showNotification('请选择截止时间', 'warning');
        return;
    }
    
    const selectedItems = Array.from(document.querySelectorAll('#selectedGroupItems .selected-item'))
        .map(item => item.textContent.replace('×', '').trim());
    
    if (selectedItems.length === 0) {
        showNotification('请至少添加一个商品', 'warning');
        return;
    }
    
    const newGroup = {
        id: `group-${Date.now()}`,
        name: name,
        creator: appData.userProfile.nickname,
        members: 1,
        maxMembers: maxMembers,
        deadline: deadline,
        items: selectedItems
    };
    
    appData.groupPurchases.unshift(newGroup);
    closeModal('groupPurchaseModal');
    showNotification('团购创建成功！', 'success');
}

// 添加团购商品
function addGroupItem() {
    const item = prompt('输入商品名称：');
    if (item && item.trim()) {
        const container = document.getElementById('selectedGroupItems');
        const itemDiv = document.createElement('span');
        itemDiv.className = 'selected-item';
        itemDiv.innerHTML = `${item.trim()} <span class="remove-item" onclick="removeGroupItem(this)">×</span>`;
        container.appendChild(itemDiv);
    }
}

// 移除团购商品
function removeGroupItem(element) {
    element.parentElement.remove();
}

// 生成新报告
function generateNewReport() {
    showNotification('正在生成健康报告...', 'info');
    setTimeout(() => {
        renderHealthReport();
        showNotification('健康报告已更新！', 'success');
    }, 1500);
}

// 一键购买
function openPurchasePlatforms() {
    const platforms = [
        { name: '叮咚买菜', url: 'https://www.dingdong.com' },
        { name: '美团优选', url: 'https://www.meituan.com' },
        { name: '下厨房', url: 'https://www.xiachufang.com' }
    ];
    
    const platformList = platforms.map((p, i) => `${i + 1}. ${p.name}`).join('\n');
    const choice = prompt(`选择购买平台：\n\n${platformList}\n\n请输入序号（1-3）：`);
    
    const index = parseInt(choice) - 1;
    if (index >= 0 && index < platforms.length) {
        showNotification(`正在跳转到${platforms[index].name}...`, 'info');
        // 实际应用中这里会打开对应平台
        setTimeout(() => {
            alert(`提示：实际应用中会跳转到${platforms[index].name}，并自动填充购物清单中的商品。`);
        }, 500);
    }
}

// 工具函数
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function formatDateDisplay(date) {
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}月${day}日`;
}

function estimateNutrition(name, portion) {
    // 简化的营养估算（实际应用中应该从数据库获取）
    const baseCalories = 150;
    const baseProtein = 10;
    const baseCarbs = 20;
    const baseFat = 5;
    
    const multiplier = portion / 100;
    
    return {
        calories: Math.round(baseCalories * multiplier),
        protein: Math.round(baseProtein * multiplier),
        carbs: Math.round(baseCarbs * multiplier),
        fat: Math.round(baseFat * multiplier)
    };
}

function extractIngredients(recipeName) {
    // 简化的食材提取（实际应用中应该从菜谱数据库获取）
    const commonIngredients = {
        '蒜蓉西兰花': ['西兰花', '大蒜', '食用油'],
        '清蒸鲈鱼': ['鲈鱼', '生姜', '葱'],
        '紫薯燕麦粥': ['紫薯', '燕麦', '大米']
    };
    
    return commonIngredients[recipeName] || [recipeName + '相关食材'];
}

// 通知提示
function showNotification(message, type = 'info') {
    const colors = {
        success: '#28a745',
        warning: '#ffc107',
        danger: '#dc3545',
        info: '#ff8c42'
    };
    
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        left: 50%;
        transform: translateX(-50%);
        background: ${colors[type] || colors.info};
        color: white;
        padding: 15px 25px;
        border-radius: 25px;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
        z-index: 3000;
        animation: slideDown 0.3s ease-out;
        max-width: 90%;
        text-align: center;
        font-size: 14px;
    `;
    notification.textContent = message;
    
    // 添加动画样式
    if (!document.getElementById('notification-animations')) {
        const style = document.createElement('style');
        style.id = 'notification-animations';
        style.textContent = `
            @keyframes slideDown {
                from {
                    transform: translateX(-50%) translateY(-20px);
                    opacity: 0;
                }
                to {
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                }
            }
            @keyframes slideUp {
                from {
                    transform: translateX(-50%) translateY(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(-50%) translateY(-20px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideUp 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 2000);
}

// 事件监听器设置
function setupEventListeners() {
    // 模态框外部点击关闭
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
    
    // 报告周期选择
    const reportPeriod = document.getElementById('reportPeriod');
    if (reportPeriod) {
        reportPeriod.addEventListener('change', function() {
            renderHealthReport();
        });
    }
    
    // 筛选按钮
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            // 这里可以添加筛选逻辑
        });
    });
    
    // 成员标签
    document.querySelectorAll('.member-tag').forEach(tag => {
        tag.addEventListener('click', function() {
            document.querySelectorAll('.member-tag').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            // 这里可以添加筛选逻辑
        });
    });
}

// ==================== AI智能问答助手功能 ====================

// 发送消息
function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    // 添加用户消息
    addMessage(message, 'user');
    input.value = '';
    
    // 隐藏欢迎界面
    const welcome = document.querySelector('.chat-welcome');
    if (welcome) {
        welcome.style.display = 'none';
    }
    
    // 显示打字指示器
    showTypingIndicator();
    
    // 模拟AI思考时间
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateAIResponse(message);
        addMessage(response.text, 'assistant', response.actions);
        updateChatSuggestions(message);
    }, 1000 + Math.random() * 1000);
}

// 处理输入框回车
function handleChatInputKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

// 添加快捷问题
function askQuickQuestion(question) {
    const input = document.getElementById('chatInput');
    input.value = question;
    sendMessage();
}

// 添加消息到聊天界面
function addMessage(text, type, actions = []) {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    // 隐藏欢迎界面
    const welcome = document.querySelector('.chat-welcome');
    if (welcome && messagesContainer.children.length === 0) {
        welcome.style.display = 'none';
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${type}`;
    
    const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
    
    let actionsHTML = '';
    if (actions && actions.length > 0) {
        actionsHTML = '<div class="message-actions">' +
            actions.map(action => 
                `<button class="message-action-btn" onclick="${action.onclick}">${action.text}</button>`
            ).join('') +
            '</div>';
    }
    
    messageDiv.innerHTML = `
        <div class="message-avatar ${type}">
            <i class="fas ${type === 'user' ? 'fa-user' : 'fa-robot'}"></i>
        </div>
        <div class="message-content ${type}">
            <div>${text}</div>
            <div class="message-time">${time}</div>
            ${actionsHTML}
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    
    // 保存到历史记录
    appData.chatHistory.push({
        text: text,
        type: type,
        time: time,
        actions: actions
    });
    
    // 滚动到底部
    scrollToBottom();
}

// 显示打字指示器
function showTypingIndicator() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'chat-message assistant';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = `
        <div class="message-avatar assistant">
            <i class="fas fa-robot"></i>
        </div>
        <div class="typing-indicator">
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        </div>
    `;
    
    messagesContainer.appendChild(typingDiv);
    scrollToBottom();
}

// 隐藏打字指示器
function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) {
        indicator.remove();
    }
}

// 生成AI回答
function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    let response = {
        text: '',
        actions: []
    };
    
    // 营养搭配问题
    if (message.includes('营养') && (message.includes('搭配') || message.includes('均衡'))) {
        response.text = `营养均衡的一日三餐应该包含：\n\n🍳 **早餐**：\n- 优质蛋白质：鸡蛋、牛奶、豆浆\n- 复合碳水化合物：全麦面包、燕麦、杂粮粥\n- 维生素：新鲜水果\n\n🍱 **午餐**：\n- 主食：米饭、面条（适量）\n- 蛋白质：鱼、肉、豆制品（100-150g）\n- 蔬菜：绿叶蔬菜（200-300g）\n\n🍽️ **晚餐**：\n- 清淡为主，减少主食\n- 增加蔬菜和蛋白质\n- 避免高油高盐\n\n建议您使用我们的"膳食管理"功能来规划每日菜单！`;
        response.actions = [
            { text: '查看膳食管理', onclick: "switchPage('dietPage')" },
            { text: '获取推荐菜谱', onclick: "switchPage('recommendPage')" }
        ];
    }
    // 减肥问题
    else if (message.includes('减肥') || message.includes('减脂') || message.includes('瘦身')) {
        response.text = `减肥期间的饮食建议：\n\n✅ **推荐做法**：\n1. 控制总热量：每日减少300-500卡路里\n2. 增加蛋白质：每餐20-30g，提高饱腹感\n3. 选择低GI食物：燕麦、糙米、全麦面包\n4. 多吃蔬菜：每日500g以上，低卡高纤维\n5. 适量水果：选择低糖水果如苹果、草莓\n\n❌ **避免**：\n- 高糖饮料和零食\n- 油炸食品\n- 精制碳水化合物\n- 过量饮酒\n\n💡 建议配合适量运动，效果更佳！`;
        response.actions = [
            { text: '查看低卡推荐', onclick: "switchPage('recommendPage')" },
            { text: '查看健康报告', onclick: "switchPage('healthPage')" }
        ];
    }
    // 蛋白质问题
    else if (message.includes('蛋白质') || message.includes('蛋白')) {
        response.text = `富含蛋白质的食物推荐：\n\n🥩 **动物蛋白**：\n- 瘦肉：鸡胸肉、瘦牛肉、瘦猪肉\n- 鱼类：三文鱼、鲈鱼、带鱼（每100g含20-25g蛋白质）\n- 蛋类：鸡蛋、鸭蛋（每个约6-7g蛋白质）\n- 奶制品：牛奶、酸奶、奶酪\n\n🌱 **植物蛋白**：\n- 豆类：黄豆、黑豆、红豆（每100g含20-30g蛋白质）\n- 豆制品：豆腐、豆浆、腐竹\n- 坚果：杏仁、核桃、花生\n- 全谷物：燕麦、藜麦\n\n💡 建议每日摄入量：体重(kg) × 1.2-1.5g`;
        response.actions = [
            { text: '查看高蛋白推荐', onclick: "switchPage('recommendPage')" }
        ];
    }
    // 免疫力问题
    else if (message.includes('免疫力') || message.includes('免疫')) {
        response.text = `提高免疫力的饮食建议：\n\n🍊 **维生素C**：\n- 柑橘类水果：橙子、柠檬、柚子\n- 蔬菜：西兰花、彩椒、西红柿\n\n🥕 **维生素A**：\n- 胡萝卜、南瓜、红薯\n- 深绿色蔬菜：菠菜、韭菜\n\n🐟 **Omega-3**：\n- 深海鱼：三文鱼、鲭鱼\n- 坚果：核桃、杏仁\n\n🥛 **锌元素**：\n- 瘦肉、海鲜、豆类\n\n🍄 **其他**：\n- 菌菇类：香菇、木耳\n- 大蒜、生姜\n- 绿茶\n\n💡 保持规律作息和适量运动也很重要！`;
    }
    // 早餐问题
    else if (message.includes('早餐') || message.includes('早饭')) {
        response.text = `健康早餐推荐：\n\n🥣 **中式早餐**：\n- 小米粥/燕麦粥 + 水煮蛋 + 小菜\n- 全麦包子 + 豆浆 + 水果\n\n🍞 **西式早餐**：\n- 全麦面包 + 鸡蛋 + 牛奶 + 水果\n- 燕麦片 + 坚果 + 酸奶\n\n💡 **原则**：\n- 包含蛋白质、碳水化合物、维生素\n- 避免高糖高油食物\n- 时间：起床后1小时内最佳`;
        response.actions = [
            { text: '添加到菜单', onclick: "switchPage('dietPage'); showAddMealModal();" }
        ];
    }
    // 晚餐问题
    else if (message.includes('晚餐') || message.includes('晚饭')) {
        response.text = `健康晚餐建议：\n\n✅ **推荐搭配**：\n- 主食：少量（50-100g）或不吃\n- 蛋白质：清蒸鱼、白切鸡、豆腐（100g左右）\n- 蔬菜：大量（300-400g），清炒或凉拌\n- 汤：清淡的蔬菜汤或鱼汤\n\n⏰ **时间**：\n- 建议在睡前3-4小时完成\n- 避免过晚进食\n\n❌ **避免**：\n- 高油高盐食物\n- 过量主食\n- 夜宵和零食`;
    }
    // 维生素问题
    else if (message.includes('维生素') || message.includes('维C') || message.includes('维A')) {
        response.text = `各类维生素的食物来源：\n\n🍊 **维生素C**：\n- 水果：猕猴桃、橙子、草莓、柠檬\n- 蔬菜：西兰花、彩椒、西红柿、菠菜\n\n🥕 **维生素A**：\n- 胡萝卜、南瓜、红薯、芒果\n- 深绿色蔬菜：菠菜、韭菜、西兰花\n\n🌾 **B族维生素**：\n- 全谷物：糙米、燕麦、全麦面包\n- 瘦肉、蛋类、豆类\n\n☀️ **维生素D**：\n- 鱼类：三文鱼、金枪鱼\n- 蛋黄、牛奶\n- 多晒太阳\n\n💡 建议通过多样化饮食获取各种维生素！`;
    }
    // 卡路里问题
    else if (message.includes('卡路里') || message.includes('热量') || message.includes('卡')) {
        response.text = `关于卡路里的知识：\n\n📊 **基础代谢**：\n- 女性：约1200-1500卡/天\n- 男性：约1500-1800卡/天\n\n🍽️ **每日建议摄入**：\n- 减脂：基础代谢 - 300-500卡\n- 维持：基础代谢 + 活动消耗\n- 增肌：基础代谢 + 300-500卡\n\n🥗 **低卡食物推荐**：\n- 蔬菜：大部分<30卡/100g\n- 水果：苹果、草莓、蓝莓\n- 瘦肉：鸡胸肉、鱼肉\n\n💡 使用我们的"健康报告"功能可以查看您的热量摄入情况！`;
        response.actions = [
            { text: '查看健康报告', onclick: "switchPage('healthPage')" }
        ];
    }
    // 默认回答
    else {
        const defaultResponses = [
            `感谢您的提问！关于"${userMessage}"，我建议您：\n\n1. 查看我们的"智能推荐"功能，获取个性化菜谱建议\n2. 使用"健康报告"了解您的营养摄入情况\n3. 在"膳食管理"中规划您的每日菜单\n\n如果您有具体的营养或健康问题，欢迎继续提问！`,
            `这是一个很好的问题！作为您的AI膳食管家，我可以帮您：\n\n✅ 推荐适合的菜谱\n✅ 分析营养搭配\n✅ 解答健康饮食疑问\n✅ 规划膳食安排\n\n您可以尝试问我："如何搭配营养均衡的一日三餐？"或"减肥期间应该怎么吃？"`,
            `我理解您的问题。为了更好地帮助您，建议您：\n\n📱 使用"智能推荐"功能，AI会根据您的需求推荐合适的菜品\n📊 查看"健康报告"，了解当前的营养状况\n📅 在"膳食管理"中记录您的饮食，我会根据数据给出更精准的建议\n\n您也可以问我更具体的问题，比如关于蛋白质、维生素、减肥等话题！`
        ];
        response.text = defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
        response.actions = [
            { text: '查看智能推荐', onclick: "switchPage('recommendPage')" },
            { text: '查看健康报告', onclick: "switchPage('healthPage')" }
        ];
    }
    
    return response;
}

// 更新智能建议
function updateChatSuggestions(lastMessage = '') {
    const suggestionsContainer = document.getElementById('chatSuggestions');
    if (!suggestionsContainer) return;
    
    const suggestions = [
        '推荐低卡菜谱',
        '如何补充蛋白质',
        '减肥饮食建议',
        '早餐搭配推荐'
    ];
    
    // 根据最后一条消息智能推荐
    if (lastMessage.includes('减肥') || lastMessage.includes('减脂')) {
        suggestions.unshift('低卡菜谱推荐', '减脂餐搭配');
    } else if (lastMessage.includes('蛋白质')) {
        suggestions.unshift('高蛋白食物', '蛋白质搭配');
    } else if (lastMessage.includes('早餐')) {
        suggestions.unshift('早餐搭配', '早餐推荐');
    }
    
    suggestionsContainer.innerHTML = suggestions.slice(0, 4).map(suggestion => 
        `<span class="suggestion-chip" onclick="askQuickQuestion('${suggestion}')">${suggestion}</span>`
    ).join('');
}

// 清空对话
function clearChat() {
    if (confirm('确定要清空所有对话记录吗？')) {
        const messagesContainer = document.getElementById('chatMessages');
        if (messagesContainer) {
            messagesContainer.innerHTML = '';
        }
        
        const welcome = document.querySelector('.chat-welcome');
        if (welcome) {
            welcome.style.display = 'block';
        }
        
        appData.chatHistory = [];
        updateChatSuggestions();
        showNotification('对话已清空', 'success');
    }
}

// 渲染聊天历史
function renderChatHistory() {
    const messagesContainer = document.getElementById('chatMessages');
    if (!messagesContainer) return;
    
    if (appData.chatHistory.length === 0) {
        const welcome = document.querySelector('.chat-welcome');
        if (welcome) {
            welcome.style.display = 'block';
        }
        return;
    }
    
    messagesContainer.innerHTML = '';
    const welcome = document.querySelector('.chat-welcome');
    if (welcome) {
        welcome.style.display = 'none';
    }
    
    appData.chatHistory.forEach(msg => {
        addMessage(msg.text, msg.type, msg.actions);
    });
    
    scrollToBottom();
}

// 滚动到底部
function scrollToBottom() {
    const container = document.querySelector('.chat-messages');
    if (container) {
        setTimeout(() => {
            container.scrollTop = container.scrollHeight;
        }, 100);
    }
}

