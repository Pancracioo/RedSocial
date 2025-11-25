<?php
require 'config.php';
$mensaje = '';

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $usuario = trim($_POST['usuario']);
    $contraseña = $_POST['contraseña'];
    $confirmar = $_POST['confirmar'];

    if ($contraseña === $confirmar) {
        $hash = password_hash($contraseña, PASSWORD_DEFAULT);
        $stmt = $pdo->prepare("INSERT INTO usuarios (usuario, contraseña) VALUES (?, ?)");
        try {
            $stmt->execute([$usuario, $hash]);
            $mensaje = "✅ Registro exitoso. Ya puedes iniciar sesión.";
        } catch (PDOException $e) {
            $mensaje = "⚠️ Error: el usuario ya existe.";
        }
    } else {
        $mensaje = "❌ Las contraseñas no coinciden.";
    }
}
?>
<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<title>Registro - NetzaApp</title>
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
    <h2>Crear cuenta</h2>
    <?php if($mensaje): ?><p class="mensaje"><?= $mensaje ?></p><?php endif; ?>
    <form method="POST">
        <input type="text" name="usuario" placeholder="Nombre de usuario" required>
        <input type="password" name="contraseña" placeholder="Contraseña" required>
        <input type="password" name="confirmar" placeholder="Confirmar contraseña" required>
        <button type="submit">Registrarse</button>
    </form>
    <p>¿Ya tienes cuenta? <a href="login.php">Inicia sesión</a></p>
</div>
</body>
</html>
