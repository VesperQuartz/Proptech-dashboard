import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import { navitems } from "@/data/menu-item";

type MenuItems = (typeof navitems)[number];

type MenuState = {
	items: MenuItems[];
	setItem: (items: MenuItems[]) => void;
	toggelActive: (itemId: number) => void;
	reset: () => void;
};

export const useMenuStore = create<MenuState>()(
	immer((set) => ({
		items: navitems,
		setItem: (items) => set(() => ({ items })),
		toggelActive: (itemId: number) =>
			set((state) => {
				state.items = state.items.map((item) => ({
					...item,
					isActive: itemId === item.id ? true : false,
				}));
			}),
		reset: () => set(() => ({ items: navitems })),
	})),
);
