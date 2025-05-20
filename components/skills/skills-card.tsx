import {
  SiAmazonaws,
  SiBootstrap,
  SiCss3,
  SiExpress,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMui,
  SiNestjs,
  SiNetlify,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

const skillsUnsorted = [
  {
    name: "Typescript",
    description:
      "Enhance JavaScript with static types, making code more understandable and reliable.",
    rating: 5,
    icon: (
      <SiTypescript
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-blue-400"
      />
    ),
  },
  {
    name: "Javascript",
    description:
      "Create interactive and dynamic web experiences with the versatile scripting language.",
    rating: 5,
    icon: (
      <SiJavascript
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-yellow-400"
      />
    ),
  },
  {
    name: "Next.js",
    description:
      "Effortlessly build dynamic apps with routing, layouts, loading UI, and API routes.",
    rating: 5,
    icon: <SiNextdotjs size={50} className="transition-colors duration-300" />,
  },
  {
    name: "Nest.js",
    description:
      "Create scalable and modular applications with a progressive Node.js framework.",
    rating: 4,
    icon: (
      <SiNestjs
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-red-600"
      />
    ),
  },
  {
    name: "React",
    description:
      "Craft interactive user interfaces using components, state, props, and virtual DOM.",
    rating: 5,
    icon: (
      <SiReact
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-sky-400"
      />
    ),
  },
  {
    name: "Node.js",
    description:
      "Run JavaScript on the server side, enabling dynamic and responsive applications.",
    rating: 5,
    icon: (
      <SiNodedotjs
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-green-600"
      />
    ),
  },
  {
    name: "Tailwind CSS",
    description:
      "Design beautiful, modern websites faster with a utility-first CSS framework.",
    rating: 5,
    icon: (
      <SiTailwindcss
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-teal-400"
      />
    ),
  },
  {
    name: "React Native",
    description:
      "Develop cross-platform mobile apps using React for consistent and engaging experiences.",
    rating: 4,
    icon: (
      <SiReact
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-sky-400"
      />
    ),
  },
  {
    name: "GraphQL",
    description:
      "Fetch data precisely with a powerful query language for APIs and runtime execution.",
    rating: 4,
    icon: (
      <SiGraphql
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-pink-500"
      />
    ),
  },
  {
    name: "express.js",
    description:
      "Build web applications and APIs quickly using a fast, unopinionated Node.js framework.",
    rating: 5,
    icon: (
      <SiExpress
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200"
      />
    ),
  },
  {
    name: "MongoDB",
    description:
      "Store and retrieve data seamlessly with a flexible and scalable NoSQL database.",
    rating: 5,
    icon: (
      <SiMongodb
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-green-500"
      />
    ),
  },
  {
    name: "PostgreSQL",
    description:
      "Manage and organize relational databases efficiently for data-driven applications.",
    rating: 2,
    icon: (
      <SiPostgresql
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-blue-400"
      />
    ),
  },
  {
    name: "Redux",
    description:
      "Manage app state effectively using a predictable and centralized state container.",
    rating: 4,
    icon: (
      <SiRedux
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-purple-500"
      />
    ),
  },
  {
    name: "Socket.io",
    description:
      "Enable real-time, bidirectional communication between clients and servers effortlessly.",
    rating: 3,
    icon: (
      <SiSocketdotio
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200"
      />
    ),
  },
  {
    name: "AWS",
    description:
      "Utilize Amazon Web Services to build and deploy scalable, reliable, and secure applications.",
    rating: 3,
    icon: (
      <SiAmazonaws
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-orange-400"
      />
    ),
  },
  {
    name: "HTML 5",
    description:
      "Structure web content beautifully with the latest version of HyperText Markup Language.",
    rating: 4,
    icon: (
      <SiHtml5
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-orange-500"
      />
    ),
  },
  {
    name: "CSS 3",
    description:
      "Style web pages creatively with the latest iteration of Cascading Style Sheets.",
    rating: 4,
    icon: (
      <SiCss3
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-blue-400"
      />
    ),
  },
  {
    name: "Material UI",
    description:
      "Create stunning and responsive UIs with a popular React UI framework.",
    rating: 4,
    icon: (
      <SiMui
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-blue-500"
      />
    ),
  },
  {
    name: "Bootstrap",
    description:
      "Quickly create responsive and appealing web designs using a popular CSS framework.",
    rating: 2,
    icon: (
      <SiBootstrap
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-purple-400"
      />
    ),
  },
  {
    name: "Netlify",
    description:
      "Manage and organize relational databases efficiently for data-driven applications.",
    rating: 4,
    icon: (
      <SiNetlify
        size={50}
        className="transition-colors duration-300 text-gray-400 group-hover:text-green-400"
      />
    ),
  },
];

export const skills = skillsUnsorted.slice();

export const featuredSkills = skills.slice(0, 6);

type SkillsCardProps = {
  showAll?: boolean;
};

export default function SkillsCard({ showAll = false }: SkillsCardProps) {
  const skillsToShow = showAll ? skills : featuredSkills;

  return (
    <div className="mx-auto grid justify-center gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {skillsToShow.map((skill, id) => (
        <div
          key={id}
          className="group relative overflow-hidden rounded-lg border bg-background p-2 transition hover:border-primary"
        >
          <div className="flex h-[230px] flex-col justify-between rounded-md p-6 sm:h-[230px]">
            <div className="w-fit rounded-full border p-3 transition duration-300 ">
              {skill.icon}
            </div>
            <div className="space-y-2">
              <h3 className="font-bold">{skill.name}</h3>
              <p className="text-sm text-muted-foreground">
                {skill.description}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
