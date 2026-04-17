import firstImage from "@/public/images/Home/first_slider.jpg";
import secondImage from "@/public/images/Home/second_slider.jpg";
import thirdImage from "@/public/images/Home/third_slider.jpg";
import fourthImage from "@/public/images/Home/fourth_slider.jpg";
import fifthImage from "@/public/images/Home/fifth_slider.jpg";

export const homeSlides = [
  {
    title: "Manage menus with a layout that stays clear during busy hours.",
    subtitle: "Keep categories, pricing, and item updates organized so restaurant teams can make changes quickly.",
    image: firstImage,
    badge: "Menu control",
  },
  {
    title: "Track tables and service flow in one simple view.",
    subtitle: "Help staff see table status, movement, and active dining activity without extra confusion.",
    image: secondImage,
    badge: "Table tracking",
  },
  {
    title: "Handle restaurant orders with a smoother workflow.",
    subtitle: "Give your team a clearer way to follow incoming orders and stay organized during peak time.",
    image: thirdImage,
    badge: "Order handling",
  },
  {
    title: "Keep restaurant operations connected across the day.",
    subtitle: "Bring menus, tables, and order activity together so everyday work feels more structured.",
    image: fourthImage,
    badge: "Daily operations",
  },
  {
    title: "Use a modern dashboard that restaurant staff can learn quickly.",
    subtitle: "A simple and polished interface helps teams spend less time figuring out the system and more time serving customers.",
    image: fifthImage,
    badge: "Staff dashboard",
  },
];

export const homeHighlightsIntro = {
  eyebrow: "Platform Overview",
  title: "Manage the operations that keep restaurant service moving.",
  description:
    "Platter is designed around the areas that matter most in restaurant workflows. This section focuses on the main management features restaurant teams actually use.",
  imageAlt: "Restaurant service and food presentation",
};

export const homeHighlightFeatures = [
  {
    step: "01",
    title: "Staff Management",
    description: "Organize team roles, shifts, and daily coordination in a layout your staff can follow quickly.",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-100",
    icon: "users",
  },
  {
    step: "02",
    title: "Inventory Management",
    description: "Track stock, item planning, and availability with a clearer view for day-to-day restaurant operations.",
    badge: "bg-sky-50 text-sky-700 border-sky-100",
    icon: "inventory",
  },
  {
    step: "03",
    title: "Integration Support",
    description: "Stay ready to connect with the tools your restaurant already depends on across daily service.",
    badge: "bg-indigo-50 text-indigo-700 border-indigo-100",
    icon: "integration",
  },
  {
    step: "04",
    title: "Order Management",
    description: "Follow incoming orders with a cleaner structure built for faster and more reliable service workflows.",
    badge: "bg-sky-50 text-sky-700 border-sky-100",
    icon: "order",
  },
];
