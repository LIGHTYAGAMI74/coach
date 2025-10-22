import { UserCheck, Edit3, Mic, BarChart } from "lucide-react";

export const howItWorks = [
  {
    title: "Personalized Onboarding",
    description: "Share your career goals and background to receive customized guidance.",
    icon: <UserCheck className="w-8 h-8 text-primary" />,
  },
  {
    title: "Craft Tailored Documents",
    description: "Create and edit resumes and cover letters that reflect your unique strengths.",
    icon: <Edit3 className="w-8 h-8 text-primary" />,
  },
  {
    title: "Interactive Interview Prep",
    description:
      "Engage in AI-driven mock interviews with real-time feedback to enhance your performance.",
    icon: <Mic className="w-8 h-8 text-primary" />,
  },
  {
    title: "Track Your Progress",
    description: "Monitor your growth with detailed analytics and insights.",
    icon: <BarChart className="w-8 h-8 text-primary" />,
  },
];
