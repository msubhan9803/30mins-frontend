import { Icons } from "@/components/common/icons";

interface SocialInterface {
  name: string;
  username: string;
  icon: any;
  link: string;
}

export const SocialLinks: SocialInterface[] = [
  {
    name: "Github",
    username: "@msubhan9803",
    icon: Icons.gitHub,
    link: "https://github.com/msubhan9803",
  },
  {
    name: "LinkedIn",
    username: "Mohammad Subhan",
    icon: Icons.linkedin,
    link: "https://www.linkedin.com/in/msubhan9803/",
  },
  {
    name: "Fiverr",
    username: "@msubhan9803",
    icon: Icons.fiverr,
    link: "https://www.fiverr.com/msubhan9803",
  },
  {
    name: "Upwork",
    username: "@msubhan9803",
    icon: Icons.upwork,
    link: "https://www.upwork.com/freelancers/~01f6afcf3df52e0aa3?mp_source=share",
  },
  {
    name: "Email",
    username: "msubhanservices",
    icon: Icons.email,
    link: "mailto:pingme@msubhanservices.com",
  },
];
