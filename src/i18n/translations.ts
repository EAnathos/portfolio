export type Lang = 'fr' | 'en';

export const translations = {
	fr: {
		lang: 'fr' as const,
		nav: {
			about: 'À propos',
			skills: 'Compétences',
			projects: 'Projets',
			photography: 'Photographie',
			contact: 'Contact',
			home: 'Accueil',
			macro: 'Macrophotographie',
			other: 'Autres',
		},
		hero: {
			greeting: 'Hello, je suis',
			subtitle:
				"Étudiant en Master Développement Full Stack, je conçois des expériences web solides. À côté de mes études, je fais aussi de la macrophotographie.",
			cta_projects: 'Voir mes projets',
			cta_cv: 'Télécharger mon CV',
			cv_unavailable: 'Je ne suis pas en recherche pour le moment.',
		},
		about: {
			label: 'À propos',
			title: 'Une approche simple, mais exigeante.',
			p1: "Je construis des produits web efficaces, pensés pour durer. J'aime travailler en équipe avec tous les profils afin de transformer une idée en interface lisible, rapide et accessible.",
			p2: "Côté photo, ma passion pour les fourmis m'a conduit à passer l'oeil dans l'objectif pour capturer des moments authentiques de ce qu'on oublie parfois de regarder.",
		},
		skills: {
			label: 'Compétences',
			title: 'Stack technique.',
			evolving: 'En constante évolution.',
			groups: {
				languages: 'Langages',
				web: 'Web & Frameworks',
				databases: 'Bases de données',
				testing: 'Testing & CI/CD',
				tools: 'Outils',
			},
		},
		projects: {
			label: 'Projets',
			title: 'Quelques réalisations.',
			filter_label: 'Filtrer par techno',
			filter_all: 'Tout',
			results: 'projets correspondants',
			featured: 'À la une',
			mocks: {
				capture: "Capture d'écran de",
				compare_sr: 'Comparaison réelle de deux rendus de anathos.me, sous Firefox 152 et Firefox 128, avec la différence détectée encadrée',
				scholar_sr: 'Illustration : notification Discord d’une nouvelle publication',
				scholar_channel: 'veille-biblio',
				scholar_title: 'Nouvelle publication détectée',
				scholar_source: 'Source',
				scholar_watch: 'Taxons suivis',
				scholar_typing: 'Scholar Watcher surveille…',
			},
			descriptions: {
				fangleaf:
					"Jeu coop en ligne dans le navigateur, jusqu'à 4 joueurs par village : on chasse, on apprivoise et on fait évoluer sa meute de monstres. Serveur autoritaire en WebSocket, rendu Canvas 2D sans aucune image.",
				antAnatomy:
					"Atlas anatomique interactif de la fourmi : des planches à explorer structure par structure, des modes Trouver, Nommer et Relier pour s'entraîner, et un glossaire sourcé. En français et en anglais.",
				sunriseCreatures:
					'Série de mods de créatures natifs écrits en Rust pour Sunrise, la réimplémentation de Minecraft : vautour à chevaucher, papillons, cyclope, fées, éléphant… avec modèles, animations, sons et un bestiaire en jeu.',
				antid:
					"Plateforme d'entraînement pour identifier les espèces de fourmis, avec parcours progressifs.",
				puzzle:
					'Puzzle collaboratif multijoueur en temps réel : on rejoint une partie avec un code, sans compte, et on assemble les pièces ensemble.',
				seleniumScreenshot:
					"Outil de régression visuelle : compare le rendu d'un site entre deux versions de Firefox via des scénarios de navigation Selenium.",
				scholarWatcher:
					'Bot Discord de veille bibliographique automatisée : surveille Google Scholar et AntCat pour notifier les nouvelles publications.',
			},
		},
		photo: {
			label: 'Macrophotographie',
			title: 'Un regard sur les détails.',
			subtitle: 'Quand je ne code pas, je photographie des arthropodes dans leur environnement naturel.',
			loupe_hint: 'Passe la souris sur le viseur pour sortir la loupe.',
			cta_portfolio: 'Voir le portfolio photo',
			gear_body: 'Boîtier',
			gear_lens: 'Objectif',
			gear_flash: 'Flash',
			hud_mode: 'MACRO 1:1',
			hud_af: 'AF verrouillé',
			hud_gallery: 'Galerie',
			slide_go: 'Afficher la photo',
			viewfinder_sr: 'Diaporama de macrophotographies',
		},
		contact: {
			label: 'Contact',
			title: 'Parlons de ton projet.',
			subtitle: 'Pour un projet web, une collaboration ou une question, je réponds rapidement.',
			email_label: 'Email',
			subject_label: 'Sujet',
			subject_placeholder: 'Collaboration',
			message_label: 'Message',
			message_placeholder: 'Ton message',
			submit: 'Envoyer',
			sending: 'Envoi en cours…',
			success: 'Message envoyé. Je reviens vers toi rapidement.',
			error: "Impossible d'envoyer le message pour le moment.",
		},
		footer: {
			rights: '© 2026 EAnathos. Tous droits réservés.',
		},
		photography_page: {
			title: 'EAnathos | Photographie',
			description:
				'Portfolio photographique de EAnathos, organisé entre macrophotographie et autres prises de vue.',
			label: 'Portfolio photographique',
			heading: 'Le détail du vivant, en macrophotographie et au-delà.',
			intro:
				'Cette page rassemble mes images par univers. Les noms affichés reprennent le taxon de chaque sujet, dans une présentation simple et cohérente.',
			hero_tagline: 'Le détail du vivant, à 1:1',
			hero_sub:
				'Observation rapprochée des arthropodes et autres petits organismes, la précision de la macro, la passion du terrain.',
			hero_cue: 'Défiler pour faire la mise au point',
			hero_depth_label: 'Profondeur de champ',
			stat_images: 'Images',
			stat_macro: 'Macrophotographies',
			stat_species: 'Espèces',
			macro_title: 'Macrophotographie',
			macro_desc:
				'Une sélection de prises de vue rapprochées autour des arthropodes et autres petits organismes croisés sur le terrain.',
			other_title: 'Autres prises de vue',
			other_desc:
				'Des images plus généralistes, qui prolongent la même recherche de lumière et de détail.',
			specimen_label: 'Fiche du sujet',
			field_authority: 'Autorité taxonomique',
			field_common: 'Nom vernaculaire',
			field_location: "Lieu d'observation",
			field_biology: 'Biologie',
			field_links: 'Références',
			no_meta: 'Fiche détaillée à venir pour ce sujet.',
			lightbox_prev: 'Image précédente',
			lightbox_next: 'Image suivante',
			view_details: 'Voir la fiche',
			contact_heading: 'Intéressé(e) par une image ?',
			contact_text:
				"Tirages, licence d'image, collaboration ou publication scientifique — écrivez-moi directement.",
			contact_cta: 'Me contacter',
		},
	},
	en: {
		lang: 'en' as const,
		nav: {
			about: 'About',
			skills: 'Skills',
			projects: 'Projects',
			photography: 'Photography',
			contact: 'Contact',
			home: 'Home',
			macro: 'Macrophotography',
			other: 'Others',
		},
		hero: {
			greeting: "Hi, I'm",
			subtitle:
				"Master's student in Full Stack Development, I craft solid web experiences. Alongside my studies, I also do macrophotography.",
			cta_projects: 'View my projects',
			cta_cv: 'Download my CV',
			cv_unavailable: 'I am not looking for a job at the moment.',
		},
		about: {
			label: 'About',
			title: 'A simple, yet demanding approach.',
			p1: 'I build efficient web products built to last. I enjoy working with cross-functional teams to turn ideas into readable, fast, and accessible interfaces.',
			p2: "On the photography side, my passion for ants led me to look through the lens and capture authentic moments of what we sometimes forget to notice.",
		},
		skills: {
			label: 'Skills',
			title: 'Tech stack.',
			evolving: 'Always evolving.',
			groups: {
				languages: 'Languages',
				web: 'Web & Frameworks',
				databases: 'Databases',
				testing: 'Testing & CI/CD',
				tools: 'Tools',
			},
		},
		projects: {
			label: 'Projects',
			title: 'Some of my work.',
			filter_label: 'Filter by tech',
			filter_all: 'All',
			results: 'matching projects',
			featured: 'Featured',
			mocks: {
				capture: 'Screenshot of',
				compare_sr: 'A real comparison of two renders of anathos.me, in Firefox 152 and Firefox 128, with the detected difference outlined',
				scholar_sr: 'Illustration: Discord notification about a new publication',
				scholar_channel: 'literature-watch',
				scholar_title: 'New publication detected',
				scholar_source: 'Source',
				scholar_watch: 'Watched taxa',
				scholar_typing: 'Scholar Watcher is watching…',
			},
			descriptions: {
				fangleaf:
					'Online co-op browser game, up to 4 players per village: hunt, tame and evolve your pack of monsters. Authoritative WebSocket server, Canvas 2D rendering with no image assets.',
				antAnatomy:
					'Interactive atlas of ant anatomy: plates to explore structure by structure, Find, Name and Match modes to practise, and a sourced glossary. In French and English.',
				sunriseCreatures:
					'A series of native creature mods written in Rust for Sunrise, the Minecraft reimplementation: a rideable vulture, butterflies, a cyclops, fairies, an elephant… with their own models, animations, sounds and an in-game bestiary.',
				antid: 'Training platform to identify ant species, with progressive learning paths.',
				puzzle:
					'A real-time collaborative multiplayer puzzle: join a game with a code, no account needed, and assemble the pieces together.',
				seleniumScreenshot:
					"Visual regression tool: compares a website's rendering between two Firefox versions through Selenium navigation scenarios.",
				scholarWatcher:
					'Automated bibliographic monitoring Discord bot: watches Google Scholar & AntCat for new publications and sends notifications.',
			},
		},
		photo: {
			label: 'Macrophotography',
			title: 'A focus on details.',
			subtitle: "When I'm not coding, I photograph arthropods in their natural environment.",
			loupe_hint: 'Hover the viewfinder to bring out the loupe.',
			cta_portfolio: 'View photo portfolio',
			gear_body: 'Body',
			gear_lens: 'Lens',
			gear_flash: 'Flash',
			hud_mode: 'MACRO 1:1',
			hud_af: 'AF locked',
			hud_gallery: 'Gallery',
			slide_go: 'Show photo',
			viewfinder_sr: 'Macrophotography slideshow',
		},
		contact: {
			label: 'Contact',
			title: "Let's talk about your project.",
			subtitle: 'For a web project, a collaboration, or a question, I reply quickly.',
			email_label: 'Email',
			subject_label: 'Subject',
			subject_placeholder: 'Collaboration',
			message_label: 'Message',
			message_placeholder: 'Your message',
			submit: 'Send',
			sending: 'Sending…',
			success: 'Message sent. I will get back to you shortly.',
			error: 'Unable to send the message right now.',
		},
		footer: {
			rights: '© 2026 EAnathos. All rights reserved.',
		},
		photography_page: {
			title: 'EAnathos | Photography',
			description:
				"EAnathos's photography portfolio, organized between macrophotography and other shots.",
			label: 'Photography portfolio',
			heading: 'The detail of life, in macro and beyond.',
			intro:
				'This page gathers my images by universe. The names shown use the taxon of each subject, in a simple presentation consistent with the rest of the site.',
			hero_tagline: 'The detail of life, at 1:1',
			hero_sub:
				'Close observation of arthropods and small organisms — the precision of the microscope, the light of the field.',
			hero_cue: 'Scroll to bring into focus',
			hero_depth_label: 'Depth of field',
			stat_images: 'Images',
			stat_macro: 'Macrophotographs',
			stat_species: 'Species',
			macro_title: 'Macrophotography',
			macro_desc:
				'A selection of close-up shots of the insects and small organisms I meet in the field.',
			other_title: 'Other shots',
			other_desc:
				'More general images that continue the same search for light and detail.',
			specimen_label: 'Specimen card',
			field_authority: 'Taxonomic authority',
			field_common: 'Common name',
			field_location: 'Observation location',
			field_biology: 'Biology',
			field_links: 'References',
			no_meta: 'A detailed card for this subject is coming soon.',
			lightbox_prev: 'Previous image',
			lightbox_next: 'Next image',
			view_details: 'View details',
			contact_heading: 'Interested in an image?',
			contact_text:
				'Prints, image licensing, collaboration, or scientific publication — write to me directly.',
			contact_cta: 'Contact me',
		},
	},
} as const;

export type Translations = (typeof translations)['fr'];

export function getTranslations(lang: Lang): Translations {
	return translations[lang] as Translations;
}
