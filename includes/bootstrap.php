<?php
declare(strict_types=1);
if(session_status()!==PHP_SESSION_ACTIVE){ini_set('session.use_strict_mode','1');ini_set('session.cookie_httponly','1');ini_set('session.cookie_samesite','Lax');if(!empty($_SERVER['HTTPS'])&&$_SERVER['HTTPS']!=='off')ini_set('session.cookie_secure','1');session_start();}
header('X-Content-Type-Options: nosniff'); header('Referrer-Policy: strict-origin-when-cross-origin'); header('X-Frame-Options: DENY'); header('Permissions-Policy: camera=(),microphone=(),geolocation=()');
header("Content-Security-Policy: default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; img-src 'self' data:; form-action 'self'; frame-ancestors 'none'; base-uri 'self'");
$cfg=dirname(__DIR__).'/private-config.php'; if(is_file($cfg))require $cfg;
if(!defined('TSP_DB_HOST')||!defined('TSP_DB_NAME')||!defined('TSP_DB_USER')||!defined('TSP_DB_PASS')||!defined('TSP_MAIL_FROM')){http_response_code(503);exit('TSP setup incomplete. Configure private-config.php outside the public web directory.');}
function db():PDO{static $p=null;if($p instanceof PDO)return $p;$dsn='mysql:host='.TSP_DB_HOST.';dbname='.TSP_DB_NAME.';charset=utf8mb4';$p=new PDO($dsn,TSP_DB_USER,TSP_DB_PASS,[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION,PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC,PDO::ATTR_EMULATE_PREPARES=>false]);return $p;}
function verify_csrf():void{$s=(string)($_POST['csrf_token']??'');if(empty($_SESSION['csrf_token'])||!hash_equals($_SESSION['csrf_token'],$s)){http_response_code(419);exit('Security token expired. Reload and try again.');}}
function fail(string $m):never{$_SESSION['flash_error']=$m;header('Location: index.php');exit;}