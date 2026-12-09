// Campos del Lead en Pancake (sección 'Información del Lead'), creados por el equipo el 1 de diciembre de 2026.
// Las listas se escriben con el id de cada opción. Si en Pancake se borra o se recrea una opción o un campo,
// hay que actualizar este archivo; mientras tanto la nota del lead sigue guardando todas las respuestas.

// Pregunta del formulario (src/config/formulario.js) → campo y opciones.
export const preguntas = {
  profesion: {
    campo: 'profesion',
    opciones: {
      medico_estetico: '516b-52c2-bf02-7b93-b440-a30e-e1df',
      especialista: '00e8-57c1-0d37-3e7a-63e2-e1d1-0398',
      medico_general: '3c07-c5e4-7c3f-1f7d-44e7-ae8e-0c44',
      odontologo: '36f5-2322-5551-8674-e880-aac8-8680',
      otra_salud: 'e848-28ab-3a58-6b00-e641-671d-dd45',
      no_salud: '59f4-5937-d577-d570-f9a2-1f18-ecc9',
    },
  },
  licencia: {
    campo: 'Pregunta: ¿Tienes título y licencia vigente para ejercer?',
    opciones: {
      vigente: 'd7f8-beb7-7c04-5896-bfba-4495-5c93',
      tramite: 'd1c5-c10f-6619-c080-f0e2-f3d5-c6d3',
      sin_licencia: '546f-eb1e-900b-9dfb-7114-ac77-7d5e',
    },
  },
  experiencia: {
    campo: 'experiencia_con_inyectables',
    opciones: {
      mas_3: 'd45d-24aa-1943-a133-7b11-2195-5ab1',
      '1_a_3': 'd0f7-b1c8-d57d-7508-8825-3756-3feb',
      menos_1: 'fe04-0316-b978-5417-5208-fc74-811d',
      solo_teoria: 'ad11-c3d8-cbae-3a29-5d7b-0f15-a596',
      ninguna: '7c5e-061b-992f-2891-f85b-413b-2f94',
    },
  },
  procedimientos: {
    campo: 'procedimientos_actuales',
    varias: true,
    opciones: {
      facial: 'af4e-e183-4365-2425-0912-41d2-fcfb',
      bioestimuladores: '5427-c823-6ff8-bdb4-09e2-3cb7-c1cc',
      toxina: '8492-f64a-0196-f56b-3a74-5320-4d00',
      gluteos: 'f81a-0b23-809c-b294-903d-2c1a-5f20',
      ninguno: '12e1-1397-3192-6f38-e9bc-e2bb-01c7',
    },
  },
  asistencia: {
    campo: 'asistencia',
    opciones: {
      ambos: 'bc9d-a4f0-adc4-1ac5-d977-ad77-5a68',
      un_dia: 'a525-1c44-b6e1-336b-9db3-f4a8-1b05',
      no_puede: 'd6d2-7fa9-5cd1-d440-b1a9-414d-745a',
    },
  },
  inversion: {
    campo: 'presupuesto',
    opciones: {
      completa: 'e791-7e27-1f73-4999-cf27-e530-1c5a',
      una_jornada: 'cb60-4ee9-748a-23d1-d8c9-80a2-e771',
      financiamiento: 'bd91-0ae1-d84f-9ef3-8e5e-355d-525e',
      sin_presupuesto: 'f042-6cc7-5844-3552-6449-6a1d-1bc1',
    },
  },
  reserva: {
    campo: 'pago_de_la_reserva',
    opciones: {
      esta_semana: '6474-3e79-d289-78ce-8f93-c7df-6dc9',
      dos_semanas: '51d5-fd3c-c7e1-7060-9183-3fdb-5a90',
      mas_adelante: '0de1-5b03-c9c5-a259-7f5f-4a14-3749',
      no_podria: '8c66-4087-5536-12c9-6cc4-8fc7-e7cb',
    },
  },
}

export const calificacion = {
  campo: 'calificacion',
  opciones: {
    califica: '78f1-9bf6-21af-64e3-8d5e-f088-d060',
    revisar: '5139-acb8-e97a-f27a-5cd2-0fde-c70b',
    no_califica: 'ea8f-3d02-1add-f6c6-fdde-f221-6626',
  },
}

export const motivo = 'motivo'
export const ciudad = 'ciudad_y_pais'
