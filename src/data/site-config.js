import logoLight from '../assets/images/Saasdesk-logo.svg';
import logoDark from '../assets/images/Saasdesk-logo-white.svg';

// Single source of truth for every site-wide value (name, logo, social/app
// links, contact info, copyright). Import `siteConfig` wherever one of these
// is needed instead of hardcoding it again in a component — that's how a
// developer customizing this template rebrands it in one place.
export const siteConfig = {
	name: 'Saasdesk',
	logo: {
		light: logoLight,
		dark: logoDark,
	},
	social: {
		facebook: 'https://www.facebook.com/',
		instagram: 'https://www.instagram.com/',
		linkedin: 'https://www.linkedin.com/',
	},
	contact: {
		email: 'hello@example.com',
		phone: '123-456-7890',
	},
	appLinks: {
		apple: 'https://www.apple.com/in/app-store/',
		googlePlay: 'https://play.google.com/',
	},
	copyright: {
		company: 'RNN Studio',
		year: 2026,
	},
};
