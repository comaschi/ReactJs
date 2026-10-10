import { useState } from "react";

import { FormularioProducto } from "./FormularioProducto";

export function FormularioContainer() {
  const [datosForm, setDatosForm] = useState({
    item_name: "",
    description: "",
    price: "0",
    stock: "0",
  });

  const [img_url, setImagenFile] = useState(null);

  const manejarCambio = (evento) => {
    const { name, value } = evento.target;
    console.log(datosForm);
    setDatosForm({
      ...datosForm,
      [name]: value,
    });
  };

  const manejarCambioImagen = (evento) => {
    console.log("Archivo seleccionado:", evento.target.files[0]);
    setImagenFile(evento.target.files[0]);
  };

  // const manejarEnvio = (evento) => {
  //   evento.preventDefault();
  //   console.log("Enviando los siguientes datos a la API:", datosForm);
  // };

  const manejarEnvio = async (evento) => {
    evento.preventDefault();
    console.log("Datos del formulario antes de enviar:", datosForm);
    console.log("Archivo de imagen seleccionado:", img_url);
    console.log("Tipo de archivo de imagen:", evento);
    // console.log(evento);
    // Validamos que el usuario haya seleccionado una imagen
    if (!img_url) {
      alert("Por favor, selecciona una imagen para el producto.");
      return;
    }
    // --- Lógica para subir la imagen a Imgbb ---
    const apiKey = "9783cd8b17c4e5b9fc9fcde83ef0abc4";
    const formData = new FormData();
    formData.append("image", img_url);
    try {
      console.log("Subiendo imagen a Imgbb...");
      const respuestaImgbb = await fetch(
        `https://api.imgbb.com/1/upload?key=${apiKey}`,
        {
          method: "POST",
          body: formData,
        },
      );
      const datosImgbb = await respuestaImgbb.json();
      if (datosImgbb.success) {
        console.log("Imagen subida con éxito. URL:", datosImgbb.data.url);
        // Unimos la URL de la imagen con el resto de los datos del formulario;
        const productoCompleto = {
          ...datosForm,
          // Agregamos la URL obtenida
          [img_url]: datosImgbb.data.url,
        };

        // Por el momento hacemos un console.log
        console.log(
          "Enviando los siguientes datos COMPLETOS a la API:",
          productoCompleto,
        );
      } else {
        throw new Error("La subida de la imagen a Imgbb falló.");
      }
    } catch (error) {
      console.error("Error en el proceso de envío:", error);
      alert("Hubo un error al subir la imagen. Por favor, intentá de nuevo.");
    }
  };
  return (
    <FormularioProducto
      datosForm={datosForm}
      manejarCambio={manejarCambio}
      manejarEnvio={manejarEnvio}
      manejarCambioImagen={manejarCambioImagen}
    />
  );
}
