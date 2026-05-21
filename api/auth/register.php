<?php
require __DIR__ . '/../../bootstrap/init.php';
$b = json_body();
$username = trim($b['username'] ?? '');
$password = strval($b['password'] ?? '');
if ($username === '' || $password === '') { http_response_code(400); echo json_encode(['error'=>'username and password required']); exit; }
$stmt = $mysqli->prepare('SELECT id FROM users WHERE username=?');
$stmt->bind_param('s', $username); $stmt->execute(); $stmt->store_result();
if ($stmt->num_rows > 0) { http_response_code(409); echo json_encode(['error'=>'username taken']); exit; }
$stmt->close();
$hash = password_hash($password, PASSWORD_BCRYPT);
$stmt = $mysqli->prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)');
$stmt->bind_param('ss', $username, $hash);
if (!$stmt->execute()) { http_response_code(500); echo json_encode(['error'=>'failed to register']); exit; }
// Use $mysqli->insert_id (not the statement) to get the last inserted id
$_SESSION['uid'] = intval($mysqli->insert_id);
echo json_encode(['ok'=>true,'userId'=>$_SESSION['uid']]);
