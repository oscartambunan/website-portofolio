import fs from 'fs';
import path from 'path';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import SkillsSection from '@/components/sections/SkillsSection';
import ExperienceSection from '@/components/sections/ExperienceSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import CertificationsSection from '@/components/sections/CertificationsSection';
import GallerySection from '@/components/sections/GallerySection';
import ContactSection from '@/components/sections/ContactSection';
import GalleryContactCurtain from '@/components/sections/GalleryContactCurtain';
import { projects } from '@/data/projects';
import type { ProjectSummary } from '@/types';

export default function Home() {
  const imageCameraDir = path.join(process.cwd(), 'public', 'images', 'photography');
  let cameraImages: string[] = [];
  try {
    const files = fs.readdirSync(imageCameraDir);
    cameraImages = files.filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
  } catch (error) {
    console.error('Error reading gallery directory:', error);
  }

  const projectSummaries: ProjectSummary[] = projects.map((p) => {
    const rawGallery = [
      ...(p.imageUrl ? [p.imageUrl] : []),
      ...(p.galleryImages?.map((g) => g.url) ?? []),
      ...(p.articleSections?.map((s) => s.imageUrl).filter((u): u is string => Boolean(u)) ?? []),
    ];
    const uniqueGallery = Array.from(new Set(rawGallery)).slice(0, 5);

    return {
      slug: p.slug,
      name: p.name,
      nameEn: p.nameEn,
      purpose: p.purpose,
      purposeEn: p.purposeEn,
      overview: null,
      overviewEn: null,
      imageUrl: p.imageUrl,
      galleryUrls: uniqueGallery,
      links: p.links?.filter((l) => Boolean(l.url)) ?? [],
      technologies: p.technologies.slice(0, 4),
      totalTechCount: p.technologies.length,
    };
  });

  return (
    <>
      <Navbar />
      {/* Upper Curtain Layer: lifts cleanly to reveal Contact + Footer underneath */}
      <main className="relative z-10 bg-[#0d0d0d] overflow-x-clip border-b border-[#c5a059]/30 shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection projects={projectSummaries} />
        <CertificationsSection />
      </main>

      {/* True Layered Theater Curtain: Gallery lifts UP directly off Ready to Collaborate -> Contact Form */}
      <GalleryContactCurtain
        gallery={<GallerySection initialImages={cameraImages} />}
        contact={<ContactSection />}
      />
      <Footer />
    </>
  );
}
