// src/components/FormField.jsx
// Este es un componente "tonto" o de presentación: no tiene state propio.
// Recibe TODO lo que necesita a través de props desde el componente padre.
// Esto lo hace súper reutilizable: el mismo componente sirve para "Nombre",
// "Email", "País", etc. Solo cambian las props que le pasamos.

function FormField({ label, name, type = "text", value, onChange, error }) {
  // Desestructuramos las props directamente en los parámetros.
  // 'type = "text"' significa que si no se pasa esa prop, será "text" por defecto.

  return (
    <div className="mb-4">
      {/* La etiqueta visible del campo */}
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-700 mb-1"
      >
        {label}
      </label>

      {/* El input controlado: su valor SIEMPRE viene del state del padre */}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 transition
          ${error
            ? "border-red-500 focus:ring-red-300"
            : "border-gray-300 focus:ring-blue-300"}`}
      />

      {/* Mostramos el mensaje de error solo si existe (renderizado condicional) */}
      {error && (
        <p className="text-red-500 text-xs mt-1">{error}</p>
      )}
    </div>
  );
}

export default FormField;
