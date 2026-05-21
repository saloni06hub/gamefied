<?php
require __DIR__ . '/../bootstrap/init.php';
header('Content-Type: application/json; charset=utf-8');

$ok = true; $errors = [];

// Check DB connection
try {
  $mysqli->query('SELECT 1');
} catch (Throwable $e) {
  $ok = false; $errors[] = 'DB query failed: '.$e->getMessage();
}

// Check required tables exist
$tables = ['users','subjects','grades','chapters','topics'];
$missing = [];
foreach($tables as $t){
  $res = $mysqli->query("SHOW TABLES LIKE '".$mysqli->real_escape_string($t)."'");
  if(!$res || $res->num_rows === 0){ $missing[] = $t; }
}

echo json_encode([
  'ok' => $ok && empty($missing),
  'db_host' => (require __DIR__ . '/../config/app.php')['db']['host'] ?? 'unknown',
  'db_port' => (require __DIR__ . '/../config/app.php')['db']['port'] ?? null,
  'missing_tables' => $missing,
  'errors' => $errors,
]);
