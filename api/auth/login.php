<?php
require __DIR__ . '/../../bootstrap/init.php';
$b = json_body();
$username = trim($b['username'] ?? '');
$password = strval($b['password'] ?? '');
if ($username === '' || $password === '') { http_response_code(400); echo json_encode(['error'=>'username and password required']); exit; }
$stmt = $mysqli->prepare('SELECT id, password_hash FROM users WHERE username=? LIMIT 1');
$stmt->bind_param('s', $username); $stmt->execute();
$res = $stmt->get_result(); $row = $res->fetch_assoc();
if (!$row || !password_verify($password, $row['password_hash'])) { http_response_code(401); echo json_encode(['error'=>'invalid credentials']); exit; }
$_SESSION['uid'] = intval($row['id']);
echo json_encode(['ok'=>true,'userId'=>$_SESSION['uid']]);
