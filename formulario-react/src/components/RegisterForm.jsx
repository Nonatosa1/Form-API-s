// src/components/RegisterForm.jsx
// Este es el componente "inteligente" o contenedor.
// Aquí vive el STATE del formulario y toda la lógica.
// Los inputs son tontos (FormField), pero este componente orquesta todo.

import { useState } from "react";
import FormField from "./FormField";

// El endpoint que la práctica nos pide consumir
const API_URL = "https://masksoft.com.mx/register";

// Definimos el estado inicial fuera del componente para poder reutilizarlo
// tanto al montar el componente como cuando el usuario presione "Limpiar".
const INITIAL_FORM_STATE = {
  name: "",
  lastName: "",
  email: "",
  account: "",
  avg: "",
  country: "",
};

function RegisterForm() {
  // --- STATE ---
  // 'formData' guarda los valores actuales de cada input.
  // Cada vez que llamamos a setFormData, React re-renderiza el componente
  // y los inputs muestran el valor actualizado.
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);

  // 'errors' guarda los mensajes de validación por campo.
  const [errors, setErrors] = useState({});

  // 'status' nos sirve para mostrar feedback visual al usuario:
  // "idle" (reposo), "loading" (enviando), "success" (éxito), "error" (falló).
  const [status, setStatus] = useState("idle");

  // 'serverMessage' guarda el mensaje que devuelve el servidor para mostrarlo.
  const [serverMessage, setServerMessage] = useState("");

  // --- HANDLERS ---

  // Esta función se ejecuta cada vez que el usuario escribe en CUALQUIER input.
  // Gracias al atributo 'name' de cada input, sabemos qué campo actualizar.
  // El patrón [name]: value es JS moderno: usa el valor de 'name' como llave.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Si el usuario empieza a corregir un campo con error, limpiamos ese error
    // para no molestarlo con el mensaje rojo mientras escribe.
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // Validamos todos los campos. Devuelve un objeto de errores.
  // Si el objeto está vacío, significa que el formulario es válido.
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!formData.lastName.trim()) newErrors.lastName = "Los apellidos son obligatorios";

    if (!formData.email.trim()) {
      newErrors.email = "El correo es obligatorio";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      // Una expresión regular básica para verificar formato de email
      newErrors.email = "El correo no tiene un formato válido";
    }

    if (!formData.account.trim()) {
      newErrors.account = "El número de cuenta es obligatorio";
    } else if (!/^\d+$/.test(formData.account)) {
      newErrors.account = "El número de cuenta solo debe contener dígitos";
    }

    if (!formData.avg.toString().trim()) {
      newErrors.avg = "El promedio es obligatorio";
    } else if (isNaN(formData.avg) || formData.avg < 0 || formData.avg > 10) {
      newErrors.avg = "El promedio debe ser un número entre 0 y 10";
    }

    if (!formData.country.trim()) newErrors.country = "El país es obligatorio";

    return newErrors;
  };

  // Limpia el formulario regresando todo al estado inicial.
  const handleClear = () => {
    setFormData(INITIAL_FORM_STATE);
    setErrors({});
    setStatus("idle");
    setServerMessage("");
  };

  // Maneja el envío al servidor.
  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que el navegador recargue la página

    // Primero validamos. Si hay errores, los mostramos y nos detenemos.
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    setServerMessage("");

    try {
      // El ejemplo de Postman muestra que el servicio espera form-data,
      // NO JSON. Por eso usamos FormData en lugar de JSON.stringify.
      // FormData es el equivalente nativo de JS al "form-data" de Postman.
      const body = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        body.append(key, value);
      });

      const response = await fetch(API_URL, {
        method: "POST",
        body, // No agregamos Content-Type: el navegador lo pone automáticamente con FormData
      });

      console.log(response.body);

      const data = await response.json();

      if (response.ok && data.status === "success") {
        setStatus("success");
        setServerMessage(data.message || "Datos guardados correctamente");
        setFormData(INITIAL_FORM_STATE); // Limpiamos al guardar exitosamente
      } else {
        setStatus("error");
        setServerMessage(data.message || "Ocurrió un error al guardar");
      }
    } catch (err) {
      // Aquí caemos si hay un problema de red o el servidor no responde
      setStatus("error");
      setServerMessage("No se pudo conectar con el servidor: " + err.message);
    }
  };

  // --- RENDER ---
  return (
    <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-8 my-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Registro de alumno</h1>
      <p className="text-sm text-gray-500 mb-6">
        Completa todos los campos para registrar la información.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Cada FormField recibe sus props desde aquí.
            Fíjate cómo el mismo componente sirve para todos los campos. */}
        <FormField
          label="Nombre(s)"
          name="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <FormField
          label="Apellidos"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          error={errors.lastName}
        />

        <FormField
          label="Correo electrónico"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <FormField
          label="Número de cuenta"
          name="account"
          value={formData.account}
          onChange={handleChange}
          error={errors.account}
        />

        <FormField
          label="Promedio"
          name="avg"
          type="number"
          value={formData.avg}
          onChange={handleChange}
          error={errors.avg}
        />

        <FormField
          label="País"
          name="country"
          value={formData.country}
          onChange={handleChange}
          error={errors.country}
        />

        {/* Botones de acción */}
        <div className="flex gap-3 mt-6">
          <button
            type="submit"
            disabled={status === "loading"}
            className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300
                       text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            {status === "loading" ? "Guardando..." : "Guardar"}
          </button>

          <button
            type="button"
            onClick={handleClear}
            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800
                       font-semibold py-2 px-4 rounded-lg transition"
          >
            Limpiar
          </button>
        </div>

        {/* Mensaje de retroalimentación: solo aparece tras enviar */}
        {serverMessage && (
          <div
            className={`mt-4 p-3 rounded-lg text-sm ${
              status === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
            }`}
          >
            {serverMessage}
          </div>
        )}
      </form>
    </div>
  );
}

export default RegisterForm;
