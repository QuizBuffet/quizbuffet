export const services = [
  // 1.0 Licencias comerciales en Nueva York
  { a: "Clase A", d: "Licencia para vehículos combinados (tractocamión con remolque) con un GCWR de 26,001 libras o más cuando el vehículo remolcado pesa más de 10,000 libras" },
  { a: "Clase B", d: "Licencia para vehículos sencillos con un GVWR de 26,001 libras o más, como un autobús o un camión de una sola unidad" },
  { a: "Clase C", d: "Licencia para vehículos con un GVWR de 26,000 libras o menos que transportan 15 o más pasajeros, pasajeros según el artículo 19-A, limusinas alargadas o materiales peligrosos" },
  { a: "Certificación", d: "Anotación en la CDL (como H, N, P, S, T o X) que permite manejar un tipo especial de vehículo o carga; cada una exige su propia prueba" },
  { a: "Autocertificación", d: "Declaración ante el DMV del tipo de operación comercial que realiza: no exceptuada interestatal o intraestatal, o exceptuada interestatal o intraestatal" },
  { a: "Certificado médico", d: "Constancia del examen médico federal que exige el USDOT; generalmente tiene una validez de 24 meses" },
  { a: "Prueba de conocimientos", d: "Prueba escrita de opción múltiple que se aprueba con el 80%; todos toman la de conocimientos generales y luego las de cada certificación" },
  { a: "Prueba de destreza", d: "Prueba práctica con tres partes: inspección antes del viaje, control básico del vehículo y manejo en carretera; se toma por lo menos 14 días después de obtener el permiso" },

  // 2.0 Inspección y control básico del vehículo
  { a: "Método de inspección de siete pasos", d: "Orden de revisión del vehículo que propone el manual para no olvidar ninguna parte durante la inspección antes del viaje" },
  { a: "Inspección antes del viaje", d: "Revisión del vehículo antes de salir para encontrar problemas que podrían causar un choque o una avería" },
  { a: "Retardador", d: "Dispositivo que ayuda a reducir la velocidad del vehículo y disminuye la necesidad de usar los frenos, con lo que se reduce su desgaste" },
  { a: "Distancia de seguimiento", d: "Espacio que debe dejar delante: a menos de 40 mph, 1 segundo por cada 10 pies de largo del vehículo, y 1 segundo más por encima de 40 mph" },
  { a: "Espejo convexo", d: "Espejo curvo que muestra un área más amplia que uno plano, pero hace que los objetos parezcan más pequeños y más lejanos" },
  { a: "Dispositivos de advertencia", d: "Triángulos reflectantes u otros dispositivos que se colocan detrás y delante de un vehículo detenido al costado del camino para avisar a los demás" },

  // 3.0 Peligros, emergencias y aptitud para conducir
  { a: "Hidroplaneo", d: "Pérdida de contacto de las llantas con el camino por agua o lodo; puede producirse a velocidades tan bajas como 30 mph" },
  { a: "Frenado controlado", d: "Frenar con la mayor intensidad posible sin bloquear las ruedas, con movimientos mínimos del volante" },
  { a: "Frenado a golpes", d: "Método de frenado de emergencia que el manual presenta junto con el frenado controlado, para vehículos sin ABS" },
  { a: "Concentración de alcohol en la sangre", d: "Cantidad de alcohol que hay en el cuerpo, que depende de cuánto se bebe, de la rapidez con que se bebe y del peso corporal" },
  { a: "Cruce de ferrocarril", d: "Lugar donde el camino cruza las vías del tren; los vehículos altos o bajos pueden quedar atascados en cruces elevados" },

  // 4.0 Transporte seguro de la carga
  { a: "Peso del eje", d: "Peso que un eje o un juego de ejes ejerce sobre el suelo" },
  { a: "Amarres", d: "Cadenas o correas que sujetan la carga; se necesita por lo menos uno por cada 10 pies de carga y un mínimo de dos para cualquier carga" },
  { a: "Revisión de la carga en el viaje", d: "Volver a revisar la carga dentro de las primeras 50 millas y después cada 3 horas o 150 millas, y después de cada descanso" },

  // 5.0 y 11.0 Pasajeros y autobuses escolares
  { a: "Zona de peligro", d: "Área alrededor del autobús escolar donde los estudiantes corren más riesgo de ser atropellados; el conductor debe vigilarla en todo momento" },
  { a: "Enclavamiento de freno y puerta", d: "En autocares de transporte público urbano, aplica los frenos de servicio y deja el acelerador en ralentí mientras la puerta trasera está abierta; no se usa en lugar del freno de mano" },

  // 6.0 Frenos de aire
  { a: "Gobernador", d: "Detiene el compresor cuando la presión llega a unos 125 psi y le permite volver a bombear cuando baja a unos 100 psi" },
  { a: "Depósitos de aire", d: "Tanques que guardan el aire comprimido para frenar; se drenan para quitar el agua y el aceite que se acumulan" },
  { a: "Frenos de resorte", d: "Frenos de estacionamiento y de emergencia que aplican resortes potentes cuando falta presión de aire" },
  { a: "Advertencia de baja presión", d: "Señal (luz o zumbador) que se activa cuando la presión del sistema de aire baja de cierto nivel" },
  { a: "Retraso del freno", d: "Tiempo que tarda el aire en llegar a los frenos; a 55 mph, el vehículo recorre unos 32 pies más antes de empezar a frenar" },
  { a: "Sistema doble de frenos de aire", d: "Dos sistemas de aire separados, cada uno con sus depósitos y mangueras, para que una falla en uno no deje el vehículo sin frenos" },

  // 7.0 y 8.0 Combinados, dobles y triples
  { a: "Válvula de protección del tractor", d: "Conserva el aire en el sistema de frenos del tractor si el remolque se desengancha o tiene una fuga importante" },
  { a: "Quinta rueda", d: "Dispositivo de acople del tractor que sostiene la parte delantera del semirremolque y se engancha con su pivote" },
  { a: "Pivote", d: "Perno del remolque que se traba en la quinta rueda; se revisa que no esté doblado ni roto" },
  { a: "Amplificación hacia atrás", d: "Efecto de latigazo: el último remolque se mueve más que el tractor en un cambio rápido de carril, y es mayor en dobles y triples" },
  { a: "Engranaje convertidor", d: "Dispositivo de acople de uno o dos ejes con quinta rueda que permite enganchar un semirremolque detrás de otro para formar un doble" },

  // 9.0 Vehículos cisterna
  { a: "Oleaje del líquido", d: "Movimiento del líquido en un tanque que no está lleno, que empuja el vehículo al frenar o arrancar y afecta su manejo" },
  { a: "Compuertas", d: "Divisiones que separan un tanque de líquidos en varios tanques más pequeños" },
  { a: "Tanques sin contrapuertas", d: "Tanques lisos por dentro, usados por ejemplo para leche, en los que el oleaje hacia adelante y hacia atrás es muy fuerte" },

  // 10.0 Materiales peligrosos
  { a: "Documentos de embarque", d: "Papeles que describen los materiales peligrosos de la carga; los prepara el remitente y el conductor los lleva a mano" },
  { a: "Rótulos", d: "Señales de advertencia en forma de rombo que se colocan en el vehículo para identificar la clase de material peligroso" },
  { a: "Grupo de empaque", d: "Número que corresponde al grado de peligro del material: I es grave y II es medio" },
  { a: "Guía de Respuesta a Emergencias", d: "Guía del Departamento de Transporte que usan bomberos y policía para saber cómo actuar ante un material peligroso" },
];
