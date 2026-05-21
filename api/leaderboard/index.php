<?php
require __DIR__ . '/../../bootstrap/init.php';
$period = ($_GET['period'] ?? 'all') === 'week' ? 'week' : 'all';
$sql = $period === 'week'
  ? "SELECT u.id, COALESCE(u.display_name,u.username) AS name, COALESCE(SUM(p.delta),0) AS score
       FROM users u
  LEFT JOIN points_ledger p ON p.user_id=u.id AND YEARWEEK(p.created_at,1)=YEARWEEK(CURDATE(),1)
   GROUP BY u.id ORDER BY score DESC LIMIT 100"
  : "SELECT u.id, COALESCE(u.display_name,u.username) AS name, COALESCE(SUM(p.delta),0) AS score
       FROM users u
  LEFT JOIN points_ledger p ON p.user_id=u.id
   GROUP BY u.id ORDER BY score DESC LIMIT 100";
$res = $mysqli->query($sql);
echo json_encode($res ? $res->fetch_all(MYSQLI_ASSOC) : []);
