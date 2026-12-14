import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import api from '../../lib/api';
import { useTheme } from '../../context/ThemeContext';
import { useMotionConfig } from '../../hooks/useMotionConfig';
import IntroLoader from '../../components/motion/IntroLoader';
import CustomCursor from '../../components/motion/CustomCursor';
import ScrollReveal from '../../components/motion/ScrollReveal';

import Navbar from '../../components/public/Navbar';
import HeroSection from '../../components/public/HeroSection';
import AboutSection from '../../components/public/AboutSection';
import SkillsSection from '../../components/public/SkillsSection';
import ProjectsSection from '../../components/public/ProjectsSection';
import TimelineSection from '../../components/public/TimelineSection';
import AchievementsSection from '../../components/public/AchievementsSection';
import CertificatesSection from '../../components/public/CertificatesSection';
import BlogSection from '../../components/public/BlogSection';
import TestimonialsSection from '../../components/public/TestimonialsSection';
import ContactSection from '../../components/public/ContactSection';
import Footer from '../../components/public/Footer';

gsap.registerPlugin(ScrollTrigger);

const HeroScene = lazy(() => import('../../three/HeroScene'));
const SkillsOrbit = lazy(() => import('../../three/SkillsOrbit'));

export default function HomePage() {
  const { applySettingsTheme, accent } = useTheme();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { canRender3D, canAnimate, canUseCursor } = useMotionConfig(data?.settings);

  useEffect(() => {
    api.get('/public/portfolio').then((res) => {
      setData(res.data.data);
      applySettingsTheme(res.data.data.settings);
      if (res.data.data.settings?.seoTitle) document.title = res.data.data.settings.seoTitle;
    }).catch((err) => setError(err.message)).finally(() => setLoading(false));
    api.post('/public/views', { path: '/', referrer: document.referrer }).catch(() => {});
  }, []);

  useEffect(() => {
    if (!canAnimate) return;
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); };
  }, [canAnimate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-bg p-8 max-w-7xl mx-auto space-y-8">
        <div className="h-16 rounded-2xl bg-surface animate-pulse" />
        <div className="h-80 rounded-2xl bg-surface animate-pulse" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center p-6 text-center">
        <div className="glass-card rounded-2xl p-8 max-w-md">
          <h1 className="text-xl font-bold text-error">Unable to load portfolio</h1>
          <p className="text-sm text-muted mt-2">{error || 'Backend unavailable.'}</p>
        </div>
      </div>
    );
  }

  const hero3DSlot = canRender3D ? (
    <Suspense fallback={<div className="hero-scene relative aspect-square max-w-md mx-auto animate-pulse" />}>
      <HeroScene primaryColor={accent.primary} secondaryColor={accent.secondary} name={data.profile?.name} />
    </Suspense>
  ) : null;

  const skills3DSlot = canRender3D ? (
    <Suspense fallback={<div className="h-80 rounded-2xl glass-card animate-pulse" />}>
      <SkillsOrbit skills={data.skills} primaryColor={accent.primary} secondaryColor={accent.secondary} />
    </Suspense>
  ) : null;

  return (
    <div className="min-h-screen bg-bg text-text">
      <IntroLoader name={data.profile?.name} enabled={canAnimate} />
      <CustomCursor enabled={canUseCursor} />
      <Navbar name={data.profile?.name} />
      <main>
        <HeroSection profile={data.profile} resumes={data.resumes} hero3DSlot={hero3DSlot} />
        <ScrollReveal><AboutSection profile={data.profile} education={data.education} /></ScrollReveal>
        <ScrollReveal><SkillsSection skills={data.skills} skills3DSlot={skills3DSlot} /></ScrollReveal>
        <ScrollReveal><ProjectsSection projects={data.projects} tiltEnabled={canAnimate} /></ScrollReveal>
        <ScrollReveal><TimelineSection experience={data.experience} education={data.education} /></ScrollReveal>
        <ScrollReveal><AchievementsSection achievements={data.achievements} /></ScrollReveal>
        <ScrollReveal><CertificatesSection certificates={data.certificates} /></ScrollReveal>
        <ScrollReveal><BlogSection posts={data.posts} enabled={data.settings?.showBlogSection} /></ScrollReveal>
        <ScrollReveal><TestimonialsSection testimonials={data.testimonials} enabled={data.settings?.showTestimonialsSection} /></ScrollReveal>
        <ScrollReveal><ContactSection profile={data.profile} /></ScrollReveal>
      </main>
      <Footer profile={data.profile} settings={data.settings} />
    </div>
  );
}
