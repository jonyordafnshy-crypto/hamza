// Global Variables
let connection = null;
let isConnected = false;
let activityLog = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadLocalIP();
});

// Initialize Application
function initializeApp() {
    logActivity('تم تحميل نظام المراقبة بنجاح');
    logActivity('التحكم الكامل في الأجهزة البعيدة - نظام آمن');
}

// Create Server
function createServer() {
    const port = document.getElementById('serverPort').value;
    
    if (!port || port < 1000 || port > 65535) {
        showNotification('يرجى إدخال منفذ صحيح بين 1000 و 65535', 'error');
        return;
    }
    
    logActivity('جاري إنشاء خادم المراقبة...');
    showNotification('جاري تشغيل خادم المراقبة', 'warning');
    
    // Show server status
    document.getElementById('serverStatus').style.display = 'flex';
    
    // Simulate server creation
    setTimeout(() => {
        const connectionCode = generateConnectionCode();
        document.getElementById('connectionCode').value = connectionCode;
        document.getElementById('connectionInfo').style.display = 'block';
        document.getElementById('noConnection').style.display = 'none';
        
        logActivity('تم إنشاء خادم المراقبة بنجاح');
        logActivity(`رمز الاتصال: ${connectionCode}`);
        showNotification('تم إنشاء خادم المراقبة بنجاح', 'success');
        
        // Update server status
        const statusDot = document.querySelector('#serverStatus .status-dot');
        const statusText = document.querySelector('#serverStatus span');
        statusDot.classList.remove('connecting');
        statusDot.classList.add('online');
        statusText.textContent = 'الخادم يعمل - في انتظار الاتصالات';
        
        // Simulate incoming connections
        simulateConnections();
    }, 2000);
}

// Connect to Server
function connectToServer() {
    const ip = document.getElementById('clientIP').value;
    const port = document.getElementById('clientPort').value;
    
    if (!ip) {
        showNotification('يرجى إدخال عنوان IP للخادم', 'error');
        return;
    }
    
    if (!port || port < 1000 || port > 65535) {
        showNotification('يرجى إدخال منفذ صحيح', 'error');
        return;
    }
    
    // Validate IP format
    const ipRegex = /^(\d{1,3}\.){3}\d{1,3}$/;
    if (!ipRegex.test(ip)) {
        showNotification('عنوان IP غير صحيح', 'error');
        return;
    }
    
    logActivity(`جاري الاتصال بالخادم: ${ip}:${port}`);
    showNotification('جاري الاتصال بالخادم...', 'warning');
    
    // Simulate connection
    setTimeout(() => {
        isConnected = true;
        document.getElementById('connectionInfo').style.display = 'block';
        document.getElementById('noConnection').style.display = 'none';
        
        logActivity('تم الاتصال بالخادم بنجاح');
        logActivity(`الاتصال على: ${ip}:${port}`);
        showNotification('تم الاتصال بالخادم بنجاح', 'success');
        
        // Redirect to dashboard after successful connection
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1500);
    }, 2000);
}

// Generate Connection Code
function generateConnectionCode() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

// Get Local IP
function loadLocalIP() {
    // Simulate getting local IP
    setTimeout(() => {
        const fakeIP = `192.168.1.${Math.floor(Math.random() * 255)}`;
        document.getElementById('localIP').value = fakeIP;
    }, 1000);
}

// Copy Connection Info
function copyConnectionInfo() {
    const code = document.getElementById('connectionCode').value;
    const ip = document.getElementById('localIP').value;
    const text = `رمز الاتصال: ${code}\nعنوان الخادم: ${ip}`;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification('تم نسخ معلومات الاتصال', 'success');
        logActivity('تم نسخ معلومات الاتصال إلى الحافظة');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('تم نسخ معلومات الاتصال', 'success');
        logActivity('تم نسخ معلومات الاتصال إلى الحافظة');
    });
}

// Log Activity
function logActivity(message) {
    const logEntry = document.createElement('div');
    const timestamp = new Date().toLocaleTimeString();
    
    let className = 'log-entry';
    if (message.includes('تم') || message.includes('نجاح') || message.includes('✅')) {
        className += ' success';
    } else if (message.includes('خطأ') || message.includes('فشل') || message.includes('❌')) {
        className += ' error';
    } else if (message.includes('تحذير') || message.includes('انتباه') || message.includes('🔄')) {
        className += ' warning';
    }
    
    logEntry.className = className;
    logEntry.innerHTML = `<strong>[${timestamp}]</strong> ${message}`;
    
    const logContainer = document.getElementById('activityLog');
    logContainer.appendChild(logEntry);
    logContainer.scrollTop = logContainer.scrollHeight;
    
    activityLog.push({timestamp: new Date(), message});
}

// Show Notification
function showNotification(message, type = 'success') {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check' : type === 'error' ? 'exclamation-triangle' : 'info-circle'}"></i>
        ${message}
    `;
    
    container.appendChild(notification);
    
    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Simulate Connections
function simulateConnections() {
    setInterval(() => {
        if (Math.random() > 0.7) {
            const clientIP = `192.168.1.${Math.floor(Math.random() * 255)}`;
            logActivity(`📱 عميل متصل: ${clientIP}`);
            showNotification(`عميل جديد متصل: ${clientIP}`, 'success');
        }
    }, 8000);
}

// Export logs
function exportLogs() {
    const logsText = activityLog.map(entry => 
        `[${entry.timestamp.toLocaleString()}] ${entry.message}`
    ).join('\n');
    
    const blob = new Blob([logsText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    
    a.href = url;
    a.download = `سجل-المراقبة-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('تم تصدير سجل النشاطات', 'success');
    logActivity('تم تصدير سجل النشاطات إلى ملف');
}

// Keyboard Shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl + L to export logs
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        exportLogs();
    }
});