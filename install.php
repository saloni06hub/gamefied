<?php
// One-click installer for STEM Quest (XAMPP / MariaDB on port 3307)
// - Creates database, tables, and seeds initial curriculum
// - Safe to re-run: schema is idempotent; seed runs only if empty

ini_set('display_errors', '1');
error_reporting(E_ALL);

header('Content-Type: text/html; charset=utf-8');

$config = require __DIR__ . '/config/app.php';

$host = $config['db']['host'] ?? '127.0.0.1';
$port = $config['db']['port'] ?? 3307;
$user = $config['db']['user'] ?? 'root';
$pass = $config['db']['pass'] ?? '';
$dbName = $config['db']['name'] ?? 'stem_quest';
$charset = $config['db']['charset'] ?? 'utf8mb4';

function out($msg){ echo '<div style="font-family:Inter,Segoe UI,Arial; margin:6px 0;">'.$msg.'</div>'; }
function ok($msg){ out('<span style="color:#16a34a">✔</span> '.$msg); }
function warn($msg){ out('<span style="color:#d97706">⚠</span> '.$msg); }
function err($msg){ out('<span style="color:#dc2626">✖</span> '.$msg); }

function open_server_connection($host,$user,$pass,$port,$charset){
  $mysqli = @new mysqli($host,$user,$pass,'',$port);
  if($mysqli->connect_errno){
    throw new Exception('DB connection failed (server): '.$mysqli->connect_error);
  }
  $mysqli->set_charset($charset);
  return $mysqli;
}

function open_db_connection($host,$user,$pass,$port,$db,$charset){
  $mysqli = @new mysqli($host,$user,$pass,$db,$port);
  if($mysqli->connect_errno){
    throw new Exception('DB connection failed ('.$db.'): '.$mysqli->connect_error);
  }
  $mysqli->set_charset($charset);
  return $mysqli;
}

function run_sql_file(mysqli $mysqli, string $path){
  if(!file_exists($path)) throw new Exception('SQL file not found: '.$path);
  $sql = file_get_contents($path);
  if($sql === false) throw new Exception('Failed to read SQL file: '.$path);
  if(!$mysqli->multi_query($sql)){
    throw new Exception('SQL error in '.$path.': '.$mysqli->error);
  }
  // flush results
  do { /* store to flush */ if ($res = $mysqli->store_result()) { $res->free(); } } while ($mysqli->more_results() && $mysqli->next_result());
}

echo '<div style="max-width:800px;margin:24px auto;padding:16px;border:1px solid #e5e7eb;border-radius:12px;background:#fff">';
echo '<h2 style="margin:0 0 12px; font-family:Inter,Segoe UI,Arial;">STEM Quest Installer</h2>';
echo '<div style="color:#6b7280; font-family:Inter,Segoe UI,Arial;">XAMPP / MariaDB (port '.$port.')</div><hr style="border:none;border-top:1px solid #e5e7eb;margin:12px 0" />';

try{
  ok('Connecting to MariaDB server…');
  $server = open_server_connection($host,$user,$pass,$port,$charset);

  // Create DB, tables, views
  ok('Applying schema (creating database and tables if needed)…');
  run_sql_file($server, __DIR__ . '/sql/schema.sql');

  // Check if seed is needed
  ok('Checking if seed data is needed…');
  $db = open_db_connection($host,$user,$pass,$port,$dbName,$charset);
  $hasRows = 0;
  if($res = $db->query('SELECT COUNT(*) AS c FROM chapters')){ $row=$res->fetch_assoc(); $hasRows = intval($row['c'] ?? 0); $res->free(); }
  if($hasRows > 0){
    warn('Chapters already present ('.$hasRows.'). Skipping seed to avoid duplicates.');
  } else {
    ok('Seeding curriculum (Math, Science, Technology)…');
    run_sql_file($db, __DIR__ . '/sql/seed_curriculum_math_science.sql');
  }

  // Small summary
  $summary = [
    'subjects' => 0,
    'chapters' => 0,
    'topics' => 0,
    'grades' => 0,
  ];
  if($res = $db->query('SELECT COUNT(*) AS c FROM subjects')){ $summary['subjects']=intval($res->fetch_assoc()['c']??0); $res->free(); }
  if($res = $db->query('SELECT COUNT(*) AS c FROM grades')){ $summary['grades']=intval($res->fetch_assoc()['c']??0); $res->free(); }
  if($res = $db->query('SELECT COUNT(*) AS c FROM chapters')){ $summary['chapters']=intval($res->fetch_assoc()['c']??0); $res->free(); }
  if($res = $db->query('SELECT COUNT(*) AS c FROM topics')){ $summary['topics']=intval($res->fetch_assoc()['c']??0); $res->free(); }

  echo '<div style="margin-top:12px;padding:12px;background:#f8fafc;border:1px solid #e5e7eb;border-radius:10px">';
  echo '<strong>Summary</strong><br/>';
  echo 'Subjects: '.$summary['subjects'].'<br/>';
  echo 'Grades: '.$summary['grades'].'<br/>';
  echo 'Chapters: '.$summary['chapters'].'<br/>';
  echo 'Topics: '.$summary['topics'].'<br/>';
  echo '</div>';

  echo '<hr style="border:none;border-top:1px solid #e5e7eb;margin:12px 0" />';
  ok('Installation complete.');
  echo '<div style="margin-top:8px; font-family:Inter,Segoe UI,Arial;">Next: <a href="chapters.html?subject=technology&grade=6">Open Technology • Class 6</a>, or choose other subjects/grades.</div>';

} catch(Throwable $e){
  err(htmlspecialchars($e->getMessage()));
  echo '<div style="margin-top:8px; color:#6b7280">Tip: Ensure MySQL in XAMPP is running on port '.$port.', and credentials match config/app.php (user: '.htmlspecialchars($user).').</div>';
}

echo '</div>';
?>
