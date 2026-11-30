import Image from "next/image";
import { project } from "@/lib/site";
import preview from "../../public/images/zhanklodmangal.webp";

export function ProjectCard() {
  return (
    <section className="portfolio" aria-labelledby="portfolio-title">
      <h2 id="portfolio-title" className="portfolio-label">Проекты</h2>
      <a className="project-link block" href={project.url} aria-labelledby="project-name project-action">
        <div className="project-stack">
          <article className="project-paper">
            <Image
              src={preview}
              alt=""
              className="project-preview"
              unoptimized
            />
            <h3 id="project-name" className="project-name">{project.name}</h3>
          </article>
        </div>
        <span id="project-action" className="project-action">Смотреть сайт</span>
      </a>
    </section>
  );
}
