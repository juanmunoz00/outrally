export interface HelpSection {
  id: string;
  /** Minimum role that sees this section: 0 = Member, 1 = Team Lead, 2 = Admin */
  minRole: 0 | 1 | 2;
  title: string;
  paragraphs?: string[];
  steps?: string[];
}

export interface HelpContent {
  title: string;
  intro: string;
  sections: HelpSection[];
}

export const HELP: Record<'en' | 'es', HelpContent> = {
  en: {
    title: 'User Manual',
    intro:
      'Outrally helps your group organize outdoor activities: sign up for events, share rides and coordinate who brings what.',
    sections: [
      {
        id: 'getting-started',
        minRole: 0,
        title: 'Getting started',
        steps: [
          'Open Register and enter your name, email and a username (3 to 20 letters and numbers, no spaces or symbols).',
          'We email you a temporary password. Check your spam folder if it does not arrive.',
          'Log in with your username and the temporary password. You will be asked to choose a new password right away.',
          'From then on, log in with your username and your new password.',
        ],
      },
      {
        id: 'forgot-password',
        minRole: 0,
        title: 'Forgot your password?',
        steps: [
          'On the login page, press "Forgot password?".',
          'Enter the email you registered with.',
          'We send you a new temporary password. Log in with it and choose a new password.',
        ],
      },
      {
        id: 'language',
        minRole: 0,
        title: 'Changing the language',
        paragraphs: [
          'Use the EN | ES switch in the top bar. Your choice is remembered on this device, including the language of this manual.',
        ],
      },
      {
        id: 'activities',
        minRole: 0,
        title: 'Activities',
        paragraphs: [
          'The Activities page lists current and upcoming events, soonest first. Events happening this week are highlighted with a colored edge.',
          'Each card shows the date and time, the location and how many spots are taken.',
        ],
        steps: [
          'Press Join to sign up. If the event is full, the button shows Full.',
          'Press Leave to give up your spot.',
        ],
      },
      {
        id: 'carpools',
        minRole: 0,
        title: 'Carpools',
        steps: [
          'Press Carpools on an activity to see the rides offered.',
          'Press Claim Seat to take a seat. If you already have a seat in another ride, the button says Switch Here and moves you.',
          'Driving? Press + Offer a Ride, enter the seats, departure place and time, then Post Ride.',
          'Cancel your own offer with Cancel Offer, or give up a seat with Leave Ride.',
        ],
      },
      {
        id: 'potluck',
        minRole: 0,
        title: 'Potluck',
        paragraphs: ['The potluck list shows what the group needs and how much is already covered.'],
        steps: [
          'Press Potluck on an activity to open the list.',
          'Enter how many you will bring and press Claim. Items that are fully claimed show Covered.',
          'Changed your mind? Press Drop to release your claim.',
        ],
      },
      {
        id: 'install',
        minRole: 0,
        title: 'Installing the app',
        paragraphs: [
          'Outrally can be installed like an app. On your phone, open the browser menu and choose Add to Home Screen. On desktop Chrome, use the Install icon in the address bar.',
        ],
      },
      {
        id: 'privacy',
        minRole: 0,
        title: 'Your profile and privacy',
        paragraphs: [
          'Open Profile to keep your information up to date. Medical and emergency details you add are stored encrypted and are only available to Admins through the emergency roster used during activities.',
        ],
      },
      {
        id: 'team-leads',
        minRole: 1,
        title: 'For Team Leads',
        paragraphs: ['Team Leads can create activities and manage the potluck list.'],
        steps: [
          'Press + New Activity at the top of the Activities page.',
          'Fill in the title, description, date and time, location and maximum participants, then Save.',
          'Inside Potluck, press + Add Item to list what is needed. You can remove items you created.',
        ],
      },
      {
        id: 'admins',
        minRole: 2,
        title: 'For Admins',
        paragraphs: [
          'Admins can edit and delete activities that have not passed yet (events happening today still count), and download the emergency roster.',
        ],
        steps: [
          'Edit: press Edit on an activity, change the details and press Save Changes. You can also change its status, for example to Cancelled.',
          'Delete: press Delete and confirm. This cannot be undone.',
          'Roster: press Download Roster (Offline) to save the emergency roster on this device so you can read it without internet during the activity.',
        ],
      },
      {
        id: 'admin-panel',
        minRole: 2,
        title: 'User management',
        steps: [
          'Open Admin in the top bar.',
          'Rows are color-coded: green for Admins, blue for Team Leads, orange for Members and grey for inactive users.',
          'Use the dropdown and the search box to filter the list.',
          'Promote moves a Member to Team Lead, or a Team Lead to Admin.',
          'Remove makes a user inactive: they can no longer log in, but their history is kept. Reactivate brings them back.',
        ],
        paragraphs: [
          'Important: a role change applies the next time the person logs in. Ask promoted users to log out and back in.',
          'You cannot remove your own account.',
        ],
      },
    ],
  },

  es: {
    title: 'Manual de usuario',
    intro:
      'Outrally ayuda a tu grupo a organizar actividades al aire libre: inscríbete en eventos, comparte viajes y coordina quién lleva qué.',
    sections: [
      {
        id: 'getting-started',
        minRole: 0,
        title: 'Primeros pasos',
        steps: [
          'Abre Registrarse e ingresa tu nombre, correo y un nombre de usuario (de 3 a 20 letras y números, sin espacios ni símbolos).',
          'Te enviamos una contraseña temporal por correo. Revisa la carpeta de spam si no llega.',
          'Inicia sesión con tu usuario y la contraseña temporal. Se te pedirá elegir una nueva contraseña de inmediato.',
          'A partir de ahí, inicia sesión con tu usuario y tu nueva contraseña.',
        ],
      },
      {
        id: 'forgot-password',
        minRole: 0,
        title: '¿Olvidaste tu contraseña?',
        steps: [
          'En la página de inicio de sesión, pulsa "¿Olvidaste tu contraseña?".',
          'Ingresa el correo con el que te registraste.',
          'Te enviamos una nueva contraseña temporal. Inicia sesión con ella y elige una nueva contraseña.',
        ],
      },
      {
        id: 'language',
        minRole: 0,
        title: 'Cambiar el idioma',
        paragraphs: [
          'Usa el selector EN | ES de la barra superior. Tu elección se recuerda en este dispositivo, incluido el idioma de este manual.',
        ],
      },
      {
        id: 'activities',
        minRole: 0,
        title: 'Actividades',
        paragraphs: [
          'La página de Actividades muestra los eventos actuales y próximos, del más cercano al más lejano. Los eventos de esta semana se resaltan con un borde de color.',
          'Cada tarjeta muestra la fecha y hora, el lugar y cuántos cupos están ocupados.',
        ],
        steps: [
          'Pulsa Unirme para inscribirte. Si el evento está lleno, el botón dice Lleno.',
          'Pulsa Salir para dejar tu lugar.',
        ],
      },
      {
        id: 'carpools',
        minRole: 0,
        title: 'Transporte compartido',
        steps: [
          'Pulsa Transporte en una actividad para ver los viajes ofrecidos.',
          'Pulsa Reservar lugar para tomar un asiento. Si ya tienes lugar en otro viaje, el botón dice Cambiarme aquí y te mueve.',
          '¿Vas a manejar? Pulsa + Ofrecer un viaje, indica los lugares, el sitio y la hora de salida, y luego Publicar viaje.',
          'Cancela tu propia oferta con Cancelar oferta, o deja un lugar con Bajarme del viaje.',
        ],
      },
      {
        id: 'potluck',
        minRole: 0,
        title: 'Comida compartida',
        paragraphs: ['La lista muestra lo que necesita el grupo y cuánto ya está cubierto.'],
        steps: [
          'Pulsa Comida compartida en una actividad para abrir la lista.',
          'Indica cuántos vas a llevar y pulsa Aportar. Los artículos totalmente asignados muestran Cubierto.',
          '¿Cambiaste de opinión? Pulsa Cancelar para liberar tu aporte.',
        ],
      },
      {
        id: 'install',
        minRole: 0,
        title: 'Instalar la aplicación',
        paragraphs: [
          'Outrally se puede instalar como una app. En tu teléfono, abre el menú del navegador y elige Añadir a la pantalla de inicio. En Chrome de escritorio, usa el ícono Instalar de la barra de direcciones.',
        ],
      },
      {
        id: 'privacy',
        minRole: 0,
        title: 'Tu perfil y privacidad',
        paragraphs: [
          'Abre Perfil para mantener tu información al día. Los datos médicos y de emergencia que agregues se guardan cifrados y solo los ven los administradores mediante la lista de emergencia que se usa durante las actividades.',
        ],
      },
      {
        id: 'team-leads',
        minRole: 1,
        title: 'Para líderes de equipo',
        paragraphs: ['Los líderes de equipo pueden crear actividades y administrar la lista de comida compartida.'],
        steps: [
          'Pulsa + Nueva actividad en la parte superior de la página de Actividades.',
          'Completa título, descripción, fecha y hora, lugar y máximo de participantes, y luego Guardar.',
          'Dentro de Comida compartida, pulsa + Agregar artículo para listar lo que se necesita. Puedes eliminar los artículos que creaste.',
        ],
      },
      {
        id: 'admins',
        minRole: 2,
        title: 'Para administradores',
        paragraphs: [
          'Los administradores pueden editar y eliminar actividades que aún no han pasado (los eventos de hoy cuentan) y descargar la lista de emergencia.',
        ],
        steps: [
          'Editar: pulsa Editar en una actividad, cambia los datos y pulsa Guardar cambios. También puedes cambiar su estado, por ejemplo a Cancelada.',
          'Eliminar: pulsa Eliminar y confirma. Esta acción no se puede deshacer.',
          'Lista de emergencia: pulsa Descargar lista de emergencia (sin conexión) para guardarla en este dispositivo y poder leerla sin internet durante la actividad.',
        ],
      },
      {
        id: 'admin-panel',
        minRole: 2,
        title: 'Gestión de usuarios',
        steps: [
          'Abre Administración en la barra superior.',
          'Las filas tienen color: verde para administradores, azul para líderes de equipo, naranja para miembros y gris para usuarios inactivos.',
          'Usa el menú desplegable y el cuadro de búsqueda para filtrar la lista.',
          'Ascender convierte a un miembro en líder de equipo, o a un líder en administrador.',
          'Quitar deja al usuario inactivo: ya no puede iniciar sesión, pero se conserva su historial. Reactivar lo devuelve al grupo.',
        ],
        paragraphs: [
          'Importante: un cambio de rol se aplica la próxima vez que la persona inicie sesión. Pide a los usuarios ascendidos que cierren sesión y vuelvan a entrar.',
          'No puedes quitar tu propia cuenta.',
        ],
      },
    ],
  },
};
