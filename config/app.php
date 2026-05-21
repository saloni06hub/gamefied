<?php
return [
  'db' => [
    'host' => '127.0.0.1',
    // Use XAMPP default MySQL port
    'port' => 3306,
    'user' => 'root',
    'pass' => '',
    'name' => 'stem_quest',
    'charset' => 'utf8mb4',
  ],
  'session' => [
    'name' => 'stemq_sid',
    'lifetime' => 60 * 60 * 24 * 7, // 7 days
  ],
  'cors' => [
    'enabled' => false, // same-origin recommended
    'origin' => 'http://localhost',
  ],
];
