// Datos del negocio en la base de EBM (proyecto ebm-agentes). La clave es pública por
// diseño: lo que se puede leer o escribir lo deciden las reglas de la base (RLS).
// name, address, phone y whatsapp son los valores de partida: la web los cambia por los que
// estén guardados en el panel (site_settings) en cuanto carga.
window.SALON = {
  supabaseUrl: 'https://rhjbpkaesobsbnkvioyh.supabase.co',
  supabaseKey: 'sb_publishable_MlzXIojQfbcUDiHUGJ_4wg_lcWCmJ27',
  client: 'natura-salon',
  clientId: 'd394e699-0190-4dd0-bbc5-4da61f224610',
  name: 'Natura Salón',
  short: 'Natura',
  address: 'C/ Los Galeote, 2, Madrid',
  phone: '910235673',
  repo: 'natura-salon',
};
window.SALON.reservas = `${window.SALON.supabaseUrl}/functions/v1/reservas`;
window.SALON.media = (name) => `${window.SALON.supabaseUrl}/storage/v1/object/public/site-media/${window.SALON.clientId}/${name}`;
window.SALON.fmtPhone = (p) => String(p || '').replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
