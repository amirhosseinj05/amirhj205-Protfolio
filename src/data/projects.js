import projectImage1 from '../assets/admin-dashboard.svg'
import projectImage2 from '../assets/project-2.svg'
import projectImage3 from '../assets/project-3.svg'
import projectImage4 from '../assets/project-4.svg'

// Projects shown in the portfolio grid.
// TODO: replace with your own projects.

export const projects = [
  {
    id: 1,
    title: 'Admin  Dashboard',
    description:
      'A modern, responsive admin dashboard built with React and Bootstrap, featuring data visualization, user management, authentication, and interactive data tables.',
    image: projectImage1,
    imageAlt: 'Screenshot placeholder of the Admin Dashboard project',
    tech: ['React', 'Bootstrap', 'REST API'],
    github: 'https://github.com/amirhosseinj05/Admin-Dashboard',
    demo: 'https://celebrated-lamington-c232ab.netlify.app/login',
    details:
      'Amir Admin is a modern and responsive admin dashboard built with React and Bootstrap, featuring a clean and user-friendly interface. It includes user management, interactive data tables, charts, forms, authentication, and advanced filtering options. Designed with a reusable component structure, it supports desktop, tablet, and mobile devices, with light and dark modes.',
  },
  {
    id: 2,
    title: 'Search Film',
    description:
      'A movie search app built with React, Vite, and Bootstrap that uses the OMDb API to find movies and show their details.',
    image: projectImage2,
    imageAlt: 'Screenshot placeholder of the Task Manager project',
    tech: ['React', 'Bootstrap', 'REST API'],
    github: 'https://github.com/amirhosseinj05/Search-Film',
    demo: 'https://search-filmah.netlify.app/',
    details:
      'A movie search app built with React, Vite, and Bootstrap, powered by the OMDb API. Users can search for any movie, browse results as a card grid, and open a details modal with the plot, genre, director, cast, and IMDb rating. It also includes loading and error states and a favorites list saved in localStorage, so it persists after a page refresh.',
  },
  {
    id: 3,
    title: 'Landing Page',
    description:
      'A responsive clothing store landing page built with React, and Bootstrap, featuring product showcases, testimonials, FAQ, and a contact form.',
    image: projectImage3,
    imageAlt: 'Screenshot placeholder of the Company Landing Page project',
    tech: ['React','HTML', 'CSS', 'Bootstrap'],
    github: 'https://github.com/amirhosseinj05/Landing-page',
    demo: 'https://landing-pageah.netlify.app/',
    details:
      'A responsive landing page for a clothing store, built with React, and Bootstrap. It includes a hero section, product categories, best sellers, customer testimonials, an Instagram-style gallery, an FAQ accordion, and a contact form with client-side validation. All content (products, prices, text, and images) is stored in separate data files, so it can be updated easily without touching the components, and the layout adapts to mobile, tablet, and desktop screens.',
  },
  {
    id: 4,
    title: 'Network Toolkit',
    description:
      'A set of small browser tools for students: a subnet calculator, a DNS lookup explainer and a header inspector.',
    image: projectImage4,
    imageAlt: 'Screenshot placeholder of the Network Toolkit project',
    tech: ['React', 'Bootstrap', 'Networking'],
    github: 'https://github.com/alexcarter-dev/network-toolkit',
    demo: 'https://network-toolkit-demo.vercel.app',
    details:
      'Built during my networking course, this app calculates subnet masks and broadcast addresses from an IP address and shows the result step by step. It helped me connect two of my interests, front-end development and computer networks, and it is the project I am most proud of explaining in interviews.',
  },
]
