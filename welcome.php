<?php
session_start();

// If user is not logged in, redirect to login
if (!isset($_SESSION['username'])) {
    header("Location: login.html?error=Please log in first");
    exit();
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Welcome</title>
  <style>
    body { font-family: Arial; padding: 20px; }
    .welcome { color: green; font-size: 20px; }
    .logout { margin-top: 20px; }
  </style>
</head>
<body>
  <div class="welcome">
    Welcome, <?php echo htmlspecialchars($_SESSION['username']); ?>! 
  </div>

  <div class="logout">
    <a href="logout.php">Logout</a>
  </div>
</body>
</html>