import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'GapMap', description: 'AI-powered academic triage tool that analyzes photos of student work to instantly visualize specific skill gaps against ' };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><head /><body className="bg-slate-950 text-slate-50 antialiased">{children}</body></html>);
}
