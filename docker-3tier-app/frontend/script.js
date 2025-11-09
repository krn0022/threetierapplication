const fetchBtn = document.getElementById('fetchBtn');
const dataDisplay = document.getElementById('dataDisplay');
const tableBody = document.getElementById('tableBody');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');

function showNotification(message, type) {
    notificationText.textContent = message;
    notification.className = 'notification ' + type + ' show';
    setTimeout(() => notification.classList.remove('show'), 3000);
}

function showTierInfo(tier) {
    const messages = {
        frontend: '🎨 Frontend: Nginx serves UI on port 9090',
        backend: '⚙️ Backend: Node.js API on port 5050',
        database: '💾 Database: MySQL 8 on port 3306'
    };
    showNotification(messages[tier], 'info');
}

async function fetchData() {
    fetchBtn.classList.add('loading');
    try {
        const response = await fetch('/api/data');
        const result = await response.json();
        
        if (result.success && result.data) {
            showNotification('✅ Data Fetched Successfully! Found ' + result.count + ' users', 'success');
            tableBody.innerHTML = '';
            result.data.forEach(user => {
                const row = document.createElement('tr');
                row.innerHTML = '<td>' + user.id + '</td><td>' + user.name + '</td><td>' + user.email + '</td><td>' + user.role + '</td>';
                tableBody.appendChild(row);
            });
            dataDisplay.style.display = 'block';
        }
    } catch (error) {
        showNotification('❌ Failed to Fetch Data - Backend Offline', 'error');
    } finally {
        fetchBtn.classList.remove('loading');
    }
}

fetchBtn.addEventListener('click', fetchData);
window.addEventListener('load', () => showNotification('👋 Welcome! Click Fetch Data', 'info'));