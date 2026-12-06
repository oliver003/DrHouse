// DATOS DE EJEMPLO: reemplaza nombres, años y descripciones por los de tu personal real.
export const ESPECIALIDADES = ["Diabetología", "Endocrinología", "Nutrición", "Obesidad", "Medicina Interna"];

export const DOCTORES = [
  { id: "ramirez", nombre: "Dr. Luis Ramírez", esp: "Diabetología", exp: "18 años de experiencia",
    desc: "Control de la diabetes tipo 1 y 2, educación al paciente y prevención de complicaciones." },
  { id: "santana", nombre: "Dra. Carolina Santana", esp: "Endocrinología", exp: "15 años de experiencia",
    desc: "Trastornos de tiroides, metabolismo y hormonas, con seguimiento personalizado." },
  { id: "feliz", nombre: "Dr. Rafael Féliz", esp: "Endocrinología", exp: "12 años de experiencia",
    desc: "Diagnóstico y tratamiento de enfermedades endocrinas en adultos." },
  { id: "pena", nombre: "Dra. Mariela Peña", esp: "Nutrición", exp: "10 años de experiencia",
    desc: "Planes de alimentación para diabetes, obesidad y hábitos saludables." },
  { id: "batista", nombre: "Dr. Andrés Batista", esp: "Obesidad", exp: "14 años de experiencia",
    desc: "Manejo médico integral del sobrepeso y la obesidad, con metas realistas." },
  { id: "guzman", nombre: "Dra. Yesenia Guzmán", esp: "Medicina Interna", exp: "16 años de experiencia",
    desc: "Evaluación general del adulto, control de enfermedades crónicas y chequeos." }
];

export const iniciales = (n) => n.replace(/^(Dr\.|Dra\.)\s*/, "").split(" ").slice(0, 2).map((p) => p[0]).join("");