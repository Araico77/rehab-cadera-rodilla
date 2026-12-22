/**
 * Datos del Equipo Profesional y Avatar de Rubén Araico.
 * Nota de autorización: las ilustraciones son personajes editoriales sintéticos / estilizados
 * creados específicamente para la app (sin fotografías de terceros sin permiso).
 */

export const TEAM_MEMBERS = [
  {
    id: 'ruben-araico',
    nombre: 'Rubén Araico',
    rol: 'Protagonista del Programa · Perfil 180 días',
    especialidad: 'Constancia, control diario EVA y mejora funcional 50+',
    saludo: '¡A por el objetivo de hoy! Sin dolor, rango controlado y trabajando ambos lados por igual.',
    poses: {
      saludando: {
        label: 'Saludando',
        imagen: 'img/team/ruben-saludando.jpg',
        alt: 'Ilustración semirrealista de Rubén Araico saludando con ropa deportiva',
        frase: '¡Bienvenido de nuevo! Cada día de constancia suma salud a tu cadera y rodilla derechas.'
      },
      demostrando: {
        label: 'Demostrando ejercicio',
        imagen: 'img/team/ruben-demostrando.jpg',
        alt: 'Ilustración semirrealista de Rubén Araico demostrando equilibrio unipodal controlado',
        frase: 'Recuerda: empieza calibrando el patrón y prioriza el control fino del lado derecho.'
      },
      senalando: {
        label: 'Señalando diagrama',
        imagen: 'img/team/ruben-saludando.jpg',
        alt: 'Ilustración de Rubén Araico revisando el diagrama anatómico',
        frase: 'Activa el botón "Ver músculos y huesos" para comprobar qué zona trabaja en cada paso.'
      },
      celebrando: {
        label: 'Celebrando logro',
        imagen: 'img/team/ruben-celebrando.jpg',
        alt: 'Ilustración semirrealista de Rubén Araico celebrando una sesión completada',
        frase: '¡Gran sesión completada! Registra tu EVA post-sesión y guarda una copia JSON de tu progreso.'
      }
    }
  },
  {
    id: 'fisio-elena',
    nombre: 'Dra. Elena Vargas',
    rol: 'Fisioterapeuta · Cadera y Rodilla',
    especialidad: 'Control femoroacetabular, rótula y progresión clínica EVA',
    saludo: 'Progresamos solo con EVA medio semanal ≤ 3. Ante pinzamiento inguinal o dolor agudo, adaptamos o paramos.',
    poses: {
      senalando: {
        label: 'Guía clínica',
        imagen: 'img/team/fisio-elena.jpg',
        alt: 'Ilustración semirrealista de la fisioterapeuta Elena Vargas señalando un diagrama clínico',
        frase: 'Si notas tensión inguinal al flexionar la cadera, lleva la rodilla hacia el exterior del hombro.'
      }
    }
  },
  {
    id: 'coach-carlos',
    nombre: 'Carlos Méndez',
    rol: 'Especialista en Biomecánica de la Marcha',
    especialidad: 'Transición talón-punta, cadencia y estabilidad pélvica',
    saludo: 'Acorta la zancada un 10%, mira al horizonte y aterriza silencioso de talón a dedo gordo.',
    poses: {
      demostrando: {
        label: 'Técnica de marcha',
        imagen: 'img/team/coach-carlos.jpg',
        alt: 'Ilustración semirrealista del especialista en biomecánica de la marcha Carlos Méndez',
        frase: 'Un glúteo medio despierto y un tibial anterior fuerte transforman cada paseo en terapia.'
      }
    }
  }
];

export const TEAM_BY_ID = Object.fromEntries(TEAM_MEMBERS.map((m) => [m.id, m]));
