import ContactPanel from "@/components/contact-panel";
import ExperienceTimeline from "@/components/experience-timeline";
import Footer from "@/components/footer";
import Header from "@/components/header";
import Hero from "@/components/hero";
import ProjectGallery from "@/components/project-gallery";
import Section from "@/components/section";
import ServicesGrid from "@/components/services-grid";
import SkillGrid from "@/components/skill-grid";
import Testimonials from "@/components/testimonials";

const HomePage = () => (
  <div className="flex-1">
    <Header />
    <main>
      <Hero />
      <Section
        id="about"
        eyebrow="Introduction"
        title="Strategic full-stack developer focused on shaping purposeful products."
        description="I help fast-moving teams translate complex problems into intuitive,
        performant interfaces. From product discovery to production-grade delivery,
        I thrive at the intersection of product, design, and engineering."
      >
        <div className="grid gap-6 lg:grid-cols-[1.3fr,1fr]">
          <div className="card space-y-4 text-sm text-slate-300">
            <p>
              Over the past seven years, I&apos;ve led teams shipping SaaS platforms,
              design systems, and marketing sites that reach millions of visitors.
              My approach pairs deep empathy for end-users with pragmatic engineering
              practices. The result is velocity without sacrificing craft.
            </p>
            <p>
              I love partnering with founders, product teams, and designers who value
              iteration, purposeful storytelling, and accessibility from day one.
            </p>
          </div>
          <div className="card space-y-3 text-sm text-slate-300">
            <h3 className="text-base font-semibold text-white">Capabilities</h3>
            <ul className="grid gap-2">
              {[
                "Front-end leadership and architecture",
                "Design system strategy and implementation",
                "Full-stack product development",
                "Creative coding & motion design",
                "Technical discovery and audits"
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Section
        id="skills"
        eyebrow="Expertise"
        title="Stacks and systems I ship with."
        description="From modern front-end architecture to production-ready infrastructure, I pick the right tools for the job."
      >
        <SkillGrid />
      </Section>
      <Section
        id="projects"
        eyebrow="Case studies"
        title="Recent projects guiding teams from idea to launch."
        description="Selected collaborations highlighting strategy, design systems, frontend craft, and measurable impact."
      >
        <ProjectGallery />
      </Section>
      <Section
        id="services"
        eyebrow="Engagements"
        title="High-touch services designed for ambitious product teams."
        description="Choose the partnership model that aligns with your roadmap, or reach out for something bespoke."
      >
        <ServicesGrid />
      </Section>
      <Section
        id="experience"
        eyebrow="Journey"
        title="Trusted by product-led startups and scale-ups."
        description="I embed with teams as a strategic partner, balancing fast iteration with long-term maintainability."
      >
        <ExperienceTimeline />
      </Section>
      <Section
        id="testimonials"
        eyebrow="Feedback"
        title="What collaborators say."
      >
        <Testimonials />
      </Section>
      <Section
        id="contact"
        eyebrow="Next steps"
        title="Tell me about your vision."
        description="Share the outcomes you want to achieve. I’ll follow up within two business days with next steps."
      >
        <ContactPanel />
      </Section>
    </main>
    <Footer />
  </div>
);

export default HomePage;
