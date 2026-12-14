"use client";

import React from "react";
import Image from "next/image";
import {
	ArrowDownRight,
	FolderGit2,
	Mail,
	FileDown,
	Sparkles,
	Terminal,
	Code2,
} from "lucide-react";

interface HeroProps {
	name?: string;
	role?: string;
	headline?: string;
	bio?: string;
	avatarUrl?: string | null;
	resumeUrl?: string | null;
	isAvailable?: boolean;
}

export function Hero({
	name = "Tharshan R",
	role = "Frontend & Full-Stack Developer",
	headline = "Architecting Resilient Digital Products & Intelligent Systems",
	bio = "Final-year B.Tech (Honours) Artificial Intelligence & Data Science student. Building production-grade web applications, real-time virtualized dashboards, and machine learning pipelines.",
	avatarUrl = "/uploads/avatar.png",
	resumeUrl = "/resume.pdf",
	isAvailable = true,
}: HeroProps) {
	return (
		<section className="relative min-h-[92vh] flex items-center justify-center pt-28 pb-16 overflow-hidden">
			<div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-portfolio-fill/5 rounded-full blur-[130px] pointer-events-none" />
			<div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-portfolio-fill/5 rounded-full blur-[110px] pointer-events-none" />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
					<div className="lg:col-span-7 flex flex-col items-start text-left">
						<div className="text-4xl sm:text-5xl lg:text-[60px] font-bold tracking-tight text-portfolio-text leading-[1.3] mb-6">
							<span className="portfolio-hero-line block mb-2">Engineering with precision.</span>

							<span className="portfolio-hero-line portfolio-hero-line-second block pb-2 text-portfolio-accent">
								Designing with purpose.
							</span>
						</div>

						<div className="portfolio-hero-enter portfolio-hero-name flex flex-row flex-wrap items-start gap-3 mt-8 mb-7">
							<h1 className="text-xl sm:text-[46px] font-semibold text-portfolio-text italic font-torken uppercase">
								{name}
							</h1>

							<span className="portfolio-chip text-sm sm:text-base font-semibold px-2.5 py-1 rounded-md border border-portfolio-border bg-portfolio-elevated font-mono text-portfolio-secondary">
								{"-->"} {role}
							</span>
						</div>

						<div className="portfolio-hero-enter portfolio-hero-actions flex flex-wrap items-center gap-4 w-full sm:w-auto">
							<a
								href="#projects"
								className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full portfolio-button-primary bg-portfolio-fill text-portfolio-on-fill font-medium text-sm transition-all duration-300 shadow-portfolio hover:shadow-portfolio-hover group"
							>
								<span>Explore Featured Work</span>
								<ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
							</a>

							<a
								href="#contact"
								className="portfolio-button inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-portfolio-border bg-portfolio-surface hover:bg-portfolio-elevated text-portfolio-text font-medium text-sm transition-all duration-300 hover:border-portfolio-accent/40"
							>
								<Mail className="w-4 h-4 text-portfolio-accent" />
								<span>Get in Touch</span>
							</a>

							<a
								href={resumeUrl || "/resume.pdf"}
								target="_blank"
								rel="noopener noreferrer"
								className="portfolio-button inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-portfolio-border bg-portfolio-surface hover:bg-portfolio-elevated text-portfolio-secondary hover:text-portfolio-text font-medium text-sm transition-all duration-300"
							>
								<FileDown className="w-4 h-4" />
								<span>Download CV</span>
							</a>
						</div>

						<div className="portfolio-hero-enter portfolio-hero-stats grid grid-cols-3 gap-6 pt-10 mt-8 border-t border-portfolio-border w-full max-w-lg">
							<div>
								<div className="text-2xl sm:text-3xl font-bold text-portfolio-text font-mono">
									7+
								</div>
								<div className="text-xs text-portfolio-secondary mt-1">
									Projects Built
								</div>
							</div>
							<div>
								<div className="text-2xl sm:text-3xl font-bold text-portfolio-text font-mono">
									1
								</div>
								<div className="text-xs text-portfolio-secondary mt-1">
									Project Excellence Award
								</div>
							</div>
							<div>
								<div className="text-2xl sm:text-3xl font-bold text-portfolio-text font-mono">
									7.69
								</div>
								<div className="text-xs text-portfolio-secondary mt-1">
									B.Tech AI & DS CGPA
								</div>
							</div>
						</div>
					</div>

					<div className="lg:col-span-5 flex justify-center lg:justify-end">
						<div className="portfolio-hero-portrait portfolio-hero-enter relative w-72 sm:w-84 md:w-96 aspect-square group">
							<div className="absolute inset-0 rounded-3xl bg-portfolio-fill/10 blur-2xl group-hover:blur-3xl transition-all duration-500 opacity-70" />

							<div className="relative w-full h-full rounded-3xl border border-portfolio-border bg-portfolio-surface/80 backdrop-blur-xl p-3 shadow-2xl overflow-hidden flex flex-col justify-end">
								<div className="relative w-full h-full rounded-2xl overflow-hidden bg-portfolio-elevated">
									<Image
										src={avatarUrl || "/uploads/avatar.png"}
										alt={name}
										fill
										sizes="(max-width: 768px) 100vw, 400px"
										className="object-cover object-top filter contrast-[1.02] group-hover:scale-105 transition-transform duration-700"
										priority
									/>
								</div>

								<div className="portfolio-portrait-badge absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-portfolio-surface/90 backdrop-blur-md border border-portfolio-border shadow-lg text-xs font-mono text-portfolio-text">
									<Code2 className="w-3.5 h-3.5 text-portfolio-accent" />
									<span>React · Next.js · TS</span>
								</div>

								<div className="portfolio-portrait-badge absolute bottom-6 right-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-portfolio-surface/90 backdrop-blur-md border border-portfolio-border shadow-lg text-xs font-mono text-portfolio-text">
									<Sparkles className="w-3.5 h-3.5 text-portfolio-accent" />
									<span>AI & Data Science</span>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
