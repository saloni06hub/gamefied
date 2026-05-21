<?php
header('Content-Type: application/json; charset=utf-8');

$config = require __DIR__ . '/../config/app.php';
require_once __DIR__ . '/../config/db.php';

// Sessions
ini_set('session.cookie_httponly', '1');
session_name($config['session']['name']);
session_set_cookie_params($config['session']['lifetime']);
session_start();

// CORS (only if enabled)
if (!headers_sent() && !empty($config['cors']['enabled'])) {
  header('Access-Control-Allow-Origin: ' . $config['cors']['origin']);
  header('Access-Control-Allow-Credentials: true');
  header('Access-Control-Allow-Headers: Content-Type');
  header('Access-Control-Allow-Methods: GET,POST,OPTIONS');
  if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { exit; }
}

$mysqli = db_connect($config);

function json_body(): array {
  $raw = file_get_contents('php://input');
  $data = json_decode($raw, true);
  return is_array($data) ? $data : [];
}

function current_user_id(): ?int {
  return isset($_SESSION['uid']) ? intval($_SESSION['uid']) : null;
}

function require_user() {
  if (!current_user_id()) {
    http_response_code(401);
    echo json_encode(['error' => 'unauthorized']);
    exit;
  }
}
