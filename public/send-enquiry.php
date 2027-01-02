<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

// Same-origin safety (still allow direct server tests without Origin header)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedHosts = [
    'https://tharwaniparkglenkalyan.in',
    'https://www.tharwaniparkglenkalyan.in',
];
if ($origin !== '' && in_array($origin, $allowedHosts, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid request payload.']);
    exit;
}

// Quietly succeed if honeypot field is filled by a bot
if (!empty($data['botcheck'])) {
    echo json_encode(['success' => true]);
    exit;
}

$name = trim((string)($data['name'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$source = trim((string)($data['enquiry_for'] ?? 'Website Enquiry'));
$pageUrl = trim((string)($data['page_url'] ?? 'https://tharwaniparkglenkalyan.in/'));

if ($name === '' || $phone === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Full name and mobile number are required.']);
    exit;
}

// Load private SMTP password from outside public_html (never committed to GitHub)
$smtpHost = 'smtp.hostinger.com';
$smtpPort = 465;
$smtpUser = 'noreply@tharwaniparkglenkalyan.in';
$smtpPass = getenv('SMTP_PASS') ?: '';
$toEmail  = 'sales.proptycoon@gmail.com';

$configPaths = [
    dirname(__DIR__) . '/mail-config.php', // Preferred: 1 level above public_html (safe across Git deploys)
    __DIR__ . '/mail-config.php',          // Fallback: inside public_html (blocked by .htaccess)
];

foreach ($configPaths as $cfgPath) {
    if ($smtpPass === '' && is_file($cfgPath)) {
        $cfg = require $cfgPath;
        if (is_array($cfg)) {
            $smtpHost = (string)($cfg['smtp_host'] ?? $smtpHost);
            $smtpPort = (int)($cfg['smtp_port'] ?? $smtpPort);
            $smtpUser = (string)($cfg['smtp_user'] ?? $smtpUser);
            $smtpPass = (string)($cfg['smtp_pass'] ?? '');
            $toEmail  = (string)($cfg['to_email'] ?? $toEmail);
        }
    }
}

if ($smtpPass === '') {
    http_response_code(503);
    echo json_encode([
        'success' => false,
        'configured' => false,
        'message' => 'SMTP password not configured yet on server.',
    ]);
    exit;
}

// Sanitize single-line header values to prevent header injection
$clean = static fn(string $v): string => trim(preg_replace('/[\r\n]+/', ' ', $v) ?? '');

$subjectRaw = "New Enquiry: {$clean($source)} — Tharwani Parkglen";
$encodedSubject = '=?UTF-8?B?' . base64_encode($subjectRaw) . '?=';
$safeName = $clean($name);
$safePhone = $clean($phone);
$safeEmail = ($email !== '' && filter_var($email, FILTER_VALIDATE_EMAIL)) ? $clean($email) : '';
$safeSource = $clean($source);
$safeUrl = $clean($pageUrl);
$timestamp = gmdate('d M Y, h:i A', time() + 19800) . ' IST';

$htmlBody = '<!DOCTYPE html><html><body style="font-family:Arial,sans-serif;background:#f7faf7;padding:24px;color:#1b221e;">'
    . '<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #c6dacb;border-radius:12px;overflow:hidden;">'
    . '<div style="background:#2f6f46;color:#ffffff;padding:18px 24px;">'
    . '<h2 style="margin:0;font-size:18px;">New Lead — Tharwani Parkglen Kalyan</h2>'
    . '</div>'
    . '<div style="padding:22px 24px;font-size:14px;line-height:1.6;">'
    . '<table style="width:100%;border-collapse:collapse;">'
    . '<tr><td style="padding:8px 0;color:#4e5852;width:130px;"><strong>Name</strong></td><td style="padding:8px 0;">' . htmlspecialchars($safeName, ENT_QUOTES, 'UTF-8') . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#4e5852;"><strong>Mobile</strong></td><td style="padding:8px 0;"><a href="tel:' . htmlspecialchars($safePhone, ENT_QUOTES, 'UTF-8') . '" style="color:#2f6f46;font-weight:bold;">' . htmlspecialchars($safePhone, ENT_QUOTES, 'UTF-8') . '</a></td></tr>'
    . '<tr><td style="padding:8px 0;color:#4e5852;"><strong>Email</strong></td><td style="padding:8px 0;">' . htmlspecialchars($safeEmail !== '' ? $safeEmail : 'Not provided', ENT_QUOTES, 'UTF-8') . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#4e5852;"><strong>Enquiry For</strong></td><td style="padding:8px 0;">' . htmlspecialchars($safeSource, ENT_QUOTES, 'UTF-8') . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#4e5852;"><strong>Time</strong></td><td style="padding:8px 0;">' . htmlspecialchars($timestamp, ENT_QUOTES, 'UTF-8') . '</td></tr>'
    . '<tr><td style="padding:8px 0;color:#4e5852;"><strong>Page</strong></td><td style="padding:8px 0;">' . htmlspecialchars($safeUrl, ENT_QUOTES, 'UTF-8') . '</td></tr>'
    . '</table>'
    . '</div></div></body></html>';

// Minimal, reliable SSL SMTP client (no Composer/PHPMailer required)
function smtpRead($fp): string {
    $res = '';
    while ($line = fgets($fp, 515)) {
        $res .= $line;
        if (isset($line[3]) && $line[3] === ' ') break;
    }
    return $res;
}

function smtpCmd($fp, string $cmd, array $expectedCodes): bool {
    fwrite($fp, $cmd . "\r\n");
    $res = smtpRead($fp);
    $code = (int)substr($res, 0, 3);
    return in_array($code, $expectedCodes, true);
}

$fp = @stream_socket_client(
    "ssl://{$smtpHost}:{$smtpPort}",
    $errno,
    $errstr,
    15,
    STREAM_CLIENT_CONNECT
);

if (!$fp) {
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'Mail server connection failed.']);
    exit;
}

stream_set_timeout($fp, 15);
smtpRead($fp);

$ehloHost = 'tharwaniparkglenkalyan.in';
$ok = smtpCmd($fp, "EHLO {$ehloHost}", [250])
    && smtpCmd($fp, 'AUTH LOGIN', [334])
    && smtpCmd($fp, base64_encode($smtpUser), [334])
    && smtpCmd($fp, base64_encode($smtpPass), [235])
    && smtpCmd($fp, "MAIL FROM:<{$smtpUser}>", [250])
    && smtpCmd($fp, "RCPT TO:<{$toEmail}>", [250, 251])
    && smtpCmd($fp, 'DATA', [354]);

if (!$ok) {
    fclose($fp);
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'SMTP authentication or recipient error.']);
    exit;
}

$headers = [
    "From: Tharwani Parkglen Website <{$smtpUser}>",
    "To: <{$toEmail}>",
    "Subject: {$encodedSubject}",
    'MIME-Version: 1.0',
    'Content-Type: text/html; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
    'Date: ' . date('r'),
];
if ($safeEmail !== '') {
    $headers[] = "Reply-To: {$safeName} <{$safeEmail}>";
}

// Dot-stuff body per RFC 5321
$safeBody = preg_replace('/^\./m', '..', $htmlBody) ?? $htmlBody;
$message = implode("\r\n", $headers) . "\r\n\r\n" . $safeBody . "\r\n.";

$sent = smtpCmd($fp, $message, [250]);
smtpCmd($fp, 'QUIT', [221, 250]);
fclose($fp);

if (!$sent) {
    http_response_code(502);
    echo json_encode(['success' => false, 'message' => 'Could not deliver enquiry email.']);
    exit;
}

echo json_encode(['success' => true]);
