import { useState } from "react";

function FormularioDiscos() {
  const [formData, setFormData] = useState({
    nombre: "",
    autor: "",
    ano_publicacion: "",
    genero: "",
    localizacion: "",
    prestado: false,
  });

  const [nameError, setNameError] = useState("");
  const [autorError, setAutorError] = useState("");
  const [publicationError, setPublicationError] = useState("");
  const [generoError, setGeneroError] = useState("");
  const [localizacionError, setLocalizacionError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (formData.nombre.length < 5) {
      setNameError("El nombre debe tener 5 caracteres");
      return;
    }
    if (formData.autor.length < 5) {
      setAutorError("El autor debe tener 5 caracteres");
      return;
    }
    const year = formData.ano_publicacion.trim();

    if (!/^\d{4}$/.test(year)) {
      setPublicationError("El año debe ser numérico y de 4 caracteres");
      return;
    }

    if (formData.genero.trim() === "") {
      setGeneroError("Debe seleccionar un género");
      return;
    }

    if (!/^ES-\d{3}[A-Z]{2}$/.test(formData.localizacion.trim())) {
      setLocalizacionError("La localización debe tener el formato ES-001AA");
      return;
    }

    console.log("DISCO GUARDADO:", {
      nombre: formData.nombre.trim(),
      autor: formData.autor.trim(),
      ano_publicacion: formData.ano_publicacion.trim(),
      genero: formData.genero,
      localizacion: formData.localizacion.trim(),
      prestado: formData.prestado,
    });
  }

  const handleChange = (e) => {
    console.log(formData); // Para ver el estado en cada cambio

    const { id, value } = e.target;

    if (id === "nombre") setNameError("");
    if (id === "autor") setAutorError("");
    if (id === "ano_publicacion") setPublicationError("");
    if (id === "genero") setGeneroError("");
    if (id === "localizacion") setLocalizacionError("");

    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md"
      >
        <div className="text-2xl font-bold mb-6 text-gray-800 border-b pb-2">
          Añadir Discos
        </div>

        <div className="mb-4">
          <label
            htmlFor="nombre"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Nombre del Disco:
          </label>
          <input
            id="nombre"
            type="text"
            value={formData.nombre}
            onChange={handleChange}
            aria-invalid={!!nameError}
            aria-describedby={nameError ? "error-nombre" : undefined}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div>
          {nameError && (
            <p id="error-nombre" className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">
              {nameError}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label
            htmlFor="autor"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Autor:
          </label>
          <input
            id="autor"
            type="text"
            value={formData.autor}
            onChange={handleChange}
            aria-invalid={!!autorError}
            aria-describedby={autorError ? "error-autor" : undefined}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div>
          {autorError && (
            <p id="error-autor" className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">
              {autorError}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label
            htmlFor="ano_publicacion"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Año de Publicación:
          </label>
          <input
            id="ano_publicacion"
            type="text"
            value={formData.ano_publicacion}
            onChange={handleChange}
            aria-invalid={!!publicationError}
            aria-describedby={publicationError ? "error-publicacion" : undefined}
            required
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div>
          {publicationError && (
            <p id="error-publicacion" className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">
              {publicationError}
            </p>
          )}
        </div>

        <div className="mb-6">
          <label
            htmlFor="genero"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Género:
          </label>
          <select
            id="genero"
            value={formData.genero}
            onChange={handleChange}
            aria-invalid={!!generoError}
            required
            aria-describedby={generoError ? "error-genero" : undefined}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          >
            <option value="">Sin Especificar</option>
            <option value="accion">Rock</option>
            <option value="aventura">Progressive</option>
            <option value="comedia">Punk</option>
            <option value="drama">Trash</option>
          </select>
        </div>

        {generoError && (
          <p id="error-genero" className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">
            {generoError}
          </p>
        )}

        <div className="mb-6">
          <label
            htmlFor="localizacion"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Localización
          </label>
          <input
            id="localizacion"
            type="text"
            value={formData.localizacion}
            aria-invalid={!!localizacionError}
            required
            aria-describedby={localizacionError ? "error-localizacion" : undefined}
            onChange={handleChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        {localizacionError && (
          <p id="error-localizacion" className="text-red-700 bg-red-100 px-3 py-2 rounded-lg mt-2">
            {localizacionError}
          </p>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            ¿Está Prestado?:
          </label>
          <input
            id="prestado"
            type="checkbox"
            checked={formData.prestado}
            onChange={(e) =>
              setFormData({ ...formData, prestado: e.target.checked })
            }
            className="h-4 w-4 text-indigo-600 border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 transition duration-150 ease-in-out"
          />
        </div>

        <div>
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-500 focus:ring-opacity-50 transition duration-150 ease-in-out"
          >
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
}
export default FormularioDiscos;
