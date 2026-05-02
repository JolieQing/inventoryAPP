const ITEMS_KEY = 'inventory_items';
const categoryNames = {
    food: '食品',
    daily: '日用品',
    other: '其他'
};

const categoryIcons = {
    food: ['🍎', '🍌', '🍞', '🥛', '🥫', '🍚', '🍗', '🧀', '🍦', '🍪'],
    daily: ['🧴', '🧻', '🧹', '🧺', '🛁', '🧽', '🪣', '🧯', '💊', '📱'],
    other: ['📦', '🎁', '📝', '🔧', '📎', '🗂️', '💡', '🕯️', '🪴', '🎨']
};

let items = [];
let editingId = null;

function loadItems() {
    const stored = localStorage.getItem(ITEMS_KEY);
    if (stored) {
        items = JSON.parse(stored);
    } else {
        items = [
            { id: 1, name: '牛奶', category: 'food', quantity: 2, note: '每日早餐', date: '2026-05-01', icon: '🥛' },
            { id: 2, name: '面包', category: 'food', quantity: 5, note: '全麦', date: '2026-05-01', icon: '🍞' },
            { id: 3, name: '鸡蛋', category: 'food', quantity: 10, note: '土鸡蛋', date: '2026-04-30', icon: '🥚' },
            { id: 4, name: '苹果', category: 'food', quantity: 8, note: '红富士', date: '2026-04-29', icon: '🍎' },
            { id: 5, name: '香蕉', category: 'food', quantity: 6, note: '', date: '2026-04-28', icon: '🍌' },
            { id: 6, name: '大米', category: 'food', quantity: 1, note: '10kg装', date: '2026-04-25', icon: '🍚' },
            { id: 7, name: '泡面', category: 'food', quantity: 5, note: '红烧牛肉味', date: '2026-04-24', icon: '🍜' },
            { id: 8, name: '罐头', category: 'food', quantity: 3, note: '午餐肉', date: '2026-04-20', icon: '🥫' },
            { id: 9, name: '饼干', category: 'food', quantity: 2, note: '奥利奥', date: '2026-04-18', icon: '🍪' },
            { id: 10, name: '酸奶', category: 'food', quantity: 4, note: '原味', date: '2026-05-02', icon: '🥛' },
            { id: 11, name: '洗发水', category: 'daily', quantity: 1, note: '飘柔', date: '2026-04-28', icon: '🧴' },
            { id: 12, name: '纸巾', category: 'daily', quantity: 3, note: '家用装', date: '2026-04-25', icon: '🧻' },
            { id: 13, name: '牙膏', category: 'daily', quantity: 2, note: '薄荷味', date: '2026-04-26', icon: '🪥' },
            { id: 14, name: '牙刷', category: 'daily', quantity: 4, note: '软毛', date: '2026-04-26', icon: '🪥' },
            { id: 15, name: '洗衣液', category: 'daily', quantity: 1, note: '薰衣草香', date: '2026-04-22', icon: '🧺' },
            { id: 16, name: '洗洁精', category: 'daily', quantity: 2, note: '柠檬味', date: '2026-04-20', icon: '🧴' },
            { id: 17, name: '沐浴露', category: 'daily', quantity: 1, note: '力士', date: '2026-04-18', icon: '🛁' },
            { id: 18, name: '肥皂', category: 'daily', quantity: 3, note: '舒肤佳', date: '2026-04-15', icon: '🧼' },
            { id: 19, name: '垃圾袋', category: 'daily', quantity: 5, note: '加厚款', date: '2026-04-12', icon: '🗑️' },
            { id: 20, name: '拖把', category: 'daily', quantity: 1, note: '旋转式', date: '2026-04-10', icon: '🧹' },
            { id: 21, name: '笔记本', category: 'other', quantity: 2, note: 'A5尺寸', date: '2026-04-20', icon: '📝' },
            { id: 22, name: '中性笔', category: 'other', quantity: 10, note: '黑色', date: '2026-04-18', icon: '✏️' },
            { id: 23, name: '文件夹', category: 'other', quantity: 5, note: 'A4', date: '2026-04-15', icon: '🗂️' },
            { id: 24, name: '台灯', category: 'other', quantity: 1, note: 'LED护眼', date: '2026-04-10', icon: '💡' },
            { id: 25, name: '电池', category: 'other', quantity: 8, note: 'AA', date: '2026-04-08', icon: '🔋' },
            { id: 26, name: '创可贴', category: 'other', quantity: 20, note: '防水', date: '2026-04-05', icon: '🩹' },
            { id: 27, name: '剪刀', category: 'other', quantity: 2, note: '办公用', date: '2026-04-01', icon: '✂️' },
            { id: 28, name: '胶带', category: 'other', quantity: 3, note: '透明', date: '2026-03-28', icon: '📎' },
            { id: 29, name: '花盆', category: 'other', quantity: 3, note: '陶瓷', date: '2026-03-25', icon: '🪴' },
            { id: 30, name: '蜡烛', category: 'other', quantity: 5, note: '香薰', date: '2026-03-20', icon: '🕯️' }
        ];
        saveItems();
    }
}

function saveItems() {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
}

function getRandomIcon(category) {
    const icons = categoryIcons[category];
    return icons[Math.floor(Math.random() * icons.length)];
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    const month = date.getMonth() + 1;
    const day = date.getDate();
    return `${month}月${day}日`;
}

