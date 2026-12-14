"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp, Github, Linkedin, Mail, ShieldCheck } from "lucide-react";

export function Footer() {
	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<footer className="border-t border-portfolio-border bg-portfolio-canvas py-12 relative">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="portfolio-reveal flex flex-col md:flex-row items-center justify-between gap-6">
					{/* Brand & Copyright */}
					<div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-left">
						<div className="w-7 h-7 rounded-2xl bg-portfolio-fill flex items-center justify-center text-portfolio-on-fill font-bold text-xs shadow-portfolio">
							T
						</div>
						<div>
							<div className="text-sm font-semibold text-portfolio-text">
								Tharshan R
							</div>
							<p className="text-xs text-portfolio-secondary">
								© {new Date().getFullYear()} Tharshan R. All rights reserved.
							</p>
						</div>
					</div>

					{/* Social Links & Back to Top */}
					<div className="flex items-center gap-4">
						<a
							href="https://github.com/tharshanr81"
							target="_blank"
							rel="noopener noreferrer"
							className="portfolio-button p-2 rounded-full border border-portfolio-border text-portfolio-secondary hover:text-portfolio-text hover:bg-portfolio-surface transition-colors"
							title="GitHub Profile"
						>
							<Github className="w-4 h-4" />
						</a>

						<a
							href="https://www.linkedin.com/in/tharshanr81/"
							target="_blank"
							rel="noopener noreferrer"
							className="portfolio-button p-2 rounded-full border border-portfolio-border text-portfolio-secondary hover:text-portfolio-text hover:bg-portfolio-surface transition-colors"
							title="LinkedIn Profile"
						>
							<Linkedin className="w-4 h-4" />
						</a>

						<a
							href="mailto:tharshanr7878@gmail.com"
							className="portfolio-button p-2 rounded-full border border-portfolio-border text-portfolio-secondary hover:text-portfolio-text hover:bg-portfolio-surface transition-colors"
							title="Direct Email"
						>
							<Mail className="w-4 h-4" />
						</a>

						<Link
							href="/admin"
							className="portfolio-button p-2 rounded-full border border-portfolio-border text-portfolio-secondary hover:text-portfolio-accent hover:bg-portfolio-surface transition-colors"
							title="Admin CMS Management"
						>
							<ShieldCheck className="w-4 h-4" />
						</Link>

						<button
							onClick={scrollToTop}
							className="portfolio-button inline-flex items-center justify-center p-2 rounded-full border border-portfolio-border bg-portfolio-surface hover:bg-portfolio-elevated text-portfolio-secondary hover:text-portfolio-text transition-colors ml-2"
							title="Back to Top"
							aria-label="Back to Top"
						>
							<ArrowUp className="w-4 h-4 text-portfolio-accent" />
						</button>
					</div>
				</div>
			</div>
		</footer>
	);
}
