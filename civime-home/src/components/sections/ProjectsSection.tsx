import { useRef } from "react";
import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, ProjectCardData } from "../../data/civimeData";
import { FadeIn } from "../motion/FadeIn";
import { LiveProjectButton } from "../CivimeButtons";
import { BlueprintArt } from "../EngineeringVisuals";

interface ProjectCardProps {
  project: ProjectCardData;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

function ProjectCard({ project, index, total, progress }: ProjectCardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const rangeStart = index * (1 / total);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="project-slot">
      <motion.article
        className="project-card"
        style={{
          scale,
          top: `calc(5.5rem + ${index * 28}px)`,
        }}
      >
        <div className="project-card__top">
          <div className="project-card__id">
            <span className="project-card__num">{project.number}</span>
            <div className="project-card__titles">
              <span className="project-card__cat">{project.category}</span>
              <h3>{project.title}</h3>
              <span className="project-card__loc">{project.location}</span>
            </div>
          </div>

          <LiveProjectButton
            href="#how"
            label="Live Project"
            icon={<ArrowUpRight size={16} />}
          />
        </div>

        <div className="project-card__grid">
          <div className="project-card__col1">
            <div className="project-panel project-panel--top">
              <BlueprintArt motif={project.col1Top.motif} accent="#c9df9a" />
              <div className="project-panel__caption">
                <span>{project.col1Top.label}</span>
                <strong>{project.col1Top.metric}</strong>
              </div>
            </div>

            <div className="project-panel project-panel--bottom">
              <BlueprintArt motif={project.col1Bottom.motif} accent="#f26b21" />
              <div className="project-panel__caption">
                <span>{project.col1Bottom.label}</span>
                <strong>{project.col1Bottom.metric}</strong>
              </div>
            </div>
          </div>

          <div className="project-card__col2">
            <div className="project-panel project-panel--tall">
              <BlueprintArt motif={project.col2Tall.motif} accent="#c9df9a" />
              <div className="project-panel__caption">
                <span>{project.col2Tall.label}</span>
                <strong>{project.col2Tall.metric}</strong>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" className="projects-section">
      <FadeIn delay={0} y={40}>
        <h2 className="projects-heading hero-heading">Project</h2>
      </FadeIn>

      <div ref={containerRef} className="projects-stack">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={featuredProjects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}

