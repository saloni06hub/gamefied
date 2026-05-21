<?php
require __DIR__ . '/../../bootstrap/init.php';
require_user();
$b = json_body();
$topicId = intval($b['topicId'] ?? 0);
$score = isset($b['score']) ? intval($b['score']) : null;
if ($topicId <= 0) { http_response_code(400); echo json_encode(['error'=>'topicId required']); exit; }
$uid = current_user_id();

// Ensure topic exists
$stmt = $mysqli->prepare('SELECT id FROM topics WHERE id=?');
$stmt->bind_param('i', $topicId); $stmt->execute(); $res=$stmt->get_result();
if (!$res->fetch_assoc()) { http_response_code(404); echo json_encode(['error'=>'topic not found']); exit; }

// Upsert progress
$stmt = $mysqli->prepare('SELECT id, status FROM user_topic_progress WHERE user_id=? AND topic_id=?');
$stmt->bind_param('ii', $uid, $topicId); $stmt->execute(); $res=$stmt->get_result(); $existing=$res->fetch_assoc();
if ($existing && $existing['status'] === 'completed') {
  echo json_encode(['ok'=>true,'alreadyCompleted'=>true]);
  exit;
}

if ($existing) {
  $stmt = $mysqli->prepare('UPDATE user_topic_progress SET status="completed", score=?, attempts=attempts+1, completed_at=NOW() WHERE id=?');
  $stmt->bind_param('ii', $score, $existing['id']);
  $stmt->execute();
} else {
  $stmt = $mysqli->prepare('INSERT INTO user_topic_progress (user_id, topic_id, status, score, attempts, completed_at) VALUES (?,?,?,?,?,NOW())');
  $status = 'completed';
  $attempts = 1;
  // user_id (i), topic_id (i), status (s), score (i), attempts (i)
  $scoreVal = $score; // allow null -> convert to int or null
  if ($scoreVal === null) { $scoreVal = 0; }
  $stmt->bind_param('iisii', $uid, $topicId, $status, $scoreVal, $attempts);
  $stmt->execute();
}

// Award base points (simple rule: 50 per topic) -> add ONLY to unclaimed first
$points = 50;
$stmt = $mysqli->prepare('UPDATE users SET unclaimed_points=unclaimed_points+? WHERE id=?');
$stmt->bind_param('ii', $points, $uid);
$stmt->execute();
$stmt = $mysqli->prepare('INSERT INTO points_ledger (user_id, source_type, source_id, delta) VALUES (?,?,?,?)');
$srcType='completion'; $srcId = 'topic:'.$topicId; $delta=$points;
$stmt->bind_param('issi', $uid, $srcType, $srcId, $delta);
$stmt->execute();

// Simple badge auto-award logic (examples): first_topic, five_topics, ten_topics
$awardedBadges = [];
$res = $mysqli->prepare('SELECT COUNT(*) AS c FROM user_topic_progress WHERE user_id=? AND status="completed"');
$res->bind_param('i', $uid); $res->execute(); $countRes = $res->get_result()->fetch_assoc();
$completedCount = intval($countRes['c'] ?? 0);

// Fetch existing user badge slugs
$existingBadgeSlugs = [];
$rb = $mysqli->prepare('SELECT b.key_slug FROM user_badges ub JOIN badges b ON b.id=ub.badge_id WHERE ub.user_id=?');
$rb->bind_param('i', $uid); $rb->execute(); $br = $rb->get_result();
while ($row = $br->fetch_assoc()) { $existingBadgeSlugs[$row['key_slug']] = true; }

$candidates = [
  ['slug' => 'first_topic', 'name' => 'First Step', 'desc' => 'Completed your first topic', 'threshold' => 1, 'points' => 20],
  ['slug' => 'five_topics', 'name' => 'On a Roll', 'desc' => 'Completed five topics', 'threshold' => 5, 'points' => 50],
  ['slug' => 'ten_topics', 'name' => 'Double Digits', 'desc' => 'Completed ten topics', 'threshold' => 10, 'points' => 100],
];

foreach ($candidates as $c) {
  if ($completedCount >= $c['threshold'] && empty($existingBadgeSlugs[$c['slug']])) {
    // ensure badge exists or create it
    $stmt = $mysqli->prepare('SELECT id FROM badges WHERE key_slug=?');
    $stmt->bind_param('s', $c['slug']); $stmt->execute(); $r=$stmt->get_result()->fetch_assoc();
    if ($r) { $badgeId = intval($r['id']); }
    else {
      $stmt = $mysqli->prepare('INSERT INTO badges (key_slug, name, description, points_awarded) VALUES (?,?,?,?)');
      $stmt->bind_param('sssi', $c['slug'], $c['name'], $c['desc'], $c['points']);
      $stmt->execute();
      // Use $mysqli->insert_id (not the statement) to get last insert id
      $badgeId = intval($mysqli->insert_id);
    }
    // assign badge
    $stmt = $mysqli->prepare('INSERT IGNORE INTO user_badges (user_id, badge_id) VALUES (?,?)');
    $stmt->bind_param('ii', $uid, $badgeId); $stmt->execute();
    // award badge points to unclaimed
    $stmt = $mysqli->prepare('UPDATE users SET unclaimed_points=unclaimed_points+? WHERE id=?');
    $stmt->bind_param('ii', $c['points'], $uid); $stmt->execute();
    // ledger
    $stmt = $mysqli->prepare('INSERT INTO points_ledger (user_id, source_type, source_id, delta) VALUES (?,?,?,?)');
    $srcTypeB='badge'; $srcIdB='badge:'.$c['slug']; $deltaB=$c['points'];
    $stmt->bind_param('issi', $uid, $srcTypeB, $srcIdB, $deltaB); $stmt->execute();
    $awardedBadges[] = $c['slug'];
  }
}

echo json_encode(['ok'=>true,'awarded_unclaimed'=>$points,'new_badges'=>$awardedBadges,'completed_count'=>$completedCount]);
