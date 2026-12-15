"use client";

import React, { useState } from "react";
import Link from "next/link";
import { projectPath } from "@/lib/seo";
import { ProjectModal, ProjectData } from "./ProjectModal";
import { ProjectMedia } from "./ProjectMedia";
import {
	ArrowUpRight,
	Github,
} from "lucide-react";

interface ProjectsProps {
	projects?: ProjectData[];
}

export function Projects({ projects = [] }: ProjectsProps) {
	const [selectedProject, setSelectedProject] = useState<ProjectData | null>(
		null,
	);

	const parseTech = (techString: string): string[] => {
		try {
			return JSON.parse(techString);
		} catch {
			return [];
		}
	};

	return (
		<section
			id="projects"
			className="py-24 relative border-t border-portfolio-border"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<div className="portfolio-reveal portfolio-heading-group flex flex-col md:flex-row md:items-end justify-between mb-16">
					<div>
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-portfolio-accent bg-portfolio-accent/5 border border-portfolio-accent/20 mb-3">
							<span>03 | A FEW THINGS I'VE BUILT</span>
						</div>
						<h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-portfolio-text">
							Things I've Brought to Life.
						</h2>
						<p className="text-sm sm:text-base text-portfolio-secondary mt-2 max-w-xl">
							Production full-stack platforms, virtualized high-frequency
							dashboards, and applied AI systems built with Next.js, TypeScript,
							Python, and modern databases.
						</p>
					</div>
				</div>

				{/* Editorial Layout: First 2 Asymmetric Featured Projects */}
				<div className="space-y-10 mb-12">
					{projects.slice(0, 2).map((project, idx) => {
						const techs = parseTech(project.technologies);
						const isEven = idx % 2 === 0;

						return (
							<div
								key={project.id}
								className="portfolio-card portfolio-reveal group relative rounded-3xl bg-portfolio-surface border border-portfolio-border hover:border-portfolio-accent/40 p-6 sm:p-10 shadow-sm hover:shadow-portfolio"
							>
								<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
									{/* Project Info */}
									<div
										className={`lg:col-span-7 ${isEven ? "order-1" : "order-1 lg:order-2"}`}
									>
										<div className="flex items-center gap-3 mb-4">
											<span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-portfolio-accent/5 text-portfolio-accent border border-portfolio-accent/20">
												{project.status}
											</span>
											<span className="text-xs font-mono text-portfolio-secondary">
												Case Study 0{idx + 1}
											</span>
										</div>

										<h3 className="text-2xl sm:text-3xl font-bold text-portfolio-text tracking-tight mb-3 group-hover:text-portfolio-accent transition-colors">
											<Link href={projectPath(project.slug)} prefetch={false}>
											  {project.title}
											</Link>
										</h3>

										<p className="text-sm sm:text-base text-portfolio-secondary leading-relaxed mb-6">
											{project.summary}
										</p>

										{/* Tech chips */}
										<div className="flex flex-wrap gap-2 mb-8">
											{techs.slice(0, 5).map((tech, i) => (
												<span
													key={i}
													className="portfolio-chip px-3 py-1 rounded-lg text-xs font-mono font-medium bg-portfolio-elevated border border-portfolio-border text-portfolio-text"
												>
													{tech}
												</span>
											))}
										</div>

										{/* Actions */}
										<div className="flex items-center gap-4">
											<button
												onClick={() => setSelectedProject(project)}
												className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full portfolio-button-primary bg-portfolio-fill text-portfolio-on-fill text-xs sm:text-sm font-medium shadow-portfolio"
											>
												<span>Case Study Details</span>
												<ArrowUpRight className="w-4 h-4" />
											</button>

											{project.githubUrl && (
												<a
													href={project.githubUrl}
													target="_blank"
													rel="noopener noreferrer"
													className="portfolio-button inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-portfolio-border bg-portfolio-elevated text-portfolio-text text-xs sm:text-sm font-medium hover:border-portfolio-accent/40"
												>
													<Github className="w-4 h-4" />
													<span>GitHub</span>
												</a>
											)}
										</div>
									</div>

									{/* Visual Preview / Minimal Editorial Canvas */}
									<div
										className={`lg:col-span-5 ${isEven ? "order-2" : "order-2 lg:order-1"}`}
									>
										<ProjectMedia
											thumbnail={project.thumbnail}
											title={project.title}
											onOpen={() => setSelectedProject(project)}
											className="aspect-[16/10]"
											fallback={
												<button
													type="button"
													aria-label={`View ${project.title} case study`}
													onClick={() => setSelectedProject(project)}
													className="portfolio-project-preview cursor-pointer w-full text-left relative aspect-[16/10] rounded-2xl bg-portfolio-elevated border border-portfolio-border p-6 flex flex-col justify-between overflow-hidden group-hover:border-portfolio-accent/50 transition-all duration-300"
												>
													<span className="flex items-center justify-between">
														<span className="flex items-center gap-1.5">
															<span className="w-2.5 h-2.5 rounded-full bg-portfolio-danger/80" />
															<span className="w-2.5 h-2.5 rounded-full bg-portfolio-fill/80" />
															<span className="w-2.5 h-2.5 rounded-full bg-portfolio-success/80" />
														</span>
														<span className="text-[11px] font-mono text-portfolio-secondary">
															{idx === 0
																? "Full-Stack Architecture"
																: "Digital Twin Simulation"}
														</span>
													</span>

													<span className="block py-4">
														<span className="block text-xs font-mono text-portfolio-accent mb-1">
															System Highlight:
														</span>
														<span className="text-xs text-portfolio-secondary line-clamp-3">
															{project.problemSolved || project.description}
														</span>
													</span>

													<span className="flex items-center justify-between text-xs text-portfolio-secondary font-mono pt-3 border-t border-portfolio-border/50">
														<span>Click to view breakdown</span>
														<ArrowUpRight className="w-3.5 h-3.5 text-portfolio-accent" />
													</span>
												</button>
											}
										/>
									</div>
								</div>
							</div>
						);
					})}
				</div>

				{/* 4 Additional Grid Projects */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
					{projects.slice(2).map((project, idx) => {
						const techs = parseTech(project.technologies);

						return (
							<div
								key={project.id}
								className="portfolio-card portfolio-reveal p-6 sm:p-8 rounded-3xl bg-portfolio-surface border border-portfolio-border hover:border-portfolio-accent/40 flex flex-col justify-between shadow-sm group"
							>
								<div>
									<div className="flex items-center justify-between mb-4">
										<span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-portfolio-accent/5 text-portfolio-accent border border-portfolio-accent/20">
											{project.status}
										</span>
										<span className="text-xs font-mono text-portfolio-secondary">
											0{idx + 3}
										</span>
									</div>

									<h3 className="text-xl sm:text-2xl font-bold text-portfolio-text tracking-tight mb-2 group-hover:text-portfolio-accent transition-colors">
										<Link href={projectPath(project.slug)} prefetch={false}>
										  {project.title}
										</Link>
									</h3>

									<p className="text-xs sm:text-sm text-portfolio-secondary leading-relaxed mb-6">
										{project.summary}
									</p>

									<ProjectMedia
										thumbnail={project.thumbnail}
										title={project.title}
										onOpen={() => setSelectedProject(project)}
										className="aspect-video mb-6"
									/>

									<div className="flex flex-wrap gap-1.5 mb-6">
										{techs.slice(0, 4).map((tech, i) => (
											<span
												key={i}
												className="portfolio-chip px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-portfolio-elevated border border-portfolio-border text-portfolio-text"
											>
												{tech}
											</span>
										))}
									</div>
								</div>

								<div className="pt-4 border-t border-portfolio-border flex items-center justify-between">
									<button
										onClick={() => setSelectedProject(project)}
										type="button"
										className="portfolio-detail-link inline-flex items-center gap-1.5 text-xs font-semibold text-portfolio-accent transition-colors"
									>
										<span>Read Architecture Specs</span>
										<ArrowUpRight className="w-3.5 h-3.5" />
									</button>

									{project.githubUrl && (
										<a
											href={project.githubUrl}
											target="_blank"
											rel="noopener noreferrer"
											className="portfolio-button p-2 rounded-full border border-portfolio-border text-portfolio-secondary hover:text-portfolio-text"
											title="View GitHub Repository"
										>
											<Github className="w-3.5 h-3.5" />
										</a>
									)}
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* Case Study Modal */}
			<ProjectModal
				project={selectedProject}
				onClose={() => setSelectedProject(null)}
			/>
		</section>
	);
}
