// ============================================================
//  Your business details. Edit here, the whole website updates.
//  Any store field left empty ('') is simply hidden on the site.
// ============================================================
export const SITE = {
  name: 'LiveNature',
  email: 'livewithnature.225@gmail.com',
  instagram: 'https://www.instagram.com/live_with_nature_225?igsh=MXBpeHhkcGo2MWh2Zw==',
  pinterest: 'https://pin.it/2GcJC5kvk',

  // >>> Fill these in so customers can find your store <<<
  store: {
    address: '',   // e.g. 'No. 12, Garden Street, City - 600001'
    phone: '',     // e.g. '+91 98765 43210'
    hours: '',     // e.g. 'Mon–Sat, 9 AM – 7 PM'
    mapLink: '',   // Google Maps link to your store
  },

  // Contact form delivery (EmailJS). Public keys, safe to keep here.
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_lqxec2p',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_oci2at4',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'bY-dvoqF5GZYi2fkO',
  },
};
