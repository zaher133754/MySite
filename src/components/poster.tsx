import Image from "next/image";
import figure from "../../public/images/figure.webp";
import { Contacts } from "./contacts";
import { ProjectCard } from "./project-card";

export function Poster() {
  return (
    <div className="poster">
      <a href="#main" className="skip-link">К содержанию</a>
      <picture className="poster-background" aria-hidden="true">
        <source media="(max-width: 640px)" srcSet="/images/poster-mobile.webp" />
        {/* Pre-sized art direction variants avoid an image request through the runtime. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/poster-desktop.webp" width={1448} height={1086} alt="" fetchPriority="high" />
      </picture>
      <Contacts />
      <main id="main" tabIndex={-1} className="poster-main relative flex flex-1 flex-col">
        <div className="poster-copy text-center">
          <div className="headline-wrap relative">
            <h1 className="poster-headline">
              <span>Создание и</span>{" "}
              <span>Продвижение сайтов</span>
            </h1>
            <Image
              className="poster-figure"
              src={figure}
              alt=""
              unoptimized
              loading="eager"
            />
          </div>
          <p className="poster-intro mx-auto">
            Более 5 лет помогаю бизнесу получать больше клиентов из поиска, карт и социальных сетей.
            Выстраиваю систему продвижения под задачи бизнеса.
          </p>
        </div>
        <ProjectCard />
      </main>
    </div>
  );
}
