"use client";
import { PortfolioNavbar } from "@/components/navigation/portfolio-navbar";
import { ScrollCurtain } from "@/components/motion/scroll-curtain";
import { BookingProvider } from "@/sections/booking/appointment-booking";
import { PortraitHero } from "@/sections/portfolio/portrait-hero";
import { OrbitAbout } from "@/sections/portfolio/orbit-about";
import {
  ProjectsShowcase,
  sampleProjectGroups,
} from "@/sections/portfolio/projects-showcase";
import {
  SkillsShowcase,
  sampleSkillGroups,
} from "@/sections/portfolio/skills-showcase";
import {
  ExperienceSection,
  sampleExperienceItems,
} from "@/sections/experience/experience-section";
import { CreativeShowcase } from "@/sections/showcase/creative-showcase";
import { PortfolioContact } from "@/sections/portfolio/portfolio-contact";
import { sampleAccordionGalleryItems } from "@/components/ui/accordion-gallery";
import { sampleCircularGalleryItems } from "@/components/ui/circular-gallery";
import type { SocialLink } from "@/components/ui/social-icons";

export interface MotionPortfolioProps {
  ownerName?: string;
  email?: string;
  portrait?: string;
  roles?: string[];
  socials?: SocialLink[];
  introduction?: string;
  quote?: string;
  headline?: string;
  description?: string;
  projects?: typeof sampleProjectGroups;
  skills?: typeof sampleSkillGroups;
  experience?: typeof sampleExperienceItems;
  clips?: typeof sampleAccordionGalleryItems;
  posts?: typeof sampleCircularGalleryItems;
  bookingEndpoint?: string;
  contactEndpoint?: string;
}
const links = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "Experience",
  "Showcase",
].map((label) => ({ label, href: "#" + label.toLowerCase() }));

export function MotionPortfolio({
  ownerName = "Alex Rivera",
  email = "hello@example.com",
  portrait,
  roles = ["Product developer", "Interface designer", "Film editor"],
  socials,
  introduction = "I build web applications for creative teams. My work moves between design systems, production code and the editing room.",
  quote = "A useful tool should leave more time for the work you love.",
  headline = "I build tools for people who tell stories.",
  description = "I turn sketches into working software and raw footage into short films.",
  projects = sampleProjectGroups,
  skills = sampleSkillGroups,
  experience = sampleExperienceItems,
  clips = sampleAccordionGalleryItems,
  posts = sampleCircularGalleryItems,
  bookingEndpoint,
  contactEndpoint,
}: MotionPortfolioProps) {
  return (
    <BookingProvider
      ownerName={ownerName}
      contactEmail={email}
      endpoint={bookingEndpoint}
    >
      <div className="relative overflow-x-clip bg-background text-foreground">
        <div className="sticky top-0 z-[80]">
          <PortfolioNavbar
            brand={ownerName}
            brandHref="#home"
            links={links}
            ctaLabel="Let’s connect"
            ctaHref="#contact"
          />
        </div>
        <ScrollCurtain id="home" zIndex={10}>
          <PortraitHero
            image={{ src: portrait, alt: ownerName }}
            greeting="Hi there, I’m"
            title={ownerName}
            typingRoles={roles}
            description={description}
            socials={
              socials ?? [
                { label: "Email", href: "mailto:" + email, platform: "mail" },
              ]
            }
            primaryCta={{ label: "Pick a time to talk", href: "#book" }}
          />
        </ScrollCurtain>
        <ScrollCurtain id="about" zIndex={20} overlapPrev>
          <OrbitAbout
            greetingName={ownerName.split(" ")[0]}
            roleTitle={headline}
            intro={introduction}
            quote={quote}
            avatar={{ src: portrait, alt: ownerName }}
            email={email}
          />
        </ScrollCurtain>
        <ScrollCurtain
          id="projects"
          zIndex={30}
          overlapPrev
          trackHeightClass="h-[520svh]"
          itemCount={projects.reduce((n, g) => n + g.items.length, 0)}
          activeEnd={0.74}
        >
          {({ activeIndex, selectIndex }) => (
            <ProjectsShowcase
              groups={projects}
              activeIndex={activeIndex}
              onSelectIndex={selectIndex}
            />
          )}
        </ScrollCurtain>
        <ScrollCurtain
          id="skills"
          zIndex={40}
          overlapPrev
          trackHeightClass="h-[360svh]"
          itemCount={skills.length}
          activeEnd={0.62}
        >
          {({ activeIndex, selectIndex }) => (
            <SkillsShowcase
              skills={skills}
              activeIndex={activeIndex}
              onSelectIndex={selectIndex}
            />
          )}
        </ScrollCurtain>
        <ScrollCurtain
          id="experience"
          zIndex={50}
          overlapPrev
          trackHeightClass="h-[340svh]"
          itemCount={experience.length}
          activeEnd={0.62}
        >
          {({ activeIndex, selectIndex }) => (
            <ExperienceSection
              items={experience}
              activeIndex={activeIndex}
              onSelectIndex={selectIndex}
            />
          )}
        </ScrollCurtain>
        <ScrollCurtain
          id="showcase"
          zIndex={60}
          overlapPrev
          trackHeightClass="h-[620svh]"
          itemCount={clips.length + posts.length}
          activeEnd={0.78}
        >
          {({ activeIndex, selectIndex }) => (
            <CreativeShowcase
              clips={clips}
              posts={posts}
              activeIndex={activeIndex}
              onSelectIndex={selectIndex}
            />
          )}
        </ScrollCurtain>
        <ScrollCurtain
          id="contact"
          zIndex={70}
          overlapPrev
          trackHeightClass="h-[100svh]"
          compactOnExit={false}
        >
          <PortfolioContact email={email} endpoint={contactEndpoint} />
        </ScrollCurtain>
      </div>
    </BookingProvider>
  );
}
