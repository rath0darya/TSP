<?php
declare(strict_types=1);
require __DIR__ . '/includes/bootstrap.php';
$uid=(int)($_SESSION['pending_user_id']??0); if(!$uid){header('Location: index.php');exit;}
$msg='';
if($_SERVER['REQUEST_METHOD']==='POST'){
 verify_csrf(); $code=trim((string)($_POST['otp']??''));
 if(!preg_match('/^[0-9]{6}$/',$code)) $msg='Enter the six-digit code.';
 else {
  $pdo=db(); $q=$pdo->prepare('SELECT id,otp_hash,expires_at,attempts FROM email_otps WHERE user_id=? ORDER BY id DESC LIMIT 1'); $q->execute([$uid]); $r=$q->fetch();
  if(!$r || (int)$r['attempts']>=5 || strtotime($r['expires_at'])<time() || !password_verify($code,$r['otp_hash'])) { if($r)$pdo->prepare('UPDATE email_otps SET attempts=attempts+1 WHERE id=?')->execute([$r['id']]); $msg='Code invalid or expired. Please restart signup if needed.'; }
  else { $pdo->beginTransaction(); $pdo->prepare('UPDATE users SET email_verified=1,verified_at=NOW() WHERE id=?')->execute([$uid]); $pdo->prepare('DELETE FROM email_otps WHERE user_id=?')->execute([$uid]); $pdo->commit(); session_regenerate_id(true); $_SESSION['user_id']=$uid; unset($_SESSION['pending_user_id']); header('Location: household/'); exit; }
 }
}
$csrf=htmlspecialchars($_SESSION['csrf_token'],ENT_QUOTES,'UTF-8');
?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Verify email | TSP</title><link rel="stylesheet" href="assets/css/app.css"></head><body class="verify-page"><main class="verify-card"><div class="brand-mark">T</div><div class="eyebrow">EMAIL VERIFICATION</div><h1>Check your inbox</h1><p>Enter the six-digit code sent to your email. It expires in 10 minutes.</p><?php if($msg):?><div class="server-message"><?=htmlspecialchars($msg,ENT_QUOTES,'UTF-8')?></div><?php endif;?><form method="post"><input type="hidden" name="csrf_token" value="<?=$csrf?>"><label for="otp">Verification code</label><input class="otp-input" id="otp" name="otp" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required><button class="submit-btn" type="submit">Verify email <span>↗</span></button></form><a class="back-link" href="index.php">Return to sign in</a></main></body></html>