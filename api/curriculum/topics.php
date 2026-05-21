<?php
require __DIR__ . '/../../bootstrap/init.php';
$chapterId = intval($_GET['chapterId'] ?? 0);
$stmt = $mysqli->prepare('SELECT id, slug, title, description, difficulty, order_index FROM topics WHERE chapter_id=? ORDER BY order_index, id');
$stmt->bind_param('i', $chapterId);
$stmt->execute();
$res = $stmt->get_result();
echo json_encode($res ? $res->fetch_all(MYSQLI_ASSOC) : []);
