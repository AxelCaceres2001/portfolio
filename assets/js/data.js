// Contenido del portafolio.
//
// Cada texto puede ser:
//   - un string, si es igual en ambos idiomas: 'Go'
//   - un objeto { es, en }, si cambia según el idioma.
//
// Para agregar un ítem, sumá un objeto al array `items` de la sección.
// Para agregar una sección nueva, agregá un objeto a SECTIONS y un renderer
// para su `type` en app.js.

export const SECTIONS = [
    {
        id: 'experiencia',
        type: 'timeline',
        title: { es: 'Experiencia', en: 'Experience' },
        path: { es: '/experiencia', en: '/exp' },
        items: [
            {
                when: { es: 'dic. 2022 – Actualidad', en: 'dec. 2022 – Present' },
                title: 'Backend Developer',
                org: { es: 'NEXTSOLUTION', en: 'NEXTSOLUTION' },
                bullets: [
                    {
                        es: 'Desarrollo backend con .NET.',
                        en: 'Backend development with .NET.'
                    },
                    {
                        es: 'Integraciones de pasarelas de pago y servicios de terceros.',
                        en: 'Integration of payment gateways and third-party services.'
                    },
                    {
                        es: 'Diseño y desarrollo de API REST con autenticación y autorización JWT.',
                        en: 'Design and development of REST APIs with JWT authentication and authorization.'
                    },
                    {
                        es: 'Soporte técnico y resolución de incidencias.',
                        en: 'Technical support and issue resolution.'
                    }
                ]
            },
            {
                when: { es: '2026 – Actualidad', en: '2026 – Present' },
                title: { es: 'Desarrollador Freelance', en: 'Freelance Developer' },
                bullets: [
                    {
                        es: 'Desarrollo de software de forma independiente.',
                        en: 'Independent software development.'
                    }
                ]
            }
        ]
    },
    {
        id: 'proyectos',
        type: 'projects',
        title: { es: 'Proyectos', en: 'Projects' },
        path: { es: '/proyectos', en: '/projects' },
        items: [
            {
                id: 'centro-sinclair',
                title: { es: 'App Centro Sinclair', en: 'Centro Sinclair App' },
                description: {
                    es: 'Aplicación móvil para visualización de resultados de exámenes médicos.',
                    en: 'Mobile app for visualizing medical exam results.'
                },
                // Imágenes del carrusel (rutas locales o URLs).
                images: [
                    './assets/images/centro-sinclair-1.webp',
                    './assets/images/centro-sinclair-2.webp'
                ],
                // Muestra las imágenes completas, sin recortar (para capturas verticales).
                contain: true,
                // Video de YouTube (opcional). Ej: 'https://www.youtube.com/watch?v=ID'
                video: '',
                chips: [
                    { label: 'Python', icon: 'python' },
                    { label: 'PostgreSQL', icon: 'postgresql' },
                    { label: 'React Native', icon: 'react' },
                    { label: 'Tailwind CSS', icon: 'tailwind' }
                ],
                live: 'https://play.google.com/store/apps/details?id=ar.com.centrosinclair.app&hl=es_AR'
            },
            {
                id: 'ingles-integrativo',
                title: { es: 'Ingles Integrativo', en: 'Ingles Integrativo' },
                description: {
                    es: 'Página web para el curso de inglés integrativo de Monica Zuccolli.',
                    en: 'Landing page for Monica Zuccolli integrative English course.'
                },
                images: [
                    './assets/images/ingles-integrativo-1.png'
                ],
                video: '',
                chips: [
                    { label: 'HTML', icon: 'html' },
                    { label: 'JavaScript', icon: 'javascript' },
                    { label: 'CSS', icon: 'css' }
                ],
                live: 'https://inglesintegrativo.com/'
            },
            {
                id: 'rick-and-morty-fanatics',
                title: { es: 'Rick and Morty Fanatics', en: 'Rick and Morty Fanatics' },
                description: {
                    es: 'Página web para fanáticos de Rick and Morty con información de la API oficial.',
                    en: 'Landing page for Rick and Morty fans with official API information.'
                },
                images: [
                    './assets/images/rick-and-morty-fanatics-1.png',
                    './assets/images/rick-and-morty-fanatics-2.png',
                    './assets/images/rick-and-morty-fanatics-3.png'
                ],
                video: '',
                chips: [
                    { label: 'React', icon: 'react' },
                    { label: 'TypeScript', icon: 'typescript' }
                ],
                repo: 'https://github.com/AxelCaceres2001/rick-and-morty-fanatics',
                live: 'https://rick-and-morty-fanatics.vercel.app/'
            },
        ]
    },
    {
        id: 'educacion',
        type: 'timeline',
        title: { es: 'Educación', en: 'Education' },
        path: { es: '/educacion', en: '/education' },
        items: [
            {
                when: '2019 - 2022',
                title: { es: 'Técnico Superior en Programación', en: 'Senior Technician in Programming' },
                org: { es: 'UTN (Universidad Tecnológica Nacional)', en: '(UTN) National Technological University' }
            }
        ],
        // Cursos y capacitaciones, debajo de los títulos formales.
        extra: {
            title: { es: 'Formación extra', en: 'Additional training' },
            items: [
                { title: { es: 'Curso de C# y .NET', en: 'C# and .NET course' }, org: 'UTN' },
                { title: { es: 'Curso de C#', en: 'C# course' }, org: 'Píldoras Informáticas' },
                { title: { es: 'Curso de Python', en: 'Python course' }, org: 'Píldoras Informáticas' },
                { title: { es: 'Curso completo de React (MERN)', en: 'Complete React course (MERN)' }, org: 'Fernando Herrera' },
                { title: { es: 'Curso de CSS', en: 'CSS course' }, org: 'AlexCG Design' }
            ]
        }
    },
    {
        id: 'conocimientos',
        type: 'knowledge',
        title: { es: 'Conocimientos', en: 'Skills' },
        path: { es: '/conocimientos', en: '/skills' },
        // Lo que mejor domino: es el único bloque con distintivo.
        specialty: {
            title: { es: 'C# y .NET', en: 'C# and .NET' },
            icon: 'csharp',
            items: [
                { label: '.NET' },
                { label: 'ASP.NET' },
                { label: 'Blazor' },
                { label: '.NET Framework' },
                { label: 'WPF' },
                { label: 'WinForms' },
                { label: 'SQL Server' }
            ]
        },
        others: [
            {
                title: 'Python',
                items: [
                    { label: 'Django REST Framework' },
                    { label: 'FastAPI' }
                ]
            },
            {
                title: { es: 'TypeScript y JavaScript', en: 'TypeScript and JavaScript' },
                items: [
                    { label: 'React' },
                    { label: 'Node.js' }
                ]
            },
            {
                title: 'SQL',
                items: [
                    { label: 'PostgreSQL' }
                ]
            },
            {
                title: { es: 'HTML y CSS', en: 'HTML and CSS' },
                items: [
                    { label: 'Tailwind CSS' }
                ]
            },
            // Sin `items`: se muestra solo el nombre.
            { title: 'Java' }
        ],
        tools: [
            {
                title: { es: 'Bases de datos', en: 'Databases' },
                items: [
                    { label: 'SQL Server' },
                    { label: 'PostgreSQL' },
                    { label: 'Redis' },
                    { label: 'SQL Server Management Studio' }
                ]
            },
            {
                title: { es: 'Despliegue y CI/CD', en: 'Deployment and CI/CD' },
                items: [
                    { label: 'Docker' },
                    { label: 'GitHub Actions' },
                    { label: 'IIS (Internet Information Services)' }
                ]
            },
            {
                title: { es: 'Documentación y pruebas de API', en: 'API docs and testing' },
                items: [
                    { label: 'OpenAPI' },
                    { label: 'Swagger' },
                    { label: 'Postman' },
                    { label: 'Hoppscotch' }
                ]
            },
            {
                title: { es: 'Control de versiones', en: 'Version control' },
                items: [
                    { label: 'Git' },
                    { label: 'GitHub' },
                    { label: 'TortoiseSVN' }
                ]
            },
            {
                title: { es: 'Asistentes de IA', en: 'AI assistants' },
                items: [
                    { label: 'Claude Code' },
                    { label: 'Codex CLI' },
                    { label: 'OpenCode' },
                    { label: 'GitHub Copilot CLI' }
                ]
            }
        ]
    }
];

// Iconos: a cada clave (data-icon) asignale un SVG en texto o una ruta de imagen.
// Si una clave no está acá, se usa el icono genérico de app.js.
export const ICONS = {
    docker: './assets/icons/docker.svg',
    redis: './assets/icons/redis.svg',
    github: './assets/icons/github.svg',
    linkedin: './assets/icons/linkedin.svg',
    mail: './assets/icons/mail.svg',
    csharp: './assets/icons/csharp.svg',
    python: './assets/icons/python.svg',
    java: './assets/icons/java.svg',
    typescript: './assets/icons/typescript.svg',
    javascript: './assets/icons/javascript.svg',
    sql: './assets/icons/sql.svg',
    nosql: './assets/icons/nosql.svg',
    php: './assets/icons/php.svg',
    html: './assets/icons/html.svg',
    css: './assets/icons/css.svg',
    react: './assets/icons/react.svg',
    postgresql: './assets/icons/postgresql.svg',
    tailwind: './assets/icons/tailwind.svg'
};
