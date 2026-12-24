/* One place for names, links and settings. Change a value here and every page follows. */
window.SITE = {
  name: 'Lightshift',
  owner: 'Nonofo Productions',
  paypal: 'https://paypal.me/NonofoGames',
  paypalNote: 'Lightshift',            // ask donors to type this in the PayPal note so the donation can be counted
  contactEmail: '4negames@gmail.com',                  // e.g. 'hello@yourdomain.com'. Shown on About when set.
  /* Email list. Paste the sign-up form address from your email service (Buttondown, MailerLite, Formspree...).
     While action is null the site shows "coming soon" and collects nothing. */
  newsletter: { action: 'https://buttondown.com/api/emails/embed-subscribe/LightShift', method: 'post', emailField: 'email', hidden: { embed: '1' } },
  /* Giving. partner stays null until a charity is chosen and checked. */
  partner: { name: 'SPCA Vereeniging & Vanderbijlpark', url: 'https://spca-ver.co.za/', pledge: null },
  /* Ledger: update by hand from PayPal activity, only donations that carry the note "Lightshift". */
  ledger: { currency: 'R', received: 0, count: 0, passedOn: 0, updated: '24 Dec 2026' }
};
