
<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
    exit(0);
}

class MonitorServer {
    private $connections = [];
    private $logFile = 'connections.log';
    
    public function __construct() {
        // Initialize log file
        if (!file_exists($this->logFile)) {
            file_put_contents($this->logFile, "=== 1‡01…61ƒ91†9 1ƒ91†81†91„91ƒ91†61„01„1 1ƒ91†81†91„21†61„71†9 ===\n");
        }
    }
    
    public function handleRequest() {
        $action = $_POST['action'] ?? $_GET['action'] ?? '';
        
        switch ($action) {
            case 'create_server':
                return $this->createServer();
            case 'connect':
                return $this->connectClient();
            case 'get_status':
                return $this->getStatus();
            case 'send_command':
                return $this->sendCommand();
            default:
                return $this->jsonResponse(['error' => '1ƒ71„41„91ƒ91ƒ3 1…81‡41„9 1†91…71„91‡21†5'], 400);
        }
    }
    
    private function createServer() {
        $port = $_POST['port'] ?? 8080;
        $code = $this->generateConnectionCode();
        
        $this->logActivity("1ƒ71‡01…21ƒ91ƒ3 1„61ƒ91„71†9 1„41„71‡41„7 1…71†81‡3 1ƒ91†81†91‡01†51„8: {$port}");
        $this->logActivity("1„91†91…0 1ƒ91†81ƒ91„21…31ƒ91†8 1ƒ91†81†91‡21†81„7: {$code}");
        
        return $this->jsonResponse([
            'success' => true,
            'code' => $code,
            'port' => $port,
            'message' => '1„21†9 1ƒ71‡01…21ƒ91ƒ3 1ƒ91†81„61ƒ91„71†9 1„01‡01„41ƒ91„5'
        ]);
    }
    
    private function connectClient() {
        $ip = $_POST['ip'] ?? '';
        $port = $_POST['port'] ?? 8080;
        $code = $_POST['code'] ?? '';
        
        if (empty($ip) || empty($code)) {
            return $this->jsonResponse(['error' => '1„01‡41ƒ91‡01ƒ91„2 1ƒ91„21…31ƒ91†8 1‡01ƒ91†61…31„1'], 400);
        }
        
        $connectionId = uniqid();
        $this->connections[$connectionId] = [
            'ip' => $ip,
            'port' => $port,
            'code' => $code,
            'connected_at' => date('Y-m-d H:i:s'),
            'last_activity' => time()
        ];
        
        $this->logActivity("1…71†91‡41†8 1†91„21…31†8: {$ip}:{$port} - 1ƒ91†81„91†91…0: {$code}");
        
        return $this->jsonResponse([
            'success' => true,
            'connection_id' => $connectionId,
            'message' => '1„21†9 1ƒ91†81ƒ91„21…31ƒ91†8 1„01‡01„41ƒ91„5'
        ]);
    }
    
    private function getStatus() {
        $connectionId = $_POST['connection_id'] ?? '';
        
        if (isset($this->connections[$connectionId])) {
            $connection = $this->connections[$connectionId];
            $connection['last_activity'] = time();
            
            return $this->jsonResponse([
                'success' => true,
                'status' => 'connected',
                'connection' => $connection,
                'active_connections' => count($this->connections)
            ]);
        }
        
        return $this->jsonResponse(['error' => '1ƒ91†81ƒ91„21…31ƒ91†8 1…81‡41„9 1†91‡21„41‡21„7'], 404);
    }
    
    private function sendCommand() {
        $connectionId = $_POST['connection_id'] ?? '';
        $command = $_POST['command'] ?? '';
        
        if (empty($connectionId) || empty($command)) {
            return $this->jsonResponse(['error' => '1„01‡41ƒ91‡01ƒ91„2ÃüÁî 1‡01ƒ91†61…31„1'], 400);
        }
        
        if (!isset($this->connections[$connectionId])) {
            return $this->jsonResponse(['error' => '1ƒ91†81ƒ91„21…31ƒ91†8 1…81‡41„9 1†91‡21„41‡21„7'], 404);
        }
        
        $this->logActivity("1ƒ71„91…11ƒ91†8ÃüÁî: {$command} 1ƒ71†81‡3 1ƒ91†81ƒ91„21…31ƒ91†8: {$connectionId}");
        
        // Simulate command execution
        $response = $this->executeCommand($command);
        
        return $this->jsonResponse([
            'success' => true,
            'command' => $command,
            'response' => $response,
            'executed_at' => date('Y-m-d H:i:s')
        ]);
    }
    
    private function executeCommand($command) {
        $responses = [
            'MOUSE_CONTROL_START' => '1„21†9 1„21†51…71‡41†8 1ƒ91†81„21„51†71†9 1†51‡4 1ƒ91†81†91ƒ91‡21…1',
            'KEYBOARD_CONTROL_START' => '1„21†9 1„21†51…71‡41†8 1ƒ91†81„21„51†71†9 1†51‡4 1†81‡21„51„1 1ƒ91†81†91†51ƒ91„21‡41„5',
            'SCREEN_CAPTURE_START' => '1„01„71ƒ3 1ƒ91†81„21†61ƒ91…5 1ƒ91†81…21ƒ91…21„1',
            'LOCATION_TRACK_START' => '1„01„71ƒ3 1„21„21„01…7 1ƒ91†81†91‡21†61…7',
            'KEYLOGGER_START' => '1„01„71ƒ3 1„21…11„41‡41†8 1†81‡21„51„1 1ƒ91†81†91†51ƒ91„21‡41„5'
        ];
        
        return $responses[$command] ?? '1„21†9 1„21‡01†51‡41„8 1ƒ91†81ƒ51†91„9 1„01‡01„41ƒ91„5';
    }
    
    private function generateConnectionCode() {
        return str_pad(mt_rand(0, 999999), 6, '0', STR_PAD_LEFT);
    }
    
    private function logActivity($message) {
        $timestamp = date('Y-m-d H:i:s');
        $logEntry = "[{$timestamp}] {$message}\n";
        file_put_contents($this->logFile, $logEntry, FILE_APPEND | LOCK_EX);
    }
    
    private function jsonResponse($data, $statusCode = 200) {
        http_response_code($statusCode);
        return json_encode($data, JSON_UNESCAPED_UNICODE);
    }
}

// Handle the request
$server = new MonitorServer();
echo $server->handleRequest();
?>




