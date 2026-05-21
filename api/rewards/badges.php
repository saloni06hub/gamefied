<?php
require __DIR__ . '/../../bootstrap/init.php';
$res = $mysqli->query('SELECT id, key_slug AS slug, name, description, points_awarded FROM badges ORDER BY id');
echo json_encode($res ? $res->fetch_all(MYSQLI_ASSOC) : []);
