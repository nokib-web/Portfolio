import { FaReact, FaHtml5, FaCss3Alt, FaJs, FaPython, FaGitAlt, FaDocker, FaAws, FaFigma } from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTailwindcss,
  SiTypescript,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiPostgresql,
  SiPrisma,
  SiFirebase,
  SiStripe,
  SiNestjs,
  SiVercel,
  SiRedis,
  SiZod,
} from 'react-icons/si';
import { Workflow, Layers, Gauge } from 'lucide-react';
import { IDENTITY, SHARED_PROJECTS } from './siteContent';

// Keep `codeLink` alias for backward compatibility with older components
export const projects = SHARED_PROJECTS.map((project) => ({
  ...project,
  tech: project.techStack,
  codeLink: project.githubLink,
}));

export const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', icon: <FaReact />, level: 'Hooks & Context' },
      { name: 'Next.js', icon: <SiNextdotjs />, level: 'App Router & SSR' },
      { name: 'TypeScript', icon: <SiTypescript />, level: 'Typed Apps' },
      { name: 'Tailwind CSS', icon: <SiTailwindcss />, level: 'Design Systems' },
      { name: 'JavaScript', icon: <FaJs />, level: 'ESNext & Async' },
      { name: 'HTML5', icon: <FaHtml5 />, level: 'Semantic Markup' },
      { name: 'CSS3', icon: <FaCss3Alt />, level: 'Grid & Flex' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', icon: <SiNodedotjs />, level: 'REST APIs' },
      { name: 'Express.js', icon: <SiExpress />, level: 'API Architecture' },
      { name: 'NestJS', icon: <SiNestjs />, level: 'Structured Backend' },
      { name: 'Python', icon: <FaPython />, level: 'Scripting' },
    ],
  },
  {
    category: 'Database',
    items: [
      { name: 'MongoDB', icon: <SiMongodb />, level: 'Mongoose & Aggregations' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, level: 'Relational SQL' },
      { name: 'Prisma', icon: <SiPrisma />, level: 'ORM & Schemas' },
      { name: 'Redis', icon: <SiRedis />, level: 'Caching' },
    ],
  },
  {
    category: 'Infrastructure',
    items: [
      { name: 'Vercel', icon: <SiVercel />, level: 'Frontend & Serverless' },
      { name: 'Firebase', icon: <SiFirebase />, level: 'Auth & Hosting' },
      { name: 'Docker', icon: <FaDocker />, level: 'Containers' },
      { name: 'AWS', icon: <FaAws />, level: 'S3 & EC2' },
    ],
  },
  {
    category: 'Automation',
    items: [
      { name: 'Git', icon: <FaGitAlt />, level: 'Version Control' },
      { name: 'Stripe', icon: <SiStripe />, level: 'Payments & Webhooks' },
      { name: 'Zod', icon: <SiZod />, level: 'Schema Validation' },
      { name: 'Workflows', icon: <Workflow className="w-[18px] h-[18px]" />, level: 'API Integrations' },
    ],
  },
  {
    category: 'Design',
    items: [
      { name: 'Figma', icon: <FaFigma />, level: 'UI Collaboration' },
      { name: 'UI Systems', icon: <Layers className="w-[18px] h-[18px]" />, level: 'Responsive Layouts' },
      { name: 'Performance', icon: <Gauge className="w-[18px] h-[18px]" />, level: 'SEO & Core Web Vitals' },
    ],
  },
];

export const problemSolvingLinks = IDENTITY.problemSolving;
