export type Lang = 'fr' | 'en';

const fr = {
	lang: 'fr' as Lang,
	home: {
		title: 'Nathaël MARTINELLE | Portfolio',
		description: "Portfolio de Nathaël MARTINELLE, développeur full stack et passionné de macrophotographie."
	},
	nav: {
		label: 'Navigation principale',
		home: 'Accueil',
		about: 'Moi',
		skills: 'Stack',
		projects: 'Projets',
		photography: 'Photos',
		contact: 'Contact',
		specimen: 'Fiche',
		collection: 'Collection'
	},
	hero: {
		line1: "L'ordinaire,",
		line2: 'avec style.',
		intro:
			'Je suis Nathaël MARTINELLE, étudiant en Master Développement Full Stack. Je conçois des expériences web solides et, à côté, je photographie des fourmis de très près.',
		cta: 'Voir mes projets',
		hired: 'Pas de CV à télécharger : je ne suis pas en recherche pour le moment.',
		looking: 'Je suis en recherche de job :',
		looking_link: 'écris-moi',
		image_alt: 'Fourmi du désert Cataglyphis vue de face, sur le sable'
	},
	about: {
		title: "J'aime faire les choses bien.",
		lead: "Et les choses banales, j'aime leur donner du style. Un menu, un bouton, un formulaire : tout le monde en fait, raison de plus pour les soigner.",
		p1: "Je construis des produits web efficaces, pensés pour durer. J'aime travailler en équipe avec tous les profils afin de transformer une idée en interface lisible, rapide et accessible.",
		p2: "Côté photo, ma passion pour les fourmis m'a conduit à passer l'œil dans l'objectif, pour capturer des moments authentiques de ce qu'on oublie parfois de regarder.",
		portrait_alt: "Portrait de Nathaël MARTINELLE",
		card: [
			['Nom vernaculaire', 'Nathaël MARTINELLE'],
			['Milieu', 'Master Développement Full Stack'],
			['Comportement', 'Social, travaille en équipe avec tous les profils'],
			['Signe distinctif', "S'arrête pour regarder les fourmis"]
		],
		stamp: { hired: 'Embauché !', looking: 'En recherche de job' }
	},
	skills: {
		title: 'Ma stack, en livrée.',
		intro:
			"Les cinq rayures viennent de <em>Malacosoma neustria</em>, la livrée des arbres, une chenille que j'ai photographiée à Piré-sur-Seiche.",
		image_alt: 'Chenille à rayures bleues, orange et noires sur un fil métallique',
		groups: {
			languages: 'Langages',
			web: 'Web et frameworks',
			databases: 'Bases de données',
			testing: 'Tests et CI/CD',
			tools: 'Outils'
		}
	},
	projects: {
		title: 'Mes projets',
		intro: 'Six, chacun présenté à sa façon. Deux se manipulent ici même.',
		code: 'Code sur GitHub',
		antAnatomy: {
			text: "Un atlas anatomique interactif de la fourmi : des planches à explorer structure par structure, des modes Trouver, Nommer et Relier pour s'entraîner, et un glossaire sourcé. En français et en anglais.",
			link: "Explorer l'atlas",
			image_alt: "Capture de l'atlas : planche d'une ouvrière Neoponera verenae"
		},
		apprentiMyrmecologue: {
			text: "Un site pour mettre un nom sur les fourmis de France hexagonale et de Corse : une clé d'identification en photos, 284 fiches d'espèces avec leur carte, un comparateur et des exercices. Il s'enregistre sur le téléphone pour servir sur le terrain, sans réseau.",
			link: 'Ouvrir le site',
			question: 'A-t-elle des ailes ?',
			hint: "La première question de la clé. Réponds, et continue l'identification sur le site.",
			yes: 'Oui',
			no: 'Non',
			yes_alt: 'Reine ailée de Camponotus aethiops, de profil',
			no_alt: 'Ouvrière sans ailes de Messor structor, de profil',
			credit: 'Photos : Michele Esposito, AntWeb,'
		},
		puzzle: {
			text: 'Un puzzle collaboratif en temps réel : on rejoint une partie avec un code, sans compte, et on assemble les pièces ensemble.',
			link: 'Jouer à plusieurs',
			assemble: 'Poser les dernières pièces',
			undo: 'Tout défaire'
		},
		sunriseCreatures: {
			text: 'Une série de mods de créatures natifs écrits en Rust pour Sunrise, la réimplémentation de Minecraft : vautour à chevaucher, papillons, cyclope, fées, éléphant… avec modèles, animations, sons et un bestiaire en jeu.',
			image_alt: 'Quatre captures en jeu des créatures de Sunrise Creatures'
		},
		seleniumScreenshot: {
			text: "Un outil de régression visuelle : il compare le rendu d'un site entre deux versions de Firefox, via des scénarios de navigation Selenium. Ici, il a comparé ce site : le bord du tampon change, soit 0,39 % de l'image. Fais glisser pour voir.",
			link: 'Installer depuis PyPI',
			before_alt: "Rendu d'une page sous Firefox 160",
			after_alt: 'Même page sous Firefox 128, différence encadrée',
			slider: 'Position de la comparaison'
		},
		scholarWatcher: {
			text: 'Un bot Discord de veille bibliographique : il surveille Google Scholar et AntCat à ma place, et prévient quand une nouvelle publication sort.',
			channel: 'dans #veille-biblio',
			notification: 'Nouvelle publication détectée',
			source: 'Source',
			taxon: 'Taxon suivi',
			example: 'Exemple de notification'
		}
	},
	photo: {
		title: 'Des bêtes ordinaires, vues de près.',
		text: 'Quand je ne code pas, je photographie des arthropodes dans leur environnement naturel.',
		cta: 'Voir toutes les photos',
		body: 'Boîtier',
		lens: 'Objectif',
		flash: 'Flash',
		diffuser: 'diffuseur'
	},
	contact: {
		title: 'Écris-moi.',
		subject_before: "Bonjour Nathaël, je t'écris à propos de",
		subject_label: 'Sujet',
		subject_placeholder: 'une collaboration',
		message_before: 'En deux mots :',
		message_label: 'Message',
		message_placeholder: 'ton message',
		email_before: 'Tu peux me répondre à',
		email_label: 'Email',
		email_placeholder: 'toi@exemple.fr',
		submit: 'Envoyer',
		idle: 'Je réponds rapidement.',
		sending: 'Envoi en cours…',
		success: 'Message envoyé. Je reviens vers toi rapidement.',
		error: "Impossible d'envoyer le message pour le moment. Tu peux m'écrire à eanathos@gmail.com."
	},
	footer: {
		bye: 'À bientôt.',
		home: "Retour à l'accueil",
		top: 'Remonter'
	},
	photography_page: {
		title: 'Nathaël MARTINELLE | Photographie',
		description:
			"Portfolio photographique de Nathaël MARTINELLE : macrophotographies de fourmis, d'autres arthropodes et de quelques vertébrés.",
		heading: "Ce qu'on oublie de regarder.",
		intro:
			"Observation rapprochée des arthropodes et d'autres petits organismes. Choisis une bête : la page prend ses couleurs.",
		specimen: 'Fiche du sujet',
		photo_of: 'Photo de',
		no_meta: 'Fiche détaillée à venir pour ce sujet.',
		inaturalist: 'Observation sur iNaturalist',
		prev: 'Avant',
		next: 'Après',
		of: 'sur',
		collection: 'Toute la collection',
		filter_label: 'Filtrer les photos',
		filter_all: 'Tout',
		filter_macro: 'Macrophotographie',
		filter_other: 'Autres',
		contact_title: 'Une image te plaît ?',
		contact_text:
			"Tirages, licence d'image, collaboration ou publication scientifique : écris-moi directement.",
		contact_cta: 'Me contacter'
	}
};

