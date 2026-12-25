"use client";

import type { MouseEvent } from "react";
import type { IconType } from "react-icons";
import { BiLogoPostgresql, BiLogoSpringBoot } from "react-icons/bi";
import { DiRedis } from "react-icons/di";
import { FaAngular, FaDocker, FaGitlab, FaJenkins, FaNodeJs, FaReact } from "react-icons/fa6";
import { GrMysql } from "react-icons/gr";
import { IoLogoFirebase } from "react-icons/io5";
import { SiAnsible, SiHuggingface, SiKubernetes, SiMongodb, SiNestjs, SiNextdotjs, SiPytorch, SiTensorflow, SiTypescript } from "react-icons/si";
import { VscAzure } from "react-icons/vsc";

// Same order as skills.groups in content.ts
const technologies: [string, IconType][][] = [
  [["React", FaReact], ["TypeScript", SiTypescript], ["Next.js", SiNextdotjs], ["Angular", FaAngular]],
  [["NestJS", SiNestjs], ["Spring Boot", BiLogoSpringBoot], ["Node.js", FaNodeJs]],
  [["MongoDB", SiMongodb], ["PostgreSQL", BiLogoPostgresql], ["Firebase", IoLogoFirebase], ["MySQL", GrMysql], ["Redis", DiRedis]],
  [["Docker", FaDocker], ["Kubernetes", SiKubernetes], ["Ansible", SiAnsible], ["Azure", VscAzure], ["GitLab", FaGitlab], ["Jenkins", FaJenkins]],
  [["PyTorch", SiPytorch], ["TensorFlow", SiTensorflow], ["Hugging Face", SiHuggingface]],
];

/** Slides the white band in from, or out to, the edge the mouse crossed. */
function slide(e: MouseEvent<HTMLElement>, entering: boolean) {
  const box = e.currentTarget.getBoundingClientRect();
  const edge = `0 ${e.clientY < box.top + box.height / 2 ? -101 : 101}%`;
  e.currentTarget
    .querySelector(".band")!
    .animate({ translate: entering ? [edge, "0 0"] : ["0 0", edge] }, { duration: 500, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "forwards" });
}

export default function Skills({ groups }: { groups: string[] }) {
  return (
    <ul className="skills">
      {groups.map((group, g) => (
        <li key={group} onMouseEnter={(e) => slide(e, true)} onMouseLeave={(e) => slide(e, false)}>
          <h3>{group}</h3>
          <p>{technologies[g].map(([name]) => name).join(" · ")}</p>
          <div className="band" aria-hidden>
            <div>
              {Array.from({ length: 8 }, () => technologies[g]).flat().map(([name, Icon], i) => (
                <span key={i}>{name} <Icon /></span>
              ))}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
