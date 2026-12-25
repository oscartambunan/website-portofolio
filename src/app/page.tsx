import fs from 'fs';
import path from 'path';
import dynamic from 'next/dynamic';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import { projects } from '@/data/projects';
import type { ProjectSummary } from '@/types';

const CertificationsSection = dynamic(
  () => import('@/components/sections/CertificationsSection'),
  {
    loading: () => <div className="min-h-[580px] w-full" aria-hidden="true" />,
  }
);

const GallerySection = dynamic(
  () => import('@/components/sections/GallerySection'),
  {
    loading: () => <div className="min-h-[500px] w-full" aria-hidden="true" />,
  }
);

const ContactSection = dynamic(
  () => import('@/components/sections/ContactSection'),
  {
    loading: () => <div className="min-h-[460px] w-full" aria-hidden="true" />,
  }
);

export default function Home() {
  const imageCameraDir = path.join(process.cwd(), 'public', 'images', 'photography');
  let cameraImages: string[] = [];
  try {
    const files = fs.readdirSync(imageCameraDir);
    cameraImages = files.filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
  } catch (error) {
    console.error('Error reading gallery directory:', error);
  }

  const projectSummaries: ProjectSummary[] = projects.map((p) => ({
    slug: p.slug,
    name: p.name,
    nameEn: p.nameEn,
    purpose: p.purpose,
    purposeEn: p.purposeEn,
    imageUrl: p.imageUrl,
    technologies: p.technologies.slice(0, 4),
    totalTechCount: p.technologies.length,
  }));

  return (
    <>
      <Navbar />
      {/* Upper Curtain Layer: scrolls away cleanly to reveal Contact + Footer underneath */}
      <main className="relative z-10 bg-[#0d0d0d] overflow-x-clip border-b border-[#c5a059]/30 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection projects={projectSummaries} />
        <CertificationsSection />
        <GallerySection initialImages={cameraImages} />
      </main>

      {/* Danantara-Style Sticky Bottom Reveal Layer */}
      <div className="relative z-0 md:sticky md:bottom-0 bg-[#0a0a0a]">
        <ContactSection />
        <Footer />
      </div>
    </>
  );
}
