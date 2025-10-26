import { fakerEN_US as faker } from "@faker-js/faker";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.VITE_SUPABASE_URL,
  process.env.SERVICE_ROLE_KEY
)

const seedAlumnos = async(num)=>{
  const log =(tablaName, error)=>{
    console.error(`A ocurrido un error en la tabla '${tablaName}' con codigo ${error.code}: ${error.message}`)
    process.exit(1)
  }

  const mensaje = (stepMenssage)=>{
    console.log(stepMenssage);
  }

  const enviando = async(num)=>{
    mensaje('enviando datos')
  }

  const alumnos = []
  for (let i = 0; i<num;i++){
    const name = faker.lorem.words(3)
    alumnos.push({
      name:name,
      status:faker.helpers.arrayElement(['activo','inactivo','en reposo']),
      estudiantes:faker.helpers.arrayElements([1,2,3,4]),
      anio:faker.date.past().getFullYear().toString(),
      mes:faker.date.month()
    })
  }

  const {data,error}= await supabase.from('alumno').insert(alumnos).select('id')
  if(error) return log('alumno',error)

  mensaje('Datos enviados correctamente')
  return data
}

const envioData = async(nume)=>{
  await seedAlumnos(nume)
}

const nume = 250
envioData(nume)