export type Translations = typeof fr;

const en: Translations = {
	lang: 'en',
	home: {
		title: 'Nathaël MARTINELLE | Portfolio',
		description: 'Portfolio of Nathaël MARTINELLE, full stack developer and macrophotography enthusiast.'
	},
	nav: {
		label: 'Main navigation',
		home: 'Home',
		about: 'Me',
		skills: 'Stack',
		projects: 'Projects',
		photography: 'Photos',
		contact: 'Contact',
		specimen: 'Specimen',
		collection: 'Collection'
	},
	hero: {
		line1: 'The ordinary,',
		line2: 'with style.',
		intro:
			"I'm Nathaël MARTINELLE, a Master's student in Full Stack Development. I craft solid web experiences and, on the side, I photograph ants from very close up.",
		cta: 'See my projects',
		hired: "No CV to download: I'm not looking for a job at the moment.",
		looking: "I'm looking for a job:",
		looking_link: 'write to me',
		image_alt: 'Cataglyphis desert ant facing the camera on sand'
	},
	about: {
		title: 'I like doing things well.',
		lead: 'And I like giving everyday things some style. A menu, a button, a form: everybody makes them, all the more reason to take care of them.',
		p1: 'I build efficient web products made to last. I enjoy working with people from every background to turn an idea into a readable, fast and accessible interface.',
		p2: 'On the photography side, my passion for ants led me to look through the lens and capture authentic moments of what we sometimes forget to notice.',
		portrait_alt: 'Portrait of Nathaël MARTINELLE',
		card: [
			['Common name', 'Nathaël MARTINELLE'],
			['Habitat', "Master's in Full Stack Development"],
			['Behaviour', 'Social, works in teams with all kinds of people'],
			['Field mark', 'Stops to look at ants']
		],
		stamp: { hired: 'Hired!', looking: 'Open to work' }
	},
	skills: {
		title: 'My stack, in stripes.',
		intro:
			'The five stripes come from <em>Malacosoma neustria</em>, the lackey moth, a caterpillar I photographed in Piré-sur-Seiche, France.',
		image_alt: 'Caterpillar with blue, orange and black stripes on a metal wire',
		groups: {
			languages: 'Languages',
			web: 'Web and frameworks',
			databases: 'Databases',
			testing: 'Testing and CI/CD',
			tools: 'Tools'
		}
	},
	projects: {
		title: 'My projects',
		intro: 'Six of them, each shown in its own way. Two can be played with right here.',
		code: 'Code on GitHub',
		antAnatomy: {
			text: 'An interactive atlas of ant anatomy: plates to explore structure by structure, Find, Name and Match modes to practise, and a sourced glossary. In French and English.',
			link: 'Explore the atlas',
			image_alt: 'Screenshot of the atlas: plate of a Neoponera verenae worker'
		},
		apprentiMyrmecologue: {
			text: 'A website to put a name on the ants of mainland France and Corsica: a photo identification key, 284 species sheets with their maps, a comparison tool and exercises. It can be saved to a phone for use in the field, with no network. In French.',
			link: 'Open the site',
			question: 'Does it have wings?',
			hint: 'The first question of the key. Answer it, and carry on identifying on the site (in French).',
			yes: 'Yes',
			no: 'No',
			yes_alt: 'Winged Camponotus aethiops queen, side view',
			no_alt: 'Wingless Messor structor worker, side view',
			credit: 'Photos: Michele Esposito, AntWeb,'
		},
		puzzle: {
			text: 'A real-time collaborative puzzle: join a game with a code, no account needed, and put the pieces together as a group.',
			link: 'Play together',
			assemble: 'Place the last pieces',
			undo: 'Take it apart'
		},
		sunriseCreatures: {
			text: 'A series of native creature mods written in Rust for Sunrise, the Minecraft reimplementation: a rideable vulture, butterflies, a cyclops, fairies, an elephant… with models, animations, sounds and an in-game bestiary.',
			image_alt: 'Four in-game captures of the creatures from Sunrise Creatures'
		},
		seleniumScreenshot: {
			text: "A visual regression tool: it compares a website's rendering between two Firefox versions, through Selenium navigation scenarios. Here, it compared this very site: the edge of the stamp changes, 0.39% of the image. Drag to see it.",
			link: 'Install from PyPI',
			before_alt: 'A page rendered in Firefox 160',
			after_alt: 'The same page in Firefox 128, with the difference outlined',
			slider: 'Comparison position'
		},
		scholarWatcher: {
			text: 'A Discord bot for literature monitoring: it watches Google Scholar and AntCat for me, and lets me know when a new publication comes out.',
			channel: 'in #literature-watch',
			notification: 'New publication detected',
			source: 'Source',
			taxon: 'Watched taxon',
			example: 'Sample notification'
		}
	},
	photo: {
		title: 'Ordinary creatures, up close.',
		text: "When I'm not coding, I photograph arthropods in their natural environment.",
		cta: 'See all the photos',
		body: 'Body',
		lens: 'Lens',
		flash: 'Flash',
		diffuser: 'diffuser'
	},
	contact: {
		title: 'Write to me.',
		subject_before: "Hi Nathaël, I'm writing about",
		subject_label: 'Subject',
		subject_placeholder: 'a collaboration',
		message_before: 'In a few words:',
		message_label: 'Message',
		message_placeholder: 'your message',
		email_before: 'You can reply to me at',
		email_label: 'Email',
		email_placeholder: 'you@example.com',
		submit: 'Send',
		idle: 'I reply quickly.',
		sending: 'Sending…',
		success: 'Message sent. I will get back to you shortly.',
		error: 'The message could not be sent right now. You can write to me at eanathos@gmail.com.'
	},
	footer: {
		bye: 'See you soon.',
		home: 'Back to home',
		top: 'Back to top'
	},
	photography_page: {
		title: 'Nathaël MARTINELLE | Photography',
		description:
			"Nathaël MARTINELLE's photography portfolio: macro shots of ants, other arthropods and a few vertebrates.",
		heading: 'What we forget to look at.',
		intro:
			'Close observation of arthropods and other small organisms. Pick a creature: the page takes on its colours.',
		specimen: 'Specimen card',
		photo_of: 'Photo of',
		no_meta: 'A detailed card for this subject is coming soon.',
		inaturalist: 'Observation on iNaturalist',
		prev: 'Previous',
		next: 'Next',
		of: 'of',
		collection: 'The whole collection',
		filter_label: 'Filter the photos',
		filter_all: 'All',
		filter_macro: 'Macrophotography',
		filter_other: 'Others',
		contact_title: 'Like one of them?',
		contact_text:
			'Prints, image licensing, collaboration or scientific publication: write to me directly.',
		contact_cta: 'Contact me'
	}
};

const translations: Record<Lang, Translations> = { fr, en };

export function getTranslations(lang: Lang): Translations {
	return translations[lang];
}

/** Localized path: French at the root, English under /en. */
export function localePath(lang: Lang, path: '/' | '/photographie'): string {
	if (lang === 'fr') return path;
	return path === '/' ? '/en' : `/en${path}`;
}
