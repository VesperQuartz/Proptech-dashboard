"use client";

import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import React from "react";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Drawer, DrawerContent } from "@/components/ui/drawer";

type CalendarDrawerProps = {
	open: boolean;
	onOpenChangeAction: (open: boolean) => void;
};

export const CalendarDrawer = ({
	open,
	onOpenChangeAction: onOpenChange,
}: CalendarDrawerProps) => {
	const [date, setDate] = React.useState<Date | undefined>(new Date());

	return (
		<Drawer open={open} onOpenChange={onOpenChange} direction="right">
			<DrawerContent className="dark inset-y-0 right-0 left-auto mt-0 flex w-full flex-col rounded-none border-l bg-[#121212] p-0 sm:max-w-md">
				<div className="flex items-center gap-4 border-b border-white/10 p-6">
					<Button
						variant="ghost"
						size="icon"
						className="text-white hover:bg-white/10"
						onClick={() => onOpenChange(false)}
					>
						<HugeiconsIcon icon={ArrowLeft01Icon} size={24} />
					</Button>
					<h2 className="text-xl font-semibold text-white">Calendar</h2>
				</div>

				<div className="flex flex-1 flex-col items-center p-6">
					<Calendar
						mode="single"
						selected={date}
						onSelect={setDate}
						className="w-full border-none bg-transparent! text-white"
						classNames={{
							                            month_caption: "flex justify-center pt-1 relative items-center text-white font-semibold text-lg mb-8",
							                            nav: "flex items-center gap-1 absolute top-0 inset-x-0 justify-between px-2 z-10 pointer-events-none",
							                            button_previous: "text-white opacity-50 hover:opacity-100 transition-opacity pointer-events-auto",
							                            button_next: "text-white opacity-50 hover:opacity-100 transition-opacity pointer-events-auto",
							                            weekday: "text-[#919191] uppercase text-[10px] font-medium tracking-wider flex-1 text-center",
							                            day: "h-12 w-12 text-center text-sm p-0 relative focus-within:relative focus-within:z-20 text-white/80",
							today: "bg-white/10 rounded-lg text-white font-bold",
							selected:
								"bg-[#4545FE] rounded-lg text-white hover:bg-[#4545FE] hover:text-white",
							outside: "text-white/20",
						}}
					/>
				</div>
			</DrawerContent>
		</Drawer>
	);
};
