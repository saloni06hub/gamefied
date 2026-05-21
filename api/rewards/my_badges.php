<?php
require __DIR__ . '/../../bootstrap/init.php';
require_user();
$uid = current_user_id();
$sql = 'SELECT b.id, b.key_slug AS slug, b.name, b.description, b.points_awarded, ub.awarded_at
          FROM user_badges ub JOIN badges b ON b.id=ub.badge_id WHERE ub.user_id=? ORDER BY ub.awarded_at DESC';
$stmt = $mysqli->prepare($sql);
$stmt->bind_param('i', $uid); $stmt->execute(); $res=$stmt->get_result();
echo json_encode($res ? $res->fetch_all(MYSQLI_ASSOC) : []);
