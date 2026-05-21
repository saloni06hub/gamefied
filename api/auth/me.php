<?php
require __DIR__ . '/../../bootstrap/init.php';

// Return null when not authenticated (frontend expects `{ user: null }`)
$uid = current_user_id();
if (!$uid) {
	http_response_code(200);
	echo json_encode(['user' => null]);
	exit;
}

// Prepare statement and guard against DB errors
$stmt = $mysqli->prepare('SELECT id, username, display_name, role, points_balance, unclaimed_points FROM users WHERE id = ? LIMIT 1');
if (!$stmt) {
	http_response_code(500);
	echo json_encode(['error' => 'db_prepare_failed']);
	exit;
}

$stmt->bind_param('i', $uid);
if (!$stmt->execute()) {
	http_response_code(500);
	echo json_encode(['error' => 'db_execute_failed']);
	exit;
}

$res = $stmt->get_result();
if (!$res) {
	http_response_code(500);
	echo json_encode(['error' => 'db_get_result_failed']);
	exit;
}

$user = $res->fetch_assoc();
if (!$user) {
	// Session may reference a non-existent user
	http_response_code(200);
	echo json_encode(['user' => null]);
	exit;
}

// Cast numeric fields to native types for predictable JSON
if (isset($user['id'])) { $user['id'] = intval($user['id']); }
if (isset($user['points_balance'])) { $user['points_balance'] = intval($user['points_balance']); }
if (isset($user['unclaimed_points'])) { $user['unclaimed_points'] = intval($user['unclaimed_points']); }

http_response_code(200);
echo json_encode(['user' => $user], JSON_UNESCAPED_UNICODE);
