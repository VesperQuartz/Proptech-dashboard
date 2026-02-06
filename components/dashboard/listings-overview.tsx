import { ArrowRight01Icon, GuestHouseIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Case } from "@/components/icons/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { stats1 } from "@/data/menu-item";

export const ListingsOverview = () => {
	return (
		<Card className="overflow-hidden border-[#E4E4E4] p-0 shadow-none">
			<div className="flex items-center justify-between border-b border-[#E4E4E4] bg-[#F9FAFB] px-4 py-3">
				<div className="flex items-center gap-2">
					<HugeiconsIcon
						icon={GuestHouseIcon}
						className="size-5 text-[#4545FE]"
					/>
					<h3 className="text-sm font-medium text-[#292929]">
						Listings Overview
					</h3>
				</div>
				<Button
					variant="link"
					className="h-auto gap-1 p-0 text-xs text-[#4545FE]"
				>
					View all
					<HugeiconsIcon icon={ArrowRight01Icon} size={12} />
				</Button>
			</div>
			<CardContent className="grid grid-cols-3 gap-4 p-4">
				{stats1.map((stat, i) => (
					<div key={i}>
						<p className="mb-1 text-sm text-[#525252]">{stat.label}</p>
						<p className="text-2xl font-semibold text-[#141414]">
							{stat.value}
						</p>
					</div>
				))}
			</CardContent>
		</Card>
	);
};
