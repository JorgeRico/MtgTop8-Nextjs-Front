"use client";

import { useTranslations } from "next-intl";
import { platformData, Platform } from "@/types/schemas/website/social";
import Link from "next/link";

const Social = () => {
	const t = useTranslations("contact");

	return (
		<div className="contact-card">
			<h2 className="contact-card__title contact-card__title--gold">
				<span className="material-symbols-outlined">hub</span>
				{t("official_channels")}
			</h2>

			<div className="contact-social-list">
				{Object.keys(platformData).map((platform) => {
					const data = platformData[platform as Platform];

					return (
						<Link
							key       = {platform}
							className = "contact-social"
							href      = {data.href}
							rel       = "noreferrer"
							target    = "_blank"
						>
							<span className="contact-social__lead">
								<span
									className="contact-social__icon"
									style={{ background: data.bg, color: data.fg }}
								>
									<span className="material-symbols-outlined">{data.icon}</span>
								</span>
								<span className="contact-social__copy">
									<span className="contact-social__name">{t(data.labelKey)}</span>
									<span className="contact-social__detail">{t(data.detailKey)}</span>
								</span>
							</span>
							<span className="material-symbols-outlined contact-social__external">
								open_in_new
							</span>
						</Link>
					);
				})}
			</div>
		</div>
	);
};

export default Social;