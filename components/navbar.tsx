"use client";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { useMenuStore } from "@/store";

export const NavBar = () => {
	const menus = useMenuStore();
	console.log("items", menus.items);
	return (
		<div className="flex min-h-16.75 items-center justify-center gap-10 px-19.5">
			{menus.items?.map((menu) => {
				const Icon = menu.icon;
				return (
					<Button
						key={menu.id}
						variant={menu.isActive ? "default" : "link"}
						onClick={() => menus.toggelActive(menu.id)}
						className={clsx(
							`w-42.5 h-9.5 no-underline text-xl`,
							menu.isActive
								? "bg-[#176D58]/15 hover:bg-[#176D58]/15 text-[#176D58]"
								: "text-[#3D3D3D]",
						)}
					>
						<Icon className="size-7.5" />
						{menu.name}
					</Button>
				);
			})}
		</div>
	);
};
