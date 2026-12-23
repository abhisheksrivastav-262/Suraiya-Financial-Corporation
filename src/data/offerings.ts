import { Activity, BriefcaseBusiness, CarFront, Coins, Flame, HeartPulse, Landmark, LifeBuoy, Plane, Shield, ShieldCheck, Ship, TrendingUp, Umbrella, Users } from "lucide-react";
import { offerings } from "./business";

const icons = [HeartPulse, Activity, Plane, Umbrella, Users, ShieldCheck, TrendingUp, Landmark, Ship, Flame, CarFront, BriefcaseBusiness, Coins, LifeBuoy];
export const serviceOfferings = offerings.map(([name, description], i) => ({
  name, description, slug: name.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-"),
  icon: icons[i] || Shield,
  photo: name === "Advisor Licence" ? "/service-photos/planning.webp" : `/offering-images/${name.toLowerCase().replace(/ & /g, "-").replace(/ /g, "-")}.webp`,
}));
