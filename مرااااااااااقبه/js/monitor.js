// Monitor Variables
let isStreaming = false;
let isRecording = false;
let recordingStartTime;
let recordingInterval;
let streamInterval;

document.addEventListener('DOMContentLoaded', function() {
    initializeMonitor();
});

function initializeMonitor() {
    logMonitorActivity('تم تحميل نظام مراقبة الشاشة');
    logMonitorActivity('جاهز لبدء البث المباشر');
}

function startLiveScreen() {
    if (isStreaming) return;
    
    isStreaming = true;
    logMonitorActivity('بدء البث المباشر للشاشة');
    showNotification('تم بدء البث المباشر', 'success');
    
    // Update UI
    document.getElementById('streamStatus').textContent = 'نشط';
    document.getElementById('streamStatus').className = 'status-online';
    
    // Simulate screen updates
    streamInterval = setInterval(() => {
        updateScreenViewer();
        document.getElementById('lastScreenUpdate').textContent = new Date().toLocaleTimeString();
        
        // Simulate frame rate
        const frameRate = parseInt(document.getElementById('frameRate').value);
        document.getElementById('refreshRateInfo').textContent = `${frameRate} إطار/ثانية`;
    }, 1000 / parseInt(document.getElementById('frameRate').value));
}

function pauseScreen() {
    if (!isStreaming) return;
    
    clearInterval(streamInterval);
    logMonitorActivity('إيقاف البث مؤقتاً');
    showNotification('تم إيقاف البث مؤقتاً', 'warning');
    
    document.getElementById('streamStatus').textContent = 'مؤقت';
}

function stopScreen() {
    isStreaming = false;
    clearInterval(streamInterval);
    
    logMonitorActivity('إيقاف البث المباشر');
    showNotification('تم إيقاف البث', 'error');
    
    // Reset UI
    document.getElementById('streamStatus').textContent = 'متوقف';
    document.getElementById('streamStatus').className = 'status-offline';
    document.getElementById('refreshRateInfo').textContent = '0 إطار/ثانية';
}

function takeScreenshot() {
    logMonitorActivity('أخذ لقطة شاشة');
    showNotification('تم حفظ لقطة الشاشة', 'success');
    
    // Simulate screenshot
    setTimeout(() => {
        logMonitorActivity('لقطة الشاشة محفوظة في الأرشيف');
    }, 500);
}

function startRecording() {
    if (isRecording) return;
    
    isRecording = true;
    recordingStartTime = new Date();
    logMonitorActivity('بدء تسجيل الشاشة');
    showNotification('بدأ تسجيل الشاشة', 'success');
    
    // Update UI
    document.getElementById('startRecordBtn').disabled = true;
    document.getElementById('stopRecordBtn').disabled = false;
    document.getElementById('recordingStatus').textContent = 'نشط';
    document.getElementById('recordingStatus').className = 'status-online';
    
    // Start recording timer
    recordingInterval = setInterval(() => {
        updateRecordingTimer();
    }, 1000);
}

function stopRecording() {
    if (!isRecording) return;
    
    isRecording = false;
    clearInterval(recordingInterval);
    logMonitorActivity('إيقاف تسجيل الشاشة');
    showNotification('تم إيقاف التسجيل', 'warning');
    
    // Update UI
    document.getElementById('startRecordBtn').disabled = false;
    document.getElementById('stopRecordBtn').disabled = true;
    document.getElementById('recordingStatus').textContent = 'غير نشط';
    document.getElementById('recordingStatus').className = 'status-offline';
    document.getElementById('recordingTimer').textContent = '00:00:00';
    document.getElementById('fileSize').textContent = '0 MB';
}

function updateRecordingTimer() {
    const now = new Date();
    const diff = now - recordingStartTime;
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    
    document.getElementById('recordingTimer').textContent = 
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Simulate file size increase
    const fileSize = (diff / 1000 * 0.1).toFixed(1); // 0.1 MB per second
    document.getElementById('fileSize').textContent = `${fileSize} MB`;
}

function viewRecordings() {
    logMonitorActivity('فتح قائمة التسجيلات المحفوظة');
    showNotification('جاري تحميل التسجيلات...', 'warning');
}

function updateStreamQuality() {
    const quality = document.getElementById('streamQuality').value;
    const qualities = {
        low: 'منخفضة',
        medium: 'متوسطة',
        high: 'عالية'
    };
    
    document.getElementById('currentQuality').textContent = qualities[quality];
    logMonitorActivity(`تغيير جودة البث إلى: ${qualities[quality]}`);
}

function updateFrameRate() {
    const rate = document.getElementById('frameRate').value;
    logMonitorActivity(`تغيير معدل التحديث إلى: ${rate} إطار/ثانية`);
    
    if (isStreaming) {
        clearInterval(streamInterval);
        streamInterval = setInterval(() => {
            updateScreenViewer();
        }, 1000 / parseInt(rate));
    }
}

function updateStreamType() {
    const type = document.getElementById('streamType').value;
    const types = {
        fullscreen: 'شاشة كاملة',
        window: 'نافذة محددة',
        region: 'منطقة محددة'
    };
    
    logMonitorActivity(`تغيير نوع البث إلى: ${types[type]}`);
}

function updateRecordQuality() {
    const quality = document.getElementById('recordQuality').value;
    logMonitorActivity(`تغيير جودة التسجيل إلى: ${quality}`);
}

function updateScreenViewer() {
    const viewer = document.getElementById('screenViewer');
    const activities = [
        'جاري تحديث الشاشة...',
        'البث مستقر وجودة عالية',
        'جاري معالجة الإطارات',
        'الاتصال نشط - لا توجد مشاكل'
    ];
    
    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    if (viewer.querySelector('.screen-placeholder p:nth-child(3)')) {
        viewer.querySelector('.screen-placeholder p:nth-child(3)').textContent = randomActivity;
    }
}

function logMonitorActivity(message) {
    const logContainer = document.getElementById('monitorLog');
    const logEntry = document.createElement('div');
    const timestamp = new Date().toLocaleTimeString();
    
    let className = 'log-entry';
    if (message.includes('بدء') || message.includes('تم')) {
        className += ' success';
    } else if (message.includes('إيقاف') || message.includes('توقف')) {
        className += ' warning';
    }
    
    logEntry.className = className;
    logEntry.innerHTML = `<strong>[${timestamp}]</strong> ${message}`;
    
    logContainer.appendChild(logEntry);
    logContainer.scrollTop = logContainer.scrollHeight;
}