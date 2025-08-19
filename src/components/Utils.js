import Level from "./Level";

export let name = 'Pawan Kumar';


export const navBarItems = [
    {
        name : 'HOME',
        href : '#hero'
    },
    {
        name : 'SKILLS',
        href : '#skills'
    },
    {
        name : 'PROJECT',
        href : '#project'
    },
    {
        name : 'CONTACT',
        href : '#contact'
    },
]


export const skillItems = [
    {
        name: 'React',
        icon : '/react.svg',
        level: 90
    },
    {
        name: 'HTML5',
        icon : '/html.svg',
        level: 90
    },
    {
        name: 'CSS3',
        icon : '/css.svg',
        level: 80
    },
    {
        name: 'C++',
        icon : '/cpp.svg',
        level: 80
    },
    {
        name: 'Java',
        icon : '/java.svg',
        level: 75
    },
    {
        name: 'JavaScript',
        icon : '/javascript.svg',
        level: 75
    },
    {
        name: 'TypeScript',
        icon : '/typescript.svg',
        level: 70
    },
    {
        name: 'GitHub',
        icon : '/github.svg',
        level: 70
    },
    {
        name: 'VSCode',
        icon : '/vscode.svg',
        level: 90
    },
    {
        name: 'Git',
        icon : '/git.svg',
        level: 65
    },
    {
        name: 'MongoDB',
        icon : '/mongodb.svg',
        level: 65
    },
    {
        name: 'Redux',
        icon : '/redux.svg',
        level: 75
    },
    
];

export const projectItems = [
    {
        title: 'Bingo Game',
        desc: 'A Game made using HTML, CSS, JS with WebSockets for realtime interaction.',
        techs: ['HTML5', 'CSS3', 'JavaScript'],
        href: 'https://www.github.com/syther-z/Bingo-Game'
    },
    {
        title: 'Xposed Gyroscope',
        desc: 'A Hook that manipulates your Virtual Gyroscope values to enhance it.',
        techs: ['JAVA', 'AndroidSDK', 'lsposed'],
        href: 'https://www.github.com/syther-z/xposedGyro'
    },
    
];


export const contactItems = [
    {
        title: 'Email',
        icon: 'fa-envelope',
        body: 'pawansharma9115078358@gmail.com',
    },
    {
        title: 'Phone',
        icon: 'fa-phone',
        body: '+91-6284-169-981'
    },
    {
        title: 'Location',
        icon: 'fa-location-dot',
        body: 'Chandigarh, India'
    }
];


export const contactServiceId = "";
export const contactTemplateId = "";
export const contactPublicKey = "";