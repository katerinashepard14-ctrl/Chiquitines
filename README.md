# Chiquitines

## Administración

Con Node.js 22.13 o superior, instalá con npm ci y ejecutá npm run build.
Copiá .env.example a .env, configurá la contraseña inicial y ejecutá npm start.
Abrí http://localhost:3000/admin e ingresá como silvia. El panel pide cambiar la
contraseña inicial antes de editar. Podés quitar ADMIN_INITIAL_PASSWORD de .env
tras crear la base. SQLite carga el contenido actual automáticamente al iniciar.

Para editar el frontend con Vite, levantá npm start con PORT=3001 y conservá
PUBLIC_ORIGIN=http://localhost:3000. Ejecutá npm run dev y abrí /admin.html
para acceder al panel de desarrollo.

En Neticar, Docker Compose utiliza la red edge y el volumen data. Configurá
CHIQUITINES_ENV_FILE con la ruta del archivo de entorno de producción.
Caddy enruta chiquitines.neticar.com.ar al servicio chiquitines-web:3000.
Para respaldar el contenido y las fotos, usá la API de backup de SQLite sobre
/data/chiquitines.sqlite (el archivo usa WAL).

Al reiniciar, el seeder vuelve a publicar el contenido original. Las cuentas, las fotos
subidas y el historial se conservan. Los cambios que reemplaza el seeder aparecen
en el historial y se pueden recuperar desde el panel.
