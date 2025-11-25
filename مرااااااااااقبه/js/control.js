// Control Variables
let isMouseEnabled = false;
let isKeyboardEnabled = false;
let isKeyloggerRunning = false;
let keyloggerInterval;

document.addEventListener('DOMContentLoaded', function() {
    initializeControl();
});

function initializeControl() {
    logControlActivity('تم تحميل نظام التحكم عن بعد');
    logControlActivity('جميع أدوات التحكم جاهزة');
}

function enableMouseControl() {
    isMouseEnabled = true;
    logControlActivity('تفعيل التحكم في الماوس');
    showNotification('تم تفعيل التحكم في الماوس', 'success');
}

function disableMouseControl() {
    isMouseEnabled = false;
    logControlActivity('إلغاء التحكم في الماوس');
    showNotification('تم إلغاء التحكم في الماوس', 'warning');
}

function leftClick() {
    if (!isMouseEnabled) {
        showNotification('يجب تفعيل التحكم في الماوس أولاً', 'error');
        return;
    }
    logControlActivity('نقر بزر الماوس الأيسر');
}

function rightClick() {
    if (!isMouseEnabled) {
        showNotification('يجب تفعيل التحكم في الماوس أولاً', 'error');
        return;
    }
    logControlActivity('نقر بزر الماوس الأيمن');
}

function updateMouseSpeed() {
    const speed = document.getElementById('mouseSpeed').value;
    const speeds = {
        1: 'بطيئة جداً',
        2: 'بطيئة',
        3: 'متوسطة بطيئة',
        4: 'متوسطة',
        5: 'متوسطة سريعة',
        6: 'سريعة',
        7: 'سريعة جداً',
        8: 'فائقة',
        9: 'فائقة جداً',
        10: 'أقصى سرعة'
    };
    
    document.getElementById('speedValue').textContent = speeds[speed];
    logControlActivity(`تغيير سرعة الماوس إلى: ${speeds[speed]}`);
}

function enableKeyboardControl() {
    isKeyboardEnabled = true;
    logControlActivity('تفعيل التحكم في لوحة المفاتيح');
    showNotification('تم تفعيل التحكم في لوحة المفاتيح', 'success');
}

function disableKeyboardControl() {
    isKeyboardEnabled = false;
    logControlActivity('إلغاء التحكم في لوحة المفاتيح');
    showNotification('تم إلغاء التحكم في لوحة المفاتيح', 'warning');
}

function startKeylogger() {
    if (!isKeyboardEnabled) {
        showNotification('يجب تفعيل التحكم في لوحة المفاتيح أولاً', 'error');
        return;
    }
    
    isKeyloggerRunning = true;
    logControlActivity('بدء تسجيل ضغطات المفاتيح');
    showNotification('بدأ تسجيل المفاتيح', 'success');
    
    // Simulate keylogging
    keyloggerInterval = setInterval(() => {
        simulateKeystrokes();
    }, 3000);
}

function stopKeylogger() {
    isKeyloggerRunning = false;
    clearInterval(keyloggerInterval);
    logControlActivity('إيقاف تسجيل ضغطات المفاتيح');
    showNotification('تم إيقاف تسجيل المفاتيح', 'warning');
}

function simulateKeystrokes() {
    const keys = [
        'مسافة', 'Enter', 'Shift', 'Ctrl', 'Alt',
        'A', 'B', 'C', 'D', 'E', 'F', '1', '2', '3'
    ];
    
    const randomKey = keys[Math.floor(Math.random() * keys.length)];
    const logEntry = document.createElement('div');
    logEntry.textContent = `ضغط على: ${randomKey}`;
    logEntry.className = 'keystroke-entry';
    
    const logContainer = document.getElementById('keystrokesLog');
    logContainer.insertBefore(logEntry, logContainer.firstChild);
    
    // Keep only last 5 entries
    if (logContainer.children.length > 5) {
        logContainer.removeChild(logContainer.lastChild);
    }
}

function browseFiles() {
    logControlActivity('فتح مستعرض الملفات');
    showNotification('جاري تحميل الملفات...', 'warning');
}

function uploadFile() {
    logControlActivity('بدء رفع ملف إلى الجهاز البعيد');
    showNotification('اختر الملف للرفع', 'info');
}

function downloadFile() {
    logControlActivity('بدء تحميل ملف من الجهاز البعيد');
    showNotification('جاري تحميل الملف...', 'warning');
}

function executeCommand() {
    const command = document.getElementById('systemCommand').value;
    if (!command) {
        showNotification('يرجى إدخال أمر', 'error');
        return;
    }
    
    logControlActivity(`تنفيذ الأمر: ${command}`);
    showNotification('جاري تنفيذ الأمر...', 'warning');
    
    // Simulate command execution
    setTimeout(() => {
        const responses = [
            'تم التنفيذ بنجاح',
            'لا توجد صلاحيات كافية',
            'الأمر غير معروف',
            'تمت العملية بدون أخطاء',
            'فشل في التنفيذ - تحقق من الصيغة'
        ];
        
        const randomResponse = responses[Math.floor(Math.random() * responses.length)];
        
        const outputEntry = document.createElement('div');
        outputEntry.innerHTML = `<strong>${command}</strong> → ${randomResponse}`;
        outputEntry.className = 'command-output-entry';
        
        document.getElementById('commandOutput').innerHTML = '';
        document.getElementById('commandOutput').appendChild(outputEntry);
        
        logControlActivity(`نتيجة الأمر: ${randomResponse}`);
    }, 1000);
}

function clearCommand() {
    document.getElementById('systemCommand').value = '';
    document.getElementById('commandOutput').innerHTML = '<div>أدخل أمراً لرؤية النتيجة هنا</div>';
}

function logControlActivity(message) {
    const logContainer = document.getElementById('controlLog');
    const logEntry = document.createElement('div');
    const timestamp = new Date().toLocaleTimeString();
    
    let className = 'log-entry';
    if (message.includes('تفعيل') || message.includes('بدء')) {
        className += ' success';
    } else if (message.includes('إلغاء') || message.includes('إيقاف')) {
        className += ' warning';
    } else if (message.includes('خطأ') || message.includes('فشل')) {
        className += ' error';
    }
    
    logEntry.className = className;
    logEntry.innerHTML = `<strong>[${timestamp}]</strong> ${message}`;
    
    logContainer.appendChild(logEntry);
    logContainer.scrollTop = logContainer.scrollHeight;
}