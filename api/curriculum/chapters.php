<?php
require __DIR__ . '/../../bootstrap/init.php';
$subject = $_GET['subject'] ?? '';
$grade = intval($_GET['grade'] ?? 0);
$sql = "SELECT c.id, c.title, c.order_index
          FROM chapters c
          JOIN subjects s ON s.id=c.subject_id
         WHERE s.key_slug=? AND c.grade_level=?
      ORDER BY c.order_index, c.id";
$stmt = $mysqli->prepare($sql);
$stmt->bind_param('si', $subject, $grade);
$stmt->execute();
$res = $stmt->get_result();
echo json_encode($res ? $res->fetch_all(MYSQLI_ASSOC) : []);
