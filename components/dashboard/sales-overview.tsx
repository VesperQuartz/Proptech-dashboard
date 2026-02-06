import {
	ArrowDownRight01Icon,
	ArrowUpRight01Icon,
	CircleArrowDown02Icon,
	CircleArrowUp02Icon,
	Download01Icon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SALES_DATA } from "@/data/menu-item";
import { cn } from "@/lib/utils";

const MetricBox = ({
	title,
	value,
	change,
	isPositive,
	color,
}: {
	title: string;
	value: string;
	change: string;
	isPositive: boolean;
	color: "blue" | "green" | "teal" | "red";
}) => {
	const colorClasses = {
		blue: "text-[#4545FE]",
		green: "text-[#12B76A]",
		teal: "text-[#14B8A6]",
		red: "text-[#F04438]",
	};

	return (
		<div className="rounded-xl border border-[#E4E4E4] bg-white p-4">
			<p
				className={cn(
					"mb-2 truncate text-lg font-semibold",
					colorClasses[color],
				)}
			>
				{value}
			</p>
			<div className="flex items-center gap-2">
				<span className="text-[10px] font-medium text-[#3D3D3D]">{title}</span>
				<div
					className={cn(
						"flex items-center gap-0.5 text-[10px]",
						isPositive ? "text-[#12B76A]" : "text-[#F04438]",
					)}
				>
					<HugeiconsIcon
						icon={isPositive ? CircleArrowUp02Icon : CircleArrowDown02Icon}
						size={24}
					/>
					{change}
				</div>
			</div>
		</div>
	);
};

export const SalesOverview = () => {
	return (
		<Card className="border-[#E4E4E4] p-6 shadow-none lg:col-span-2">
			<div className="sm:items-xcenter mb-6 flex flex-col gap-4 sm:flex-row sm:justify-between">
				<div>
					<h2 className="text-lg font-semibold text-[#191919]">
						Sales Overview
					</h2>
					<p className="text-xs text-[#606060]">
						Showing overview Jan 2022 - Sep 2022
					</p>
				</div>
				<div className="flex flex-col-reverse flex-wrap gap-4">
					<div className="flex rounded-lg bg-[#F5F5F5] p-1">
						<Button variant="ghost" size="sm" className="h-8 text-xs">
							1 Week
						</Button>
						<Button variant="ghost" size="sm" className="h-8 text-xs">
							1 Month
						</Button>
						<Button
							variant="secondary"
							size="sm"
							className="h-8 bg-white text-xs font-semibold shadow-sm"
						>
							1 Year
						</Button>
					</div>
					<Button
						variant="outline"
						size="sm"
						className="h-10 gap-2 rounded-xl p-4 hover:bg-[#7255CB]/5"
					>
						View Transactions
					</Button>
				</div>
			</div>

			<div className="grid grid-cols-1 gap-8 md:grid-cols-2">
				<div className="relative flex h-50 w-full items-end gap-2 border-b border-l border-[#E4E4E4] pb-2 pl-2">
					{SALES_DATA.map((data, i) => (
						<div
							key={i}
							className="group flex flex-1 flex-col items-center gap-1"
						>
							<div className="flex h-37.5 w-full items-end justify-center gap-0.5">
								<div
									className="w-1 rounded-t-sm bg-[#4545FE]"
									style={{ height: `${data.blue}%` }}
								/>
								<div
									className="w-1 rounded-t-sm bg-[#12B76A]"
									style={{ height: `${data.green}%` }}
								/>
								<div
									className="w-1 rounded-t-sm bg-[#F04438]"
									style={{ height: `${data.red}%` }}
								/>
							</div>
							<span className="text-[10px] text-[#919191]">{data.month}</span>
						</div>
					))}
					<div className="absolute top-0 -left-8 flex h-full flex-col justify-between py-2 text-[10px] text-[#919191]">
						<span>50m</span>
						<span>40m</span>
						<span>30m</span>
						<span>20m</span>
						<span>10m</span>
						<span>0</span>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-4">
					<MetricBox
						title="Total Inflow"
						value="₦120,000,000.00"
						change="2.5%"
						isPositive={true}
						color="blue"
					/>
					<MetricBox
						title="MRR"
						value="₦50,000,000.00"
						change="2.5%"
						isPositive={true}
						color="green"
					/>
					<MetricBox
						title="Commission Revenue"
						value="₦200,000,000.00"
						change="0.5%"
						isPositive={true}
						color="teal"
					/>
					<MetricBox
						title="GMV"
						value="₦100,000,000.00"
						change="0.5%"
						isPositive={false}
						color="red"
					/>
				</div>
			</div>
		</Card>
	);
};