function updateStats() {
    const total = items.length;
    const foodCount = items.filter(item => item.category === 'food').length;
    const dailyCount = items.filter(item => item.category === 'daily').length;

    document.getElementById('totalCount').textContent = total;
    document.getElementById('foodCount').textContent = foodCount;
    document.getElementById('dailyCount').textContent = dailyCount;
}

function renderItems(filteredItems = items) {
    const container = document.getElementById('itemsContainer');
    
    if (filteredItems.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-icon">🌸</div>
                <p class="empty-text">暂无物品</p>
                <p class="empty-hint">点击下方按钮添加新物品</p>
            </div>
        `;
        return;
    }

    container.innerHTML = filteredItems.map(item => `
        <div class="item-card ${item.category}" data-id="${item.id}">
            <div class="item-icon">${item.icon}</div>
            <div class="item-info">
                <div class="item-name">${item.name}</div>
                <div class="item-meta">
                    <span>数量: ${item.quantity}</span>
                    <span>${formatDate(item.date)}</span>
                    <span class="item-category-badge ${item.category}">${categoryNames[item.category]}</span>
                </div>
                ${item.note ? `<p class="item-note" style="font-size:12px;color:#8B8B8B;margin-top:5px;">${item.note}</p>` : ''}
            </div>
            <div class="item-actions">
                <button class="action-btn edit" onclick="editItem(${item.id})">✏️</button>
                <button class="action-btn delete" onclick="deleteItem(${item.id})">🗑️</button>
            </div>
        </div>
    `).join('');
}

function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('active');
    setTimeout(() => {
        toast.classList.remove('active');
    }, 2000);
}

function openModal(title = '添加物品', item = null) {
    document.getElementById('modalTitle').textContent = title;
    editingId = item ? item.id : null;
    
    document.getElementById('itemName').value = item ? item.name : '';
    document.getElementById('itemCategory').value = item ? item.category : 'food';
    document.getElementById('itemQuantity').value = item ? item.quantity : 1;
    document.getElementById('itemNote').value = item ? item.note : '';
    document.getElementById('itemDate').value = item ? item.date : new Date().toISOString().split('T')[0];
    
    document.getElementById('modalOverlay').classList.add('active');
}

function closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
    editingId = null;
    document.getElementById('itemForm').reset();
}

function addItem(e) {
    e.preventDefault();
    
    const name = document.getElementById('itemName').value.trim();
    const category = document.getElementById('itemCategory').value;
    const quantity = parseInt(document.getElementById('itemQuantity').value);
    const note = document.getElementById('itemNote').value.trim();
    const date = document.getElementById('itemDate').value;
    
    if (!name) {
        showToast('请输入物品名称');
        return;
    }

    if (editingId) {
        const index = items.findIndex(item => item.id === editingId);
        if (index !== -1) {
            items[index] = {
                ...items[index],
                name,
                category,
                quantity,
                note,
                date
            };
            showToast('物品已更新');
        }
    } else {
        const newItem = {
            id: Date.now(),
            name,
            category,
            quantity,
            note,
            date,
            icon: getRandomIcon(category)
        };
        items.push(newItem);
        showToast('物品添加成功');
    }
    
    saveItems();
    updateStats();
    renderItems();
    closeModal();
}

function editItem(id) {
    const item = items.find(item => item.id === id);
    if (item) {
        openModal('编辑物品', item);
    }
}

function deleteItem(id) {
    if (confirm('确定要删除这个物品吗？')) {
        items = items.filter(item => item.id !== id);
        saveItems();
        updateStats();
        renderItems();
        showToast('物品已删除');
    }
}

function filterByCategory(category) {
    document.querySelectorAll('.nav-tab').forEach(tab => tab.classList.remove('active'));
    event.target.classList.add('active');
    
    if (category === 'all') {
        renderItems(items);
    } else {
        const filtered = items.filter(item => item.category === category);
        renderItems(filtered);
    }
}

function searchItems() {
    const keyword = document.getElementById('searchInput').value.toLowerCase().trim();
    
    if (!keyword) {
        const activeTab = document.querySelector('.nav-tab.active').dataset.tab;
        filterByCategory(activeTab);
        return;
    }
    
    const filtered = items.filter(item => 
        item.name.toLowerCase().includes(keyword) ||
        item.note.toLowerCase().includes(keyword)
    );
    renderItems(filtered);
}

function updateCurrentDate() {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const day = now.getDate();
    const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    const weekDay = weekDays[now.getDay()];
    
    document.getElementById('currentDate').textContent = `${year}年${month}月${day}日 ${weekDay}`;
}

function initEventListeners() {
    document.getElementById('addBtn').addEventListener('click', () => openModal());
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);
    document.getElementById('itemForm').addEventListener('submit', addItem);
    document.getElementById('searchBtn').addEventListener('click', searchItems);
    document.getElementById('searchInput').addEventListener('keyup', (e) => {
        if (e.key === 'Enter') searchItems();
    });
    
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', () => filterByCategory(tab.dataset.tab));
    });
    
    document.getElementById('modalOverlay').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modalOverlay')) {
            closeModal();
        }
    });
}

function init() {
    updateCurrentDate();
    loadItems();
    updateStats();
    renderItems();
    initEventListeners();
}

document.addEventListener('DOMContentLoaded', init);