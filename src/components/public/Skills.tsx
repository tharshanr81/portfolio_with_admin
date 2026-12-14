"use client";

import React, { useState } from "react";
import {
	Code,
	Globe,
	Database,
	Cpu,
	Server,
	Wrench,
	CheckCircle2,
	Sparkles,
} from "lucide-react";

interface Skill {
	id: string;
	name: string;
	icon?: string | null;
	displayOrder: number;
}

interface SkillCategory {
	id: string;
	name: string;
	displayOrder: number;
	skills: Skill[];
}

interface SkillsProps {
	categories?: SkillCategory[];
}

export function Skills({ categories = [] }: SkillsProps) {
	const [activeTab, setActiveTab] = useState<string>("all");

	const getCategoryIcon = (name: string) => {
		switch (name.toLowerCase()) {
			case "frontend development":
				return <Globe className="w-4 h-4 text-portfolio-accent" />;
			case "programming languages":
				return <Code className="w-4 h-4 text-portfolio-accent" />;
			case "backend & automation":
				return <Server className="w-4 h-4 text-portfolio-accent" />;
			case "databases & orm":
				return <Database className="w-4 h-4 text-portfolio-accent" />;
			case "ai, ml & analytics":
				return <Cpu className="w-4 h-4 text-portfolio-accent" />;
			default:
				return <Wrench className="w-4 h-4 text-portfolio-accent" />;
		}
	};

	const displayedCategories =
		activeTab === "all"
			? categories
			: categories.filter((c) => c.id === activeTab);

	return (
		<section
			id="skills"
			className="py-24 relative border-t border-portfolio-border"
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Section Header */}
				<div className="portfolio-reveal flex flex-col md:flex-row md:items-end justify-between mb-12">
					<div>
						<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono text-portfolio-accent bg-portfolio-accent/5 border border-portfolio-accent/20 mb-3">
							<span>02 | What I Work With</span>
						</div>
						<h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-portfolio-text">
							How I Bring Ideas to Life
						</h2>
						<p className="text-sm sm:text-base text-portfolio-secondary mt-2 max-w-xl">
							Organized by architectural domain. Real skills grounded in
							production implementations, coursework, and competitive
							challenges.
						</p>
					</div>

					{/* Category Filter Pills */}
					<div className="flex items-center flex-wrap gap-2 mt-6 md:mt-0">
						<button
							onClick={() => setActiveTab("all")}
							className={`portfolio-button px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
								activeTab === "all"
									? "portfolio-button-primary bg-portfolio-fill text-portfolio-on-fill shadow-portfolio"
									: "bg-portfolio-surface border border-portfolio-border text-portfolio-secondary hover:text-portfolio-text hover:bg-portfolio-elevated"
							}`}
						>
							All Categories
						</button>
						{categories.map((cat) => (
							<button
								key={cat.id}
								onClick={() => setActiveTab(cat.id)}
								className={`portfolio-button px-3.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
									activeTab === cat.id
										? "portfolio-button-primary bg-portfolio-fill text-portfolio-on-fill shadow-portfolio"
										: "bg-portfolio-surface border border-portfolio-border text-portfolio-secondary hover:text-portfolio-text hover:bg-portfolio-elevated"
								}`}
							>
								{getCategoryIcon(cat.name)}
								<span>{cat.name}</span>
							</button>
						))}
					</div>
				</div>

				{/* Categories & Skills Matrix */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{displayedCategories.map((cat) => (
						<div
							key={cat.id}
							className="portfolio-card portfolio-reveal p-6 rounded-2xl bg-portfolio-surface border border-portfolio-border hover:border-portfolio-accent/30 transition-all duration-300 shadow-sm flex flex-col justify-between"
						>
							<div>
								<div className="flex items-center gap-2.5 pb-4 mb-4 border-b border-portfolio-border">
									<div className="w-8 h-8 rounded-lg bg-portfolio-elevated border border-portfolio-border flex items-center justify-center">
										{getCategoryIcon(cat.name)}
									</div>
									<h3 className="font-semibold text-base text-portfolio-text">
										{cat.name}
									</h3>
								</div>

								{/* Skills Chips */}
								<div className="flex flex-wrap gap-2">
									{cat.skills.map((skill) => (
										<div
											key={skill.id}
											className="portfolio-chip inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-portfolio-elevated border border-portfolio-border/80 text-xs font-medium text-portfolio-text hover:border-portfolio-accent/40 transition-colors"
										>
											<CheckCircle2 className="w-3.5 h-3.5 text-portfolio-accent" />
											<span>{skill.name}</span>
										</div>
									))}
								</div>
							</div>

							<div className="mt-6 pt-4 border-t border-portfolio-border/60 flex items-center justify-between text-xs text-portfolio-secondary font-mono">
								<span>{cat.skills.length} verified technologies</span>
								<span className="text-portfolio-accent">Production ready</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
