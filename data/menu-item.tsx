import {
	Case,
	CheckNote,
	FoldNote,
	Home,
	Note,
	User,
} from "@/components/icons/icons";

export const navitems = [
	{
		id: 1,
		isActive: false,
		name: "Dashboard",
		href: "/",
		activeColor: "#176D58",
		inactiveColor: "#176D58",
		icon: Home,
	},
	{
		id: 2,
		isActive: false,
		name: "Listings",
		href: "/listings",
		activeColor: "#176D58",
		inactiveColor: "#176D58",
		icon: Case,
	},
	{
		id: 3,
		isActive: false,
		name: "Users",
		href: "/users",
		activeColor: "#176D58",
		inactiveColor: "#176D58",
		icon: User,
	},
	{
		id: 4,
		isActive: false,
		name: "Request",
		href: "/request",
		activeColor: "#176D58",
		inactiveColor: "#176D58",
		icon: Note,
	},
	{
		id: 5,
		isActive: false,
		name: "Applications",
		href: "/applications",
		activeColor: "#176D58",
		inactiveColor: "#176D58",
		icon: FoldNote,
	},
	{
		id: 6,
		isActive: false,
		name: "Tasks",
		href: "/tasks",
		activeColor: "#176D58",
		inactiveColor: "#176D58",
		icon: CheckNote,
	},
];

export const SALES_DATA = [
	{ month: "Jan", blue: 40, green: 30, red: 15 },
	{ month: "Feb", blue: 25, green: 35, red: 20 },
	{ month: "Mar", blue: 30, green: 10, red: 12 },
	{ month: "Apr", blue: 20, green: 28, red: 18 },
	{ month: "May", blue: 15, green: 10, red: 14 },
	{ month: "Jun", blue: 45, green: 50, red: 22 },
	{ month: "Jul", blue: 35, green: 40, red: 25 },
	{ month: "Aug", blue: 38, green: 32, red: 28 },
	{ month: "Sep", blue: 42, green: 45, red: 20 },
];

export const stats = [
	{ label: "Total", value: "20.7k" },
	{ label: "Riders", value: "8.5k" },
	{ label: "Subscribers", value: "7.5k" },
];

export const stats1 = [
	{ label: "Total", value: "1.8k" },
	{ label: "Active", value: "80" },
	{ label: "Archived", value: "1k" },
];
