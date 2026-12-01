const INFO = {
	main: {
		title: "Masyitha Fahra Nabila | Web Developer & Data Analyst",
		name: "Masyitha Fahra Nabila",
		email: "masyithafahra@gmail.com",
		logo: process.env.PUBLIC_URL + "/logo.jpeg",
	},

	socials: {
		github: "https://github.com/Punyasyitha",
		linkedin: "https://www.linkedin.com/in/masyitha-fahra-nabila-0b09a1257/",
	},

	homepage: {
		title: "Web Developer | Data & Analytics Enthusiast",
		description:
			"Bachelor graduate in Informatics Engineering with a background in web application development using Laravel, along with experience building and testing API integrations using Postman to efficiently connect front-end and back-end systems. I deepened my interest in data through my final project, Aspect-Based Sentiment Analysis (ABSA) on an Internet Service Provider company, where I applied a BERT model and clause segmentation mechanism to analyze customer opinions more accurately and thoroughly. This combination of technical skills in web development and data analysis shapes my career interest in web development and data visualization. I am ready to bring these skills into a professional environment and continue growing within this dynamic industry.",
	},

	about: {
		title: "I'm Masyitha Fahra Nabila",
		description:
			"Informatics Engineering graduate from PENS with hands-on experience in full-stack web development, REST API integration, and database design. My interest in data grew through my final project, an Aspect-Based Sentiment Analysis system using BERT that raised sentiment F1-score from 0.67 to 0.96. I enjoy turning business questions into working systems, and I'm looking to bring both web development and data skills into a professional environment where I can keep growing.",
	},

	articles: {
		title: "Every step has shaped how I think, lead, and build.",
		description:
			"A collection of moments that shaped my growth, from internships and leadership roles to academic milestones.",
	},

	projects: [

		{
			title: "ISPLens (Final Project)",
			description:
				"Aspect-Based Sentiment Analysis system that analyzes 5,116 Instagram comments about Indonesian ISPs across 8 service aspects. A conjunction-based segmentation method separates mixed opinions in a single comment, raising sentiment F1 from 0.67 to 0.96. Results are presented in an interactive Next.js dashboard.",
			logo: process.env.PUBLIC_URL + "/nextjs.png",
			linkText: "View Project",
			link: "https://github.com/Punyasyitha/isplens",
		},

		{
			title: "Room Reservation (Group Project)",
			description:
				"RoomReserve is a web-based room reservation system that helps PENS students book and manage rooms outside regular class schedules. As Front-End Developer, I built the admin-facing management interface, including a dashboard for real-time room availability, active reservations, and booking activity.",
			logo: process.env.PUBLIC_URL + "/laravel.png",
			linkText: "View Project",
			link: "https://github.com/Punyasyitha/reservation-room",
		},

		{
			title: "SafeShield (Final Project)",
			description:
				"Campus reporting system for sexual harassment and assault cases, designed to make the process safe, confidential, and easy to navigate for victims. Features 2 user roles, a 5-stage status tracker, educational modules on rights and procedures (PPKS), and integration with the campus Oracle database via API. Co-registered as an official copyright (HAKI, 2025).",
			logo: process.env.PUBLIC_URL + "/laravel.png",
			linkText: "View Project",
			link: "https://up2k.pens.ac.id/",
		},

		{
			title: "MSJ Rekap Tagihan (Internship)",
			description:
				"Laravel-based billing system built during an internship at PT Multi Spunindo Jaya Tbk. It replaces manual, scattered records with automatic tax and total calculation, plus receipt mutation and reporting features, and includes a built-in link to official tax exchange rates. Database schema designed from scratch.",
			logo: process.env.PUBLIC_URL + "/laravel.png",
			linkText: "View Project",
			link: "https://devxampp8.spunindo.com/msjrekaptagihan/login",
		},

		{
			title: "Ready2Go (Group Project)",
			description:
				"Ready2Go is a mobile app that helps hikers split trip costs and camping necessities fairly among group members. As Front-End Developer in a 7-member team, I turned Figma designs into functional screens using Dart and built the landing page with React JS.",
			logo: process.env.PUBLIC_URL + "/react.png",
			linkText: "View Project",
			link: "https://play.google.com/store/apps/details?id=com.a2.ready2go",
		},

	],
};

export default INFO;