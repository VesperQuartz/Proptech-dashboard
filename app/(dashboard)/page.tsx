"use client";

import Image from "next/image";
import { ListingsOverview } from "@/components/dashboard/listings-overview";
import { SalesOverview } from "@/components/dashboard/sales-overview";
import { UsersOverview } from "@/components/dashboard/users-overview";

const HighlightCard = ({
	tag,
	title,
	image,
}: {
	tag: string;
	title: string;
	image: string;
}) => {
	return (
		<div className="group relative h-75 overflow-hidden rounded-xl">
			<Image
				src={image}
				alt={title}
				fill
				className="object-cover transition-transform duration-500 group-hover:scale-110"
			/>
			<div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
			<div className="absolute bottom-6 left-6 text-white">
				<p className="mb-1 text-xs font-medium opacity-80">{tag}</p>
				<h3 className="text-lg font-semibold">{title}</h3>
			</div>
			<div className="absolute right-6 bottom-6 flex gap-1">
				<div className="size-1.5 rounded-full bg-white" />
				<div className="size-1.5 rounded-full bg-white/40" />
				<div className="size-1.5 rounded-full bg-white/40" />
				<div className="size-1.5 rounded-full bg-white/40" />
			</div>
		</div>
	);
};

const Page = () => {
	return (
		<main className="min-h-screen bg-[#FBFCFC] p-8 lg:px-20">
			<div className="mb-8">
				<h1 className="text-xl font-semibold text-[#191919]">Welcome, Ahmed</h1>
			</div>

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
				<SalesOverview />

				<div className="flex flex-col gap-6">
					<ListingsOverview />
					<UsersOverview />
				</div>
			</div>

			{/* Bottom Highlights */}
			<div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
				<HighlightCard
					tag="MOST CLICKED"
					title="Urban Prime Plaza Premiere"
					image="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop"
				/>
				<HighlightCard
					tag="MOST WATCHLISTED"
					title="Urban Prime Plaza Premiere"
					image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
				/>
				<HighlightCard
					tag="HOTTEST LISTING"
					title="Urban Prime Plaza Premiere"
					image="https://images.unsplash.com/photo-1460317442991-0ec209397118?q=80&w=1000&auto=format&fit=crop"
				/>
			</div>
		</main>
	);
};

export default Page;

