import { TKey } from './en';

// Typed against English: the build fails if a key is missing here.
export const ES: Record<TKey, string> = {
  // Common
  'common.cancel': 'Cancelar',
  'common.loading': 'Cargando...',

  // Navbar
  'nav.admin': 'Administración',
  'nav.profile': 'Perfil',
  'nav.help': 'Ayuda',
  'nav.logout': 'Cerrar sesión',

  // Activity status
  'status.upcoming': 'Próxima',
  'status.ongoing': 'En curso',
  'status.completed': 'Finalizada',
  'status.cancelled': 'Cancelada',

  // Potluck units
  'unit.0': 'Paquete',
  'unit.1': 'Botella',
  'unit.2': 'Lata',
  'unit.3': 'Bolsa',
  'unit.4': 'Caja',
  'unit.5': 'Otro',

  // Roles
  'role.member': 'Miembro',
  'role.lead': 'Líder de equipo',
  'role.admin': 'Administrador',

  // Activities
  'act.heading': 'Próximas actividades',
  'act.section.upcoming': 'Próximas',
  'act.new': '+ Nueva actividad',
  'act.save': 'Guardar',
  'act.saving': 'Guardando...',
  'act.empty': 'Aún no hay actividades.',
  'act.loadError': 'No se pudieron cargar las actividades.',
  'act.ph.title': 'Título',
  'act.ph.description': 'Descripción',
  'act.ph.location': 'Lugar',
  'act.ph.max': 'Máx. de participantes',
  'act.date': 'Fecha:',
  'act.location': 'Lugar:',
  'act.spots': 'Cupos:',
  'act.join': 'Unirme',
  'act.full': 'Lleno',
  'act.leave': 'Salir',
  'act.carpools': 'Transporte',
  'act.potluck': 'Comida compartida',
  'act.roster': 'Descargar lista de emergencia (sin conexión)',
  'act.rosterDownloading': 'Descargando…',
  'act.rosterSaved': 'Lista de "{title}" guardada para uso sin conexión ({count} miembros).',
  'act.edit': 'Editar',
  'act.delete': 'Eliminar',
  'act.deleting': 'Eliminando…',
  'act.saveChanges': 'Guardar cambios',
  'act.confirmDelete': '¿Eliminar esta actividad? Esta acción no se puede deshacer.',

  // Carpools
  'car.none': 'Aún no hay viajes compartidos.',
  'car.seats': '{free} / {total} lugares',
  'car.cancelOffer': 'Cancelar oferta',
  'car.leaveRide': 'Bajarme del viaje',
  'car.switchHere': 'Cambiarme aquí',
  'car.claimSeat': 'Reservar lugar',
  'car.offerRide': '+ Ofrecer un viaje',
  'car.ph.seats': 'Lugares',
  'car.ph.departure': 'Lugar de salida',
  'car.ph.notes': 'Notas (opcional)',
  'car.post': 'Publicar viaje',

  // Potluck
  'pot.none': 'Aún no hay artículos en la lista.',
  'pot.claimed': '{claimed} / {needed} asignados',
  'pot.covered': '✓ Cubierto',
  'pot.drop': 'Cancelar (×{qty})',
  'pot.claim': 'Aportar',
  'pot.remove': 'Eliminar',
  'pot.addItem': '+ Agregar artículo',
  'pot.ph.name': 'Nombre del artículo',
  'pot.ph.qty': 'Cantidad necesaria',
  'pot.ph.notes': 'Notas (opcional)',
  'pot.add': 'Agregar',

  // Admin panel
  'admin.title': 'Panel de administración — Gestión de usuarios',
  'admin.filter.all': 'Todos',
  'admin.filter.ad': 'Administradores',
  'admin.filter.lead': 'Líderes de equipo',
  'admin.filter.member': 'Miembros',
  'admin.filter.inactive': 'Inactivos',
  'admin.search': 'Buscar nombre, usuario o correo',
  'admin.col.username': 'Usuario',
  'admin.col.name': 'Nombre',
  'admin.col.email': 'Correo',
  'admin.col.role': 'Rol',
  'admin.col.actions': 'Acciones',
  'admin.inactiveBadge': 'Inactivo',
  'admin.promoteTo': '⬆ Ascender a {role}',
  'admin.remove': 'Quitar',
  'admin.reactivate': 'Reactivar',
  'admin.noMatch': 'Ningún usuario coincide.',
  'admin.confirmPromote': '¿Ascender a {name} a {role}?',
  'admin.confirmRemove': '¿Quitar a {name} del grupo? Ya no podrá iniciar sesión.',
  'admin.loadError': 'No se pudieron cargar los usuarios.',
  'admin.actionError': 'La acción falló.',
};
