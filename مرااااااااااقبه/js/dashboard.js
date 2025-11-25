// Dashboard Variables
let startTime = new Date();
let statsInterval;
let screenInterval;

document.addEventListener('DOMContentLoaded', function() {
    initializeDashboard();
    startStatsUpdater();
    simulateLiveData();
});

function initializeDashboard() {
    logDashboardActivity('تم تحميل لوحة التحكم بنجاح');
    logDashboardActivity('جاري الاتصال بالخادم...');
    
    // Simulate connection
    setTimeout(() => {
        logDashboardActivity('✅ تم الاتصال بالخادم بنجاح');
        updateConnectionStatus('متصل بالخادم - جاهز للمراقبة', 'online');
        startScreenSimulation();
    }, 1500);
}

function startStatsUpdater() {
    // Update uptime
    setInterval(() => {
        const now = new Date();
        const diff = now - startTime;
        const hours = Math.floor(diff / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        
        document.getElementById('systemUptime').textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        document.getElementById('uptime').textContent = 
            `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${Math.floor((diff % 60000) / 1000).toString().padStart(2, '0')}`;
    }, 1000);
    
    // Update stats
    statsInterval = setInterval(() => {
        updateRandomStats();
        document.getElementById('lastUpdate').textContent = new Date().toLocaleTimeString();
    }, 3000);
}

function updateRandomStats() {
    document.getElementById('connectedDevices').textContent = 
        Math.floor(Math.random() * 5) + 1;
    document.getElementById('totalSessions').textContent = 
        Math.floor(Math.random() * 20) + 5;
    document.getElementById('activeConnections').textContent = 
        Math.floor(Math.random() * 3) + 1;
}

function updateConnectionStatus(message, status) {
    const statusElement = document.getElementById('connectionText');
    const statusDot = document.querySelector('.connection-status .status-dot');
    
    statusElement.textContent = message;
    statusDot.className = 'status-dot';
    statusDot.classList.add(status);
}

function startScreenSimulation() {
    screenInterval = setInterval(() => {
        simulateScreenUpdate();
    }, 2000);
}

function simulateScreenUpdate() {
    const screen = document.getElementById('liveScreen');
    const updates = [
        'جاري بث الشاشة الحية...',
        'الاتصال مستقر وجودة البث عالية',
        'جاري تحديث بيانات المراقبة',
        'النظام يعمل بشكل طبيعي ✅'
    ];
    
    const randomUpdate = updates[Math.floor(Math.random() * updates.length)];
    if (screen.querySelector('.screen-placeholder p:last-child')) {
        screen.querySelector('.screen-placeholder p:last-child').textContent = randomUpdate;
    }
}

function startScreenShare() {
    logDashboardActivity('بدء بث الشاشة الحية');
    showNotification('تم بدء بث الشاشة الحية', 'success');
    
    if (screenInterval) {
        clearInterval(screenInterval);
    }
    
    screenInterval = setInterval(() => {
        simulateScreenUpdate();
    }, 1000);
}

function stopScreenShare() {
    if (screenInterval) {
        clearInterval(screenInterval);
    }
    
    logDashboardActivity('إيقاف بث الشاشة الحية');
    showNotification('تم إيقاف بث الشاشة', 'warning');
}

function takeScreenshot() {
    logDashboardActivity('أخذ لقطة شاشة');
    showNotification('تم حفظ لقطة الشاشة', 'success');
    
    // Simulate screenshot delay
    setTimeout(() => {
        logDashboardActivity('تم حفظ لقطة الشاشة في الأرشيف');
    }, 1000);
}

function enableKeyboardMonitoring() {
    logDashboardActivity('تفعيل تسجيل ضغطات المفاتيح');
    showNotification('تم تفعيل تسجيل المفاتيح', 'success');
}

function enableLocationTracking() {
    logDashboardActivity('تفعيل تتبع الموقع الجغرافي');
    showNotification('تم تفعيل تتبع الموقع', 'success');
}

function openFileManager() {
    logDashboardActivity('فتح مدير ملفات الجهاز البعيد');
    showNotification('جاري تحميل مدير الملفات...', 'warning');
}

function changeStreamQuality() {
    const quality = document.getElementById('qualitySelect').value;
    const qualities = {
        low: 'منخفضة',
        medium: 'متوسطة', 
        high: 'عالية'
    };
    
    document.getElementById('streamQuality').textContent = qualities[quality];
    logDashboardActivity(`تغيير جودة البث إلى: ${qualities[quality]}`);
    showNotification(`جودة البث: ${qualities[quality]}`, 'success');
}

function changeRefreshRate() {
    const rate = document.getElementById('refreshRate').value;
    logDashboardActivity(`تغيير معدل التحديث إلى: ${rate} مللي ثانية`);
    showNotification('تم تحديث معدل التحديث', 'success');
}

function logDashboardActivity(message) {
    const logContainer = document.getElementById('dashboardLog');
    const logEntry = document.createElement('div');
    const timestamp = new Date().toLocaleTimeString();
    
    let className = 'log-entry';
    if (message.includes('تم') || message.includes('✅')) {
        className += ' success';
    } else if (message.includes('خطأ') || message.includes('❌')) {
        className += ' error';
    } else if (message.includes('جاري') || message.includes('🔄')) {
        className += ' warning';
    }
    
    logEntry.className = className;
    logEntry.innerHTML = `<strong>[${timestamp}]</strong> ${message}`;
    
    logContainer.appendChild(logEntry);
    logContainer.scrollTop = logContainer.scrollHeight;
}

function simulateLiveData() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            const activities = [
                '📱 جهاز جديد متصل',
                '⌨️ تسجيل ضغطات مفاتيح',
                '📍 تحديث بيانات الموقع', 
                '🖥️ تحديث شاشة المراقبة',
                '📁 فتح ملف جديد'
            ];
            
            const randomActivity = activities[Math.floor(Math.random() * activities.length)];
            logDashboardActivity(randomActivity);
        }
    }, 5000);
}