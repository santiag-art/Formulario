import { useState } from "react";

// Hook de la clase 4: sincroniza un estado de React con localStorage
// para que su valor sobreviva a un refresh de la página.
function useLocalStorage(key, initialValue) {
  // Estado real de React. El valor inicial se calcula una sola vez
  // (lazy initializer) leyendo lo que ya haya guardado en localStorage.
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.log(error);
      return initialValue;
    }
  });

  // setValue se comporta igual que el setter de useState: acepta un valor
  // directo O una función actualizadora (prev => nuevoValor). Esto es
  // necesario porque agregarContacto/eliminarContacto en App.jsx usan la
  // forma funcional (setContactos(prev => ...)) para no depender de un
  // valor de "contactos" desactualizado.
  const setValue = (value) => {
    try {
      setStoredValue((prev) => {
        const valorFinal = value instanceof Function ? value(prev) : value;
        window.localStorage.setItem(key, JSON.stringify(valorFinal));
        return valorFinal;
      });
    } catch (error) {
      console.log(error);
    }
  };

  return [storedValue, setValue];
}

export default useLocalStorage;
