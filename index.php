<?php
declare(strict_types=1);
session_start();
if (empty($_SESSION['csrf_token'])) $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
$csrf = htmlspecialchars($_SESSION['csrf_token'], ENT_QUOTES, 'UTF-8');
?>
<!doctype html><html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#071426"><meta name="description" content="TSP secure account portal">
<title>TSP | Secure Access</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/app.css"></head><body>
<div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
<header class="topbar"><a class="brand" href="index.php"><span class="brand-mark">T</span><span><b>TSP</b><small>VILLAGE TELECOM SURVEY</small></span></a><div class="top-status"><span class="status-dot"></span> SECURE ACCESS PORTAL</div></header>
<main class="shell"><section class="intro"><div class="eyebrow"><span></span> CONNECTIVITY INTELLIGENCE PLATFORM</div><h1>Your village.<br><em>Connected.</em></h1><p>A unified platform for household connectivity information, telecom access and community insights.</p><div class="trust-row"><span>◈ Household-first</span><span>◈ Privacy-conscious</span><span>◈ Verified accounts</span></div><div class="orbit-art" aria-hidden="true"><div class="orbit orbit-a"></div><div class="orbit orbit-b"></div><div class="orbit-core">TSP</div><i class="satellite satellite-a"></i><i class="satellite satellite-b"></i></div></section>
<section class="auth-card"><div class="card-head"><div class="eyebrow">MEMBER PORTAL</div><h2 id="formTitle">Welcome back</h2><p id="formSubtitle">Sign in to continue to your TSP account.</p></div>
<div class="tabs" role="tablist"><button class="tab active" type="button" data-mode="login" role="tab" aria-selected="true">Sign in</button><button class="tab" type="button" data-mode="signup" role="tab" aria-selected="false">Create account</button></div>
<form id="authForm" action="auth.php" method="post" novalidate><input type="hidden" name="csrf_token" value="<?= $csrf ?>"><input type="hidden" name="action" id="formAction" value="login">
<div class="field"><label for="mobile">Mobile number</label><div class="input-wrap"><span class="input-icon">⌁</span><input id="mobile" name="mobile" type="tel" inputmode="tel" autocomplete="tel" placeholder="+91 00000 00000" maxlength="16" required></div><small>Use the mobile number registered with your account.</small></div>
<div class="field"><label for="email">Email address</label><div class="input-wrap"><span class="input-icon">✉</span><input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" maxlength="254" required></div></div>
<div class="field"><label for="password">Password</label><div class="input-wrap"><span class="input-icon">⌑</span><input id="password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" minlength="9" maxlength="128" required><button class="show-password" type="button">Show</button></div><div class="password-rules" id="passwordRules" hidden><span data-rule="length">At least 9 characters</span><span data-rule="upper">1 uppercase letter</span><span data-rule="lower">1 lowercase letter</span><span data-rule="special">1 special character</span></div></div>
<div class="field" id="confirmField" hidden><label for="confirmPassword">Confirm password</label><div class="input-wrap"><span class="input-icon">⌑</span><input id="confirmPassword" name="confirm_password" type="password" autocomplete="new-password" placeholder="Re-enter password" minlength="9" maxlength="128"></div></div>
<div class="form-message" id="formMessage" role="status" aria-live="polite"></div><button class="submit-btn" type="submit"><span id="submitText">Sign in securely</span><span>↗</span></button></form>
<div class="card-foot"><span class="lock-icon">▣</span> HTTPS protection is required for deployment.</div></section></main>
<footer><span>© <?= date('Y') ?> TSP · Village Telecom Survey</span><span>Privacy-led community infrastructure</span></footer><script src="assets/js/app.js" defer></script></body></html>