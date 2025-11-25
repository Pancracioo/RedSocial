<?php
require 'config.php';
session_start();
$mensaje = '';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $usuario = trim($_POST['usuario']);
    $contraseña = $_POST['contraseña'];

    $stmt = $pdo->prepare("SELECT * FROM usuarios WHERE usuario = ?");
    $stmt->execute([$usuario]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user && password_verify($contraseña, $user['contraseña'])) {
        $_SESSION['usuario'] = $user['usuario'];

        // 🔹 Pantalla de bienvenida profesional con redirección
        echo "<!DOCTYPE html>
<html lang='es'>
<head>
<meta charset='UTF-8'>
<meta name='viewport' content='width=device-width, initial-scale=1.0'>
<title>Bienvenido - NetzaApp</title>
<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}
body {
    background: radial-gradient(circle at top left, #0f0f0f, #1a1a1a);
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    color: white;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
}
.welcome-container {
    text-align: center;
    animation: fadeIn 0.6s ease-out;
}
.logo-welcome {
    font-size: 72px;
    color: #ff3c3c;
    font-weight: 800;
    letter-spacing: 2px;
    margin-bottom: 10px;
    animation: scaleIn 0.5s ease-out;
}
.checkmark {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #ff3c3c, #cc0000);
    display: flex;
    justify-content: center;
    align-items: center;
    margin: 30px auto;
    animation: checkPop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 0 30px rgba(255, 60, 60, 0.5);
}
.checkmark svg {
    width: 50px;
    height: 50px;
    stroke: white;
    stroke-width: 3;
    stroke-dasharray: 100;
    stroke-dashoffset: 100;
    animation: drawCheck 0.5s 0.3s ease-out forwards;
}
h1 {
    font-size: 32px;
    font-weight: 700;
    margin-bottom: 15px;
    color: #ffffff;
    animation: slideUp 0.6s ease-out;
}
.username {
    color: #ff3c3c;
    font-weight: 800;
}
.subtitle {
    font-size: 18px;
    color: #aaa;
    margin-bottom: 30px;
    animation: slideUp 0.7s ease-out;
}
.loading-bar {
    width: 250px;
    height: 4px;
    background: #2a2a2a;
    border-radius: 10px;
    margin: 30px auto;
    overflow: hidden;
    position: relative;
}
.loading-progress {
    height: 100%;
    background: linear-gradient(90deg, #ff3c3c, #ff6666, #ff3c3c);
    background-size: 200% 100%;
    border-radius: 10px;
    animation: loadingBar 3s ease-out forwards;
}
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}
@keyframes scaleIn {
    from { transform: scale(0.5); opacity: 0; }
    to { transform: scale(1); opacity: 1; }
}
@keyframes slideUp {
    from { transform: translateY(20px); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
}
@keyframes checkPop {
    0% { transform: scale(0); }
    50% { transform: scale(1.1); }
    100% { transform: scale(1); }
}
@keyframes drawCheck {
    to { stroke-dashoffset: 0; }
}
@keyframes loadingBar {
    from { width: 0%; }
    to { width: 100%; }
}
</style>
</head>
<body>
<div class='welcome-container'>
    <div class='logo-welcome'>NA</div>
    
    <div class='checkmark'>
        <svg viewBox='0 0 52 52'>
            <polyline fill='none' points='14 27 22 35 38 19'/>
        </svg>
    </div>
    
    <h1>¡Bienvenido, <span class='username'>" . htmlspecialchars($user['usuario'], ENT_QUOTES, 'UTF-8') . "</span>!</h1>
    <p class='subtitle'>Acceso concedido a <strong>NetzaApp</strong></p>
    
    <div class='loading-bar'>
        <div class='loading-progress'></div>
    </div>
</div>
</body>
</html>";

        header("refresh:3;url=templatesaaaaaa/index.html");
        exit;
    } else {
        $mensaje = "❌ Usuario o contraseña incorrectos.";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Login - NetzaApp</title>
<style>
body {
    background: radial-gradient(circle at top left, #0f0f0f, #1a1a1a);
    font-family: 'Segoe UI', sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    color: #fff;
    margin: 0;
}
.form-container {
    background: #111;
    padding: 60px 45px;
    border-radius: 16px;
    width: 450px;
    box-shadow: 0 0 35px rgba(255, 0, 0, 0.25);
    text-align: center;
}
.logo {
    font-size: 40px;
    color: #ff3c3c;
    font-weight: 800;
    letter-spacing: 1px;
    margin-bottom: 5px;
}
.sub {
    font-size: 13px;
    color: #aaa;
    margin-bottom: 30px;
}
h2 {
    color: #fff;
    font-size: 26px;
    margin-bottom: 25px;
}
input {
    width: 100%;
    padding: 15px;
    margin: 12px 0;
    border: none;
    border-radius: 10px;
    background: #1a1a1a;
    color: white;
    font-size: 16px;
    transition: 0.3s;
}
input:focus {
    outline: 2px solid #ff3c3c;
    background: #202020;
}
button {
    background: linear-gradient(90deg, #ff3c3c, #cc0000);
    border: none;
    padding: 14px;
    border-radius: 10px;
    width: 100%;
    color: white;
    font-weight: bold;
    font-size: 18px;
    cursor: pointer;
    transition: 0.3s;
}
button:hover {
    background: linear-gradient(90deg, #ff5555, #ff1e1e);
}
p {
    margin-top: 25px;
    font-size: 15px;
}
a {
    color: #ff3c3c;
    text-decoration: none;
}
a:hover {
    text-decoration: underline;
}
.mensaje {
    margin-bottom: 15px;
    color: #ff6666;
}
</style>
</head>
<body>
<div class="form-container">
    <div class="logo">NA</div>
    <div class="sub">NETZA APPS</div>
    <h2>Iniciar sesión</h2>
    <?php if($mensaje): ?><p class="mensaje"><?= $mensaje ?></p><?php endif; ?>
    <form method="POST">
        <input type="text" name="usuario" placeholder="Nombre de usuario" required>
        <input type="password" name="contraseña" placeholder="Contraseña" required>
        <button type="submit">Entrar</button>
    </form>
    <p>¿No tienes cuenta? <a href="registro.php">Regístrate</a></p>
</div>
</body>
</html>