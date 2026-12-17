import type { Editorial } from './types'

export default {
  safetyWarning: 'Mira el vídeo solo con el vehículo parado.',
  partner: {
    label: 'Espacio partner',
    name: 'Empresa de alquiler',
    info: 'Asistencia y servicios para tu alquiler.',
    cta: 'Ver',
    pageBody: 'Aquí tu empresa de alquiler puede mostrar contactos, asistencia en carretera, servicios adicionales y ofertas para quien conduce este vehículo.',
  },
  videos: {
    'doors-and-trunk': { listTitle: 'Puertas y maletero', title: 'Puertas y maletero' },
    'seat-mirrors-steering': { listTitle: 'Asiento, retrovisores y volante', title: 'Asiento, retrovisores y volante' },
    'system-language': { listTitle: 'Configurar el idioma del sistema', title: 'Cambiar el idioma' },
    'smartphone': { listTitle: 'Conectar el teléfono', title: 'Conexión del smartphone' },
    'navigation': { listTitle: 'Usar el navegador', title: 'Navegador' },
    'driver-assistance': { listTitle: 'Ayudas a la conducción', title: 'Asistentes de conducción' },
    'climate': { listTitle: 'Climatizador', title: 'Climatizador' },
    'fuel-door': { listTitle: 'Abrir la tapa del depósito', title: 'Abrir la tapa del depósito' },
  },
  sheets: {
    tolls: {
      listTitle: 'Peajes de autopista en Italia',
      title: 'Peajes de autopista',
      summary: 'Guía rápida para usar los peajes en Italia sin errores.',
      blocks: [
        { title: 'Cómo funciona', body: 'Normalmente coges un ticket al entrar, lo conservas y pagas al salir. En algunos tramos pagas una tarifa fija en la cabina, sin ticket.' },
        { title: 'Elige el carril correcto', body: '- **Amarillo: Telepeaje** — solo con dispositivo activo.\n- **Azul: Tarjetas**\n- **Blanco: Efectivo**\nComprueba siempre las señales: algunos carriles pueden ser mixtos.' },
        { title: '¿Problemas en el peaje?', body: 'Si te equivocas de carril o el pago falla, no des marcha atrás ni salgas del coche. Pulsa el botón de asistencia y sigue las indicaciones.' },
        { title: 'Conviene saber', body: 'En algunos tramos el peaje puede ser **Free Flow**, sin cabina tradicional. Comprueba siempre las indicaciones locales y los servicios incluidos en el alquiler.' },
      ],
      note: { label: 'Recuerda', strong: 'Importante: no des marcha atrás en el peaje.', text: 'Si tienes dudas o problemas, pide asistencia allí mismo.' },
    },
    parking: {
      listTitle: 'Aparcamiento en Italia',
      title: 'Aparcamiento en Italia',
      summary: 'Guía rápida para saber dónde aparcar y cómo pagar.',
      blocks: [
        { title: 'Entender las líneas', body: '- **Azules:** por lo general, de pago.\n- **Blancas:** por lo general gratuitas, salvo que se indique lo contrario.\n- **Amarillas:** plazas reservadas.' },
        { title: '¿Cómo se paga?', body: 'Puedes pagar en el parquímetro o con las apps indicadas en el lugar.\nSi se te pide, introduce la matrícula y comprueba si debes dejar el ticket a la vista.' },
        { title: 'Comprueba horarios y normas', body: 'Lee siempre las señales: tarifas, días, horarios y duración máxima pueden cambiar de una zona a otra.' },
        { title: 'Dónde no aparcar', body: 'No aparques en zonas reservadas, delante de vados, sobre las aceras o donde esté prohibido estacionar o parar.' },
      ],
      note: { label: 'Recuerda', strong: 'Importante: comprueba siempre la señalización antes de dejar el coche.', text: 'En caso de duda, sigue siempre las indicaciones del lugar.' },
    },
    refuelling: {
      listTitle: 'Repostar en Italia',
      title: 'Repostar en Italia',
      summary: 'Guía rápida para repostar sin errores.',
      blocks: [
        { title: 'Elige el combustible correcto', body: 'Comprueba siempre la indicación en la tapa del depósito o en el contrato de alquiler. Usa solo el combustible correcto: Benzina (gasolina) o Diesel (gasóleo).' },
        { title: 'Autoservicio o atendido', body: '**Self-service:** repostas tú mismo.\n**Servito:** un empleado reposta por ti. El precio puede ser distinto.' },
        { title: 'Cómo pagar', body: 'Puedes pagar con tarjeta o en efectivo, según las opciones disponibles.\nEn autoservicio, sigue siempre las instrucciones del terminal.' },
        { title: 'Antes de volver a salir', body: 'Comprueba que has cerrado bien el tapón y guarda el recibo, sobre todo si el alquiler lo exige.' },
      ],
      note: { label: 'Recuerda', strong: '¿Combustible equivocado?', text: 'No arranques el motor. Contacta de inmediato con la empresa de alquiler.' },
    },
    ztl: {
      listTitle: 'Zonas ZTL en Italia',
      title: 'Zonas ZTL en Italia',
      summary: 'Guía rápida para evitar accesos no autorizados.',
      blocks: [
        { title: '¿Qué es una ZTL?', body: 'La ZTL (zona a traffico limitato) es una zona de tráfico restringido, a menudo en los cascos históricos. Solo pueden acceder los vehículos autorizados en los horarios indicados.' },
        { title: '¿Cómo reconocerla?', body: 'Comprueba siempre la señal de la entrada: indica ZTL, días y horarios de activación.\nLos accesos suelen estar controlados por cámaras.' },
        { title: 'Si tienes que llegar al centro', body: 'Si no tienes autorización, no entres. Aparca fuera de la ZTL y continúa a pie o en transporte público. Si tienes un hotel en la zona, infórmate antes sobre el acceso.' },
        { title: 'Si entras sin permiso', body: 'La matrícula se registra automáticamente y podrías recibir una multa. En caso de duda, no entres.' },
      ],
      note: { label: 'Recuerda', strong: 'Importante: no entres en la ZTL si no tienes la certeza de estar autorizado.', text: 'Las normas cambian de una ciudad a otra. Sigue siempre las señales.' },
    },
  },
} satisfies Editorial
