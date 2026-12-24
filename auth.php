<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('Method not allowed'); }
verify_csrf();
$action = $_POST['action'] ?? '';
$mobile = preg_replace('/\s+/', '', trim((string)($_POST['mobile'] ?? '')));
$email = strtolower(trim((string)($_POST['email'] ?? '')));
$password = (string)($_POST['password'] ?? '');
if (!preg_match('/^\+?[0-9()-]{8,16}$/', $mobile)) fail('Enter a valid mobile number.');
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) fail('Enter a valid email address.');
if (strlen($password) > 128) fail('Password is too long.');
try {
 $pdo=db();
 if ($action==='signup') {
  if (strlen($password)<9 || !preg_match('/[A-Z]/',$password) || !preg_match('/[a-z]/',$password) || !preg_match('/[^A-Za-z0-9]/',$password)) fail('Password needs 9+ characters, uppercase, lowercase and a special character.');
  if (!hash_equals($password,(string)($_POST['confirm_password']??''))) fail('Passwords do not match.');
  $q=$pdo->prepare('SELECT id FROM users WHERE email=? OR mobile=? LIMIT 1'); $q->execute([$email,$mobile]);
  if ($q->fetch()) fail('An account with those details may already exist. Try signing in.');
  $otp=(string)random_int(100000,999999); $otpHash=password_hash($otp,PASSWORD_DEFAULT);
  $pwHash=password_hash($password,defined('PASSWORD_ARGON2ID')?PASSWORD_ARGON2ID:PASSWORD_DEFAULT);
  $expires=(new DateTimeImmutable('+10 minutes'))->format('Y-m-d H:i:s');
  $pdo->beginTransaction();
  $s=$pdo->prepare('INSERT INTO users (mobile,email,password_hash,email_verified,created_at) VALUES (?,?,?,0,NOW())'); $s->execute([$mobile,$email,$pwHash]); $uid=(int)$pdo->lastInsertId();
  $s=$pdo->prepare('INSERT INTO email_otps (user_id,otp_hash,expires_at,attempts,created_at) VALUES (?,?,?,0,NOW())'); $s->execute([$uid,$otpHash,$expires]); $pdo->commit();
  $sent=@mail($email,'Your TSP email verification code',"Your TSP verification code is: ".$otp."\n\nIt expires in 10 minutes. Do not share it.",'From: '.TSP_MAIL_FROM."\r\nContent-Type: text/plain; charset=UTF-8");
  if (!$sent) { $pdo->prepare('DELETE FROM users WHERE id=?')->execute([$uid]); fail('Email delivery is unavailable. Configure a supported authenticated email service before signup.'); }
  $_SESSION['pending_user_id']=$uid; header('Location: verify-email.php'); exit;
 }
 if ($action==='login') {
  $q=$pdo->prepare('SELECT id,password_hash,email_verified FROM users WHERE email=? AND mobile=? LIMIT 1'); $q->execute([$email,$mobile]); $u=$q->fetch();
  if (!$u || !password_verify($password,$u['password_hash'])) { usleep(350000); fail('The supplied sign-in details could not be verified.'); }
  if (!(int)$u['email_verified']) fail('Verify your email address before signing in.');
  session_regenerate_id(true); $_SESSION['user_id']=(int)$u['id']; header('Location: household/'); exit;
 }
 fail('Invalid request.');
} catch (Throwable $e) {
 if (isset($pdo) && $pdo->inTransaction()) $pdo->rollBack();
 error_log('TSP auth error: '.$e->getMessage()); fail('The request could not be completed. Please try again later.');
}