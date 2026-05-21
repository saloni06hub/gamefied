<?php
function db_connect(array $cfg): mysqli {
  $mysqli = new mysqli(
    $cfg['db']['host'],
    $cfg['db']['user'],
    $cfg['db']['pass'],
    $cfg['db']['name'],
    $cfg['db']['port']
  );
  if ($mysqli->connect_errno) {
    http_response_code(500);
    header('Content-Type: application/json');
    echo json_encode(['error' => 'DB connection failed', 'code' => $mysqli->connect_errno]);
    exit;
  }
  $mysqli->set_charset($cfg['db']['charset'] ?? 'utf8mb4');
  return $mysqli;
}
