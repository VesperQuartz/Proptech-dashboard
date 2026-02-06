"use client";

import {
	ChartAverageIcon,
	Settings03Icon,
	Sorting05Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Calendar1 } from "@/components/icons/icons";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";

type BudgetModalProps = {
	open: boolean;
	onOpenChangeAction: (open: boolean) => void;
};

export const BudgetModal = ({
	open,
	onOpenChangeAction: onOpenChange,
}: BudgetModalProps) => {
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="max-w-md overflow-hidden border-none bg-[#FBFCFC] p-0 shadow-2xl">
				<div className="relative flex min-h-60 flex-col items-center justify-center bg-[#0A1F2F] p-12">
					<div className="rounded-2xl border border-white/5 bg-white/10 p-4 shadow-inner backdrop-blur-sm">
						<Calendar1 className="size-16 text-white" />
					</div>
				</div>

				<div className="space-y-8 bg-white p-8">
					<div className="space-y-6">
						<div className="flex items-start gap-4">
							<div className="mt-1">
								<HugeiconsIcon
									icon={Sorting05Icon}
									size={20}
									className="text-[#3D3D3D]"
								/>
							</div>
							<div className="space-y-1">
								<h3 className="text-base leading-tight font-semibold text-[#191919]">
									Set up annual budgets by account category
								</h3>
								<p className="text-sm leading-relaxed text-[#606060]">
									Allocate funds across income and expense lines with full
									visibility.
								</p>
							</div>
						</div>

						<div className="flex items-start gap-4">
							<div className="mt-1">
								<HugeiconsIcon
									icon={ChartAverageIcon}
									size={20}
									className="text-[#3D3D3D]"
								/>
							</div>
							<div className="space-y-1">
								<h3 className="text-base leading-tight font-semibold text-[#191919]">
									Track actuals vs budget in real time
								</h3>
								<p className="text-sm leading-relaxed text-[#606060]">
									See how your community is performing against plan, month by
									month.
								</p>
							</div>
						</div>

						<div className="flex items-start gap-4">
							<div className="mt-1">
								<HugeiconsIcon
									icon={Settings03Icon}
									size={20}
									className="text-[#3D3D3D]"
								/>
							</div>
							<div className="space-y-1">
								<h3 className="text-base leading-tight font-semibold text-[#191919]">
									Adjust figures and forecast with ease
								</h3>
								<p className="text-sm leading-relaxed text-[#606060]">
									Edit amounts, apply percentage changes, or roll forward last
									year&apos;s data—all in one place.
								</p>
							</div>
						</div>
					</div>

					<Button
						className="h-12 w-full rounded-full bg-[#191919] text-base font-medium text-white shadow-lg hover:bg-black"
						onClick={() => onOpenChange(false)}
					>
						Create Budget
					</Button>
				</div>
			</DialogContent>
		</Dialog>
	);
};
