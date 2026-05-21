<?php
require __DIR__ . '/../../bootstrap/init.php';
require_user();
$uid = current_user_id();
$b = json_body();
$amount = intval($b['amount'] ?? 0);
if ($amount <= 0) { http_response_code(400); echo json_encode(['error'=>'amount > 0 required']); exit; }
$stmt = $mysqli->prepare('SELECT unclaimed_points FROM users WHERE id=?');
$stmt->bind_param('i', $uid); $stmt->execute(); $res=$stmt->get_result(); $row=$res->fetch_assoc();
if (!$row || $row['unclaimed_points'] < $amount) { http_response_code(400); echo json_encode(['error'=>'insufficient unclaimed']); exit; }
$stmt = $mysqli->prepare('UPDATE users SET unclaimed_points=unclaimed_points-?, points_balance=points_balance+? WHERE id=?');
$stmt->bind_param('iii', $amount, $amount, $uid); $stmt->execute();
echo json_encode(['ok'=>true,'claimed'=>$amount]);
