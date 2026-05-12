# Formulario de Registro - React + Vite + Tailwind

## Descripción

La aplicación contiene un formulario con los siguientes campos: Nombre(s), Apellidos, Correo electrónico, Número de cuenta, Promedio y País. El formulario incluye dos botones, uno para limpiar todos los campos y otro para guardar la información, junto con validaciones que aseguran que ningún campo se envíe vacío y que el correo, el número de cuenta y el promedio tengan el formato correcto.

Los datos se envían mediante una petición `POST` con `form-data` al endpoint `https://masksoft.com.mx/register`.

## Tecnologías utilizadas

El proyecto está construido con React 18 y Vite como herramienta de build, usando Tailwind CSS v4 para los estilos y la API `fetch` nativa del navegador para consumir el servicio.

## Cómo ejecutar el proyecto en local

Clona el repositorio y entra a la carpeta del proyecto:

```bash
git clone https://github.com/TU-USUARIO/formulario-react.git
cd formulario-react
```

Instala las dependencias y levanta el servidor de desarrollo:

```bash
npm install
npm run dev
```

Después abre `http://localhost:5173` en tu navegador.

## Estructura del proyecto

Los archivos principales están dentro de `src/`. El archivo `App.jsx` actúa como contenedor raíz, mientras que dentro de `src/components/` se encuentra `FormField.jsx`, un componente reutilizable que demuestra el uso de props, y `RegisterForm.jsx`, el componente que contiene el state y la lógica de validación y envío.
