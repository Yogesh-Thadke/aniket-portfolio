// src/components/Hero.jsx
import React from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import useAssets from "../hooks/useAssets";

export const Hero = () => {
  const assets = useAssets();
  const profilePhotos = assets?.profile?.photos || [];
  const rotateX = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 140, damping: 22 });
  const apertureX = useSpring(useMotionValue(0), { stiffness: 55, damping: 24 });
  const apertureY = useSpring(useMotionValue(0), { stiffness: 55, damping: 24 });
  const apertureRotateX = useSpring(useMotionValue(0), { stiffness: 55, damping: 24 });
  const apertureRotateY = useSpring(useMotionValue(0), { stiffness: 55, damping: 24 });
  const prefersReducedMotion = useReducedMotion();

  // Main featured profile photo
  const mainPhoto = profilePhotos[1] || profilePhotos[0];

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    rotateX.set(y * -8);
    rotateY.set(x * 10);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const handleScenePointerMove = (event) => {
    if (prefersReducedMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    apertureX.set(x * -24);
    apertureY.set(y * -18);
    apertureRotateX.set(y * -11);
    apertureRotateY.set(x * 14);
  };

  const resetScene = () => {
    apertureX.set(0);
    apertureY.set(0);
    apertureRotateX.set(0);
    apertureRotateY.set(0);
  };

  return (
    <section
      className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gray-950 px-6 py-16 md:px-16"
      onPointerMove={handleScenePointerMove}
      onPointerLeave={resetScene}
    >
      <div className="hero-grain absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="hero-glow hero-glow-primary absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none" />
      <div className="hero-glow hero-glow-secondary absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none" />
      <div className="hero-orbit absolute pointer-events-none" aria-hidden="true" />
      <div className="hero-aperture-anchor pointer-events-none" aria-hidden="true">
        <motion.div
          className="hero-aperture-object"
          style={{
            x: apertureX,
            y: apertureY,
            rotateX: apertureRotateX,
            rotateY: apertureRotateY,
            transformPerspective: 1200,
            transformStyle: "preserve-3d",
          }}
        >
          <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="300" cy="300" r="244" className="aperture-ring aperture-ring-outer" />
            <circle cx="300" cy="300" r="226" className="aperture-ring aperture-ring-dash" />
            <circle cx="300" cy="300" r="190" className="aperture-ring aperture-ring-inner" />
            <circle cx="300" cy="300" r="92" className="aperture-ring aperture-ring-core" />
            <path d="M300 24v74M300 502v74M24 300h74M502 300h74" className="aperture-axis" />
            <path d="m105 105 52 52m286 286 52 52m0-390-52 52m-286 286-52 52" className="aperture-axis" />
            <g className="aperture-blades">
              <path d="M300 151c38 4 73 23 98 52l-66 55c-10-12-22-20-37-23z" />
              <path d="M300 151c38 4 73 23 98 52l-66 55c-10-12-22-20-37-23z" transform="rotate(60 300 300)" />
              <path d="M300 151c38 4 73 23 98 52l-66 55c-10-12-22-20-37-23z" transform="rotate(120 300 300)" />
              <path d="M300 151c38 4 73 23 98 52l-66 55c-10-12-22-20-37-23z" transform="rotate(180 300 300)" />
              <path d="M300 151c38 4 73 23 98 52l-66 55c-10-12-22-20-37-23z" transform="rotate(240 300 300)" />
              <path d="M300 151c38 4 73 23 98 52l-66 55c-10-12-22-20-37-23z" transform="rotate(300 300 300)" />
            </g>
            <circle cx="300" cy="300" r="8" className="aperture-center" />
          </svg>
        </motion.div>
      </div>

      <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-12 z-10">
        {/* Left Side: Headline & Bio */}
        <motion.div
          className="md:w-1/2 text-center md:text-left"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block uppercase tracking-widest text-indigo-400 font-semibold text-xs md:text-sm mb-3">
            Visual Storyteller & Creator
          </span>
          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-white font-bold leading-tight mb-6">
            Hybrid Photographer &amp; Videographer
          </h1>
          <p className="font-inter text-base sm:text-lg text-gray-300 max-w-lg mb-8 leading-relaxed">
            Capturing emotions through cinematic lenses and timeless frames. Specialized in Fashion, Commercial, Events, and Cinematic Pre-weddings.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hero-cta px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg hover:shadow-indigo-500/25 transition-all"
            >
              Explore Portfolio
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hero-cta px-6 py-3 rounded-full bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 hover:border-gray-500 font-medium transition-all"
            >
              Get In Touch
            </a>
          </div>
        </motion.div>

        {/* Right Side: Big Rectangular Profile Photo Showcase (Clean single photo without corner badge) */}
        <motion.div
          className="md:w-1/2 w-full flex justify-center md:justify-end"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <div className="hero-photo-scene relative w-full max-w-md">
            <motion.div
              className="hero-photo-card relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border border-gray-800 bg-gray-900 group"
              onPointerMove={handlePointerMove}
              onPointerLeave={resetTilt}
              style={{
                rotateX,
                rotateY,
                transformPerspective: 1100,
                transformStyle: "preserve-3d",
              }}
            >
              {mainPhoto ? (
                <img
                  src={mainPhoto}
                  alt="Aniket - Hybrid Photographer & Videographer"
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-500">
                  Loading profile image...
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="hero-viewfinder absolute inset-5 pointer-events-none" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>
              <div className="hero-photo-label absolute top-5 right-5 text-right pointer-events-none">
                <span>ANIKET KADAM</span>
                <span>PHOTOGRAPHY &amp; FILM</span>
              </div>
              <div className="absolute bottom-5 left-5 text-left pointer-events-none">
                <p className="text-white font-playfair font-semibold text-2xl drop-shadow">Aniket Kadam</p>
                <p className="text-indigo-300 text-xs tracking-wider uppercase font-sans mt-0.5">Photographer & Filmmaker</p>
              </div>
            </motion.div>

          </div>
        </motion.div>
      </div>
    </section>
  );
};
