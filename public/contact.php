<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
  exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) {
  $data = $_POST;
}

$cleanLine = static function (string $value): string {
  return trim(str_replace(["\r", "\n", "\0"], ' ', $value));
};

$name = $cleanLine((string) ($data['name'] ?? ''));
$email = $cleanLine((string) ($data['email'] ?? ''));
$phone = $cleanLine((string) ($data['phone'] ?? ''));
$company = $cleanLine((string) ($data['company'] ?? ''));
$service = $cleanLine((string) ($data['service'] ?? ''));
$projectType = $cleanLine((string) ($data['projectType'] ?? ''));
$festiveDiscount = $cleanLine((string) ($data['festiveDiscount'] ?? ''));
$estimatedTotal = $cleanLine((string) ($data['estimatedTotal'] ?? ''));
$notes = trim((string) ($data['notes'] ?? $data['message'] ?? ''));

$addons = $data['addons'] ?? [];
if (is_string($addons)) {
  $addons = array_filter(array_map('trim', explode(',', $addons)));
} elseif (!is_array($addons)) {
  $addons = [];
}

if ($name === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
  http_response_code(400);
  echo json_encode(['ok' => false, 'error' => 'Please enter a valid name and email address.']);
  exit;
}

$to = 'info@efritindigital.co.uk';
$subject = $projectType !== ''
  ? "Quote request: {$projectType}" . ($estimatedTotal !== '' ? " ({$estimatedTotal})" : '')
  : "Project enquiry from {$name}";

$lines = [
  "Name: {$name}",
  "Email: {$email}",
];
if ($phone !== '') $lines[] = "Phone: {$phone}";
if ($company !== '') $lines[] = "Company / Website: {$company}";
if ($service !== '') $lines[] = "Service: {$service}";
if ($projectType !== '') $lines[] = "Project Type: {$projectType}";
if (count($addons) > 0) {
  $lines[] = "Add-ons:";
  foreach ($addons as $addon) {
    $lines[] = "  - " . $cleanLine((string) $addon);
  }
}
if ($festiveDiscount !== '') $lines[] = "Festive Discount: {$festiveDiscount}";
if ($estimatedTotal !== '') $lines[] = "Estimated Total: {$estimatedTotal}";
if ($notes !== '') $lines[] = "\nNotes / Message:\n{$notes}";

$body = implode("\n", $lines);
$headers = [
  'MIME-Version: 1.0',
  'Content-Type: text/plain; charset=UTF-8',
  "From: Efritin Digital Website <no-reply@efritindigital.co.uk>",
  "Reply-To: {$name} <{$email}>",
];

$sent = @mail($to, $subject, $body, implode("\r\n", $headers));
if (!$sent) {
  http_response_code(500);
  echo json_encode(['ok' => false, 'error' => 'Unable to send email from server.']);
  exit;
}

echo json_encode(['ok' => true]);
