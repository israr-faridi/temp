<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER["REQUEST_METHOD"] === "POST") {
  $name = $_POST["name"] ?? '';
  $email = $_POST["email"] ?? '';
  $phone = $_POST["phone"] ?? '';
  $service = $_POST["service"] ?? '';
  $genre = $_POST["genre"] ?? '';
  $desc = $_POST["message"] ?? '';
  
  $message = "";
  if (!empty($name)) {
    $message .= "Name: $name\n";
  }
  if (!empty($email)) {
    $message .= "Email: $email\n";
  }
  if (!empty($phone)) {
    $message .= "Phone: $phone\n";
  }
  if (!empty($service)) {
    $message .= "Service: $service\n";
  }
  if (!empty($genre)) {
    $message .= "Genre: $genre\n";
  }
  if (!empty($desc)) {
    $message .= "Message: $desc\n";
  }

  $to = "test@sourcecodetesting.com";
  $subject = "Test Email";
//   $message = "Name: $name\nEmail: $email\nPhone: $phone\nService: $service\nGenre: $genre\nMessage: $desc\n";

  $headers = "From: $email\r\n";
  $headers .= "Reply-To: $email\r\n";

  if (mail($to, $subject, $message, $headers)) {
    echo json_encode(["success" => true, "message" => "Email sent successfully!"]);
  } else {
    echo json_encode(["success" => false, "message" => "Failed to send email."]);
  }
  exit;
}
?>
