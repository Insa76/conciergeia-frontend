import { useEffect, useRef } from "react";

interface Props {
  onScan: (uid: string) => void;
}

/*
  Scanner NFC HID (modo teclado)

  ✔ ignora inputs activos
  ✔ filtra teclas raras
  ✔ usa velocidad para diferenciar humano vs lector
  ✔ más robusto producción
*/

export default function WristbandScanner({ onScan }: Props) {
  const bufferRef = useRef("");
  const lastTimeRef = useRef(0);

  useEffect(() => {

    const handleKey = (e: KeyboardEvent) => {

      // 👉 no escanear si usuario escribe en input
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      const now = Date.now();
      const diff = now - lastTimeRef.current;
      lastTimeRef.current = now;

      // 👉 si tarda mucho = humano → reset buffer
      if (diff > 100) {
        bufferRef.current = "";
      }

      // ENTER = terminar lectura
      if (e.key === "Enter") {
        const uid = bufferRef.current;

        if (uid.length > 3) {
          onScan(uid);
        }

        bufferRef.current = "";
        return;
      }

      // solo caracteres válidos
      if (/^[a-zA-Z0-9]$/.test(e.key)) {
        bufferRef.current += e.key;
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);

  }, [onScan]);

  return null;
}
