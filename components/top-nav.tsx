"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import * as React from "react";
import { BudgetModal } from "@/components/budget-modal";

const CalendarDrawer = dynamic(
	() =>
		import("@/components/calendar-drawer").then((mod) => mod.CalendarDrawer),
	{ ssr: false },
);

import {
	Calendar,
	Calendar1,
	Logo,
	LogoText,
	Store,
	Telescope,
	Wallet,
} from "@/components/icons/icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export const TopNav = () => {
	const [budgetModalOpen, setBudgetModalOpen] = React.useState(false);
	const [calendarDrawerOpen, setCalendarDrawerOpen] = React.useState(false);

	return (
		<div className="flex min-h-20.5 items-center justify-between bg-[#105B48] px-19.5">
			<div className="cursor-pointer">
				<Link href="/" className="flex gap-4">
					<Logo />
					<LogoText />
				</Link>
			</div>
			<div className="flex items-center gap-5">
				<div className="flex gap-5">
					<Calendar1
						className="cursor-pointer transition-opacity hover:opacity-80"
						onClick={() => setBudgetModalOpen(true)}
					/>
					<Calendar
						className="cursor-pointer transition-opacity hover:opacity-80"
						onClick={() => setCalendarDrawerOpen(true)}
					/>
					<Telescope className="cursor-not-allowed opacity-40 grayscale" />
					<Wallet className="cursor-not-allowed opacity-40 grayscale" />
					<Store className="cursor-not-allowed opacity-40 grayscale" />
				</div>
				<Avatar size="lg" className={"cursor-pointer"}>
					<AvatarImage></AvatarImage>
					<AvatarFallback className="text-xl font-bold text-[#105B48]">
						D
					</AvatarFallback>
				</Avatar>
			</div>

			<BudgetModal
				open={budgetModalOpen}
				onOpenChangeAction={setBudgetModalOpen}
			/>
			<CalendarDrawer
				open={calendarDrawerOpen}
				onOpenChangeAction={setCalendarDrawerOpen}
			/>
		</div>
	);
};
