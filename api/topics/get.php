<?php
require __DIR__ . '/../../bootstrap/init.php';
$id = intval($_GET['id'] ?? 0);
$sql = 'SELECT t.id, t.slug, t.title, t.description, t.difficulty, tc.explanation_html, tc.animation_json, tc.game_json
          FROM topics t
     LEFT JOIN topic_content tc ON tc.topic_id=t.id
         WHERE t.id=? LIMIT 1';
$stmt = $mysqli->prepare($sql);
$stmt->bind_param('i', $id);
$stmt->execute();
$res = $stmt->get_result();
echo json_encode(['topic' => $res->fetch_assoc()]);
