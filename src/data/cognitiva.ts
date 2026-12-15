/**
 * Real Decreto 707/2026, de 2 de septiembre: Reglamento de las condiciones básicas de accesibilidad cognitiva.
 * Texto revisado en el BOE el 15 de diciembre de 2026, con la corrección de errores BOE-A-2026-21525,
 * que solo cambia una frase del preámbulo.
 */
export const RD707 = {
  nombre: "Real Decreto 707/2026",
  url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-18509",
  /** Disposición final octava */
  vigor: "2027-01-02",
};

/**
 * Qué añade el RD 707/2026 a algunos criterios WCAG. Solo aparecen los que tienen relación directa
 * con un artículo concreto; el reglamento no cita WCAG ni la EN 301 549.
 */
export const NOTAS_RD707: Record<string, string> = {
  "3.1.3":
    "La norma pide usar, como mínimo, lenguaje sencillo: frases cortas, palabras de uso común y sin acrónimos sin explicar (arts. 3.k y 5.2).",
  "3.1.4":
    "Dentro del lenguaje sencillo que la norma exige como mínimo, se recomienda sustituir los acrónimos (arts. 3.k y 5.2).",
  "3.1.5":
    "Aunque este criterio es AAA, la norma pide lenguaje sencillo en la información comercial, la contratación, el consentimiento y las instrucciones de uso (art. 9). Las administraciones deben ofrecer en lectura fácil sus formularios y guías (art. 10.2.a).",
  "3.3.2":
    "La norma pide que se entiendan los formularios, en especial los de consentimiento, identificación, firma, pago y contratación (art. 6.2.d). Las administraciones deben dar apoyos para rellenarlos (art. 10.2.b).",
  "3.3.4":
    "Uno de los principios de la norma es la tolerancia al error: reducir las consecuencias de los errores y avisar antes (art. 4.2.a). Lo aplica a los procesos de pago, firma y contratación (art. 6.2.d).",
  "3.3.8":
    "La norma pide que, para personas trabajadoras con discapacidad intelectual acreditada, el fichaje y el acceso a la sede electrónica de la empresa permitan entrar sin recordar una contraseña (art. 14.4.a).",
  "3.2.6":
    "La norma promueve que la ayuda, el contacto y las reclamaciones sean fáciles de encontrar y entender (art. 6.5). En los trámites públicos se puede ofrecer un chat en directo o un asistente que guíe (art. 10.2.c).",
};
