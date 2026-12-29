/**
 * Drives the stamp on the "Homo sapiens" card and the note under the hero
 * button. Switch to 'looking' when job hunting.
 */
export type JobStatus = 'hired' | 'looking';
export const jobStatus: JobStatus = 'hired' as JobStatus;

export type SkillGroupId = 'languages' | 'web' | 'databases' | 'testing' | 'tools';

export const skillGroups: { id: SkillGroupId; items: { name: string; url: string }[] }[] = [
	{
		id: 'languages',
		items: [
			{ name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
			{ name: 'JavaScript', url: 'https://developer.mozilla.org/docs/Web/JavaScript' },
			{ name: 'Python', url: 'https://www.python.org/' },
			{ name: 'Java', url: 'https://www.java.com/' },
			{ name: 'Rust', url: 'https://www.rust-lang.org/' }
		]
	},
	{
		id: 'web',
		items: [
			{ name: 'Astro', url: 'https://astro.build/' },
			{ name: 'React', url: 'https://react.dev/' },
			{ name: 'Vue.js', url: 'https://vuejs.org/' },
			{ name: 'Vite', url: 'https://vite.dev/' },
			{ name: 'Node.js', url: 'https://nodejs.org/' },
			{ name: 'Tailwind CSS', url: 'https://tailwindcss.com/' }
		]
	},
	{
		id: 'databases',
		items: [
			{ name: 'MySQL', url: 'https://www.mysql.com/' },
			{ name: 'PostgreSQL', url: 'https://www.postgresql.org/' },
			{ name: 'MongoDB', url: 'https://www.mongodb.com/' },
			{ name: 'Prisma', url: 'https://www.prisma.io/' },
			{ name: 'Drizzle', url: 'https://orm.drizzle.team/' },
			{ name: 'Supabase', url: 'https://supabase.com/' }
		]
	},
	{
		id: 'testing',
		items: [
			{ name: 'Jest', url: 'https://jestjs.io/' },
			{ name: 'Selenium', url: 'https://www.selenium.dev/' },
			{ name: 'Playwright', url: 'https://playwright.dev/' },
			{ name: 'Postman', url: 'https://www.postman.com/' },
			{ name: 'Robot Framework', url: 'https://robotframework.org/' },
			{ name: 'GitHub Actions', url: 'https://github.com/features/actions' },
			{ name: 'Docker', url: 'https://www.docker.com/' }
		]
	},
	{
		id: 'tools',
		items: [
			{ name: 'Git', url: 'https://git-scm.com/' },
			{ name: 'Figma', url: 'https://www.figma.com/' },
			{ name: 'Obsidian', url: 'https://obsidian.md/' },
			{ name: 'Termius', url: 'https://termius.com/' },
			{ name: 'Claude', url: 'https://claude.ai/' }
		]
	}
];

/**
 * Each project has its own staging in ProjectsSection.astro. Ant-ID Training
 * (https://ant-id-training.anathos.me/) is offline for now: its logo and
 * capture are still in assets/projects for when it comes back.
 */
export const projects = {
	antAnatomy: {
		title: 'Ant Anatomy',
		web: 'https://ant-anatomy.anathos.me/',
		github: 'https://github.com/EAnathos/ant-anatomy',
		tags: ['React', 'TypeScript', 'Vite', 'SVG']
	},
	apprentiMyrmecologue: {
		title: "L'apprenti myrmécologue naturaliste",
		web: 'https://apprenti-myrmecologue.anathos.me/',
		github: 'https://github.com/EAnathos/apprenti-myrmecologue',
		tags: ['JavaScript', 'Python', 'PWA', 'GitHub Pages'],
		/** The key, with its first question ("does it have wings?") already answered. */
		answers: {
			yes: 'https://apprenti-myrmecologue.anathos.me/cle.html?r=sttad-2ij',
			no: 'https://apprenti-myrmecologue.anathos.me/cle.html?r=sttad-qwd'
		}
	},
	puzzle: {
		title: 'Puzzle Multiplayer',
		web: 'https://puzzle.anathos.me/',
		github: 'https://github.com/EAnathos/puzzle-multiplayer',
		tags: ['React', 'TypeScript', 'Socket.IO', 'Node.js']
	},
	sunriseCreatures: {
		title: 'Sunrise Creatures',
		github: 'https://github.com/EAnathos/sunrise-creatures',
		tags: ['Rust', 'Minecraft', 'Modding']
	},
	seleniumScreenshot: {
		title: 'Selenium Screenshot Compare',
		web: 'https://pypi.org/project/selenium-screenshot-compare/',
		github: 'https://github.com/EAnathos/selenium-screenshot-compare',
		tags: ['Python', 'Selenium', 'Robot Framework']
	},
	scholarWatcher: {
		title: 'Scholar Watcher',
		github: 'https://github.com/EAnathos/scholarWatcherForDiscord',
		tags: ['TypeScript', 'Discord.js', 'Prisma', 'PostgreSQL']
	}
};

export const photoGear = {
	body: {
		name: 'Olympus OM-D E-M5 Mark II',
		url: 'https://www.olympus-global.com/technology/design/product/omd_em5_mk2.html'
	},
	lens: {
		name: 'Olympus M. Zuiko 60mm F2.8 Macro',
		url: 'https://explore.omsystem.com/fr/fr/m-zuiko-ed-60mm-f2-8-macro'
	},
	flash: { name: 'Godox V350-O', url: 'https://www.godox.com/product-d/V350.html' }
};
