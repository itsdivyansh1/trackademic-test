import { TrackademicLogo } from "@/components/logo"; // Assuming this path is correct
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { FileText, ChevronsRight, Cpu, BarChart2 } from "lucide-react";

// --- Reusable Terminal Window Component ---
const TerminalWindow = ({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={`bg-[#0D1117]/50 backdrop-blur-sm border border-gray-700/50 font-mono text-sm shadow-2xl shadow-black/50 flex flex-col ${className}`}
  >
    <div className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 border-b border-gray-700/50">
      <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-yellow-500"></div>
      <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
    </div>
    <div className="flex-shrink-0 px-3 py-1.5 text-center border-b border-gray-700/50">
      <p className="text-gray-400">{title}</p>
    </div>
    <div className="p-4 text-gray-200 overflow-y-auto flex-grow">
      {children}
    </div>
  </div>
);

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen w-full bg-background text-foreground">
      {/* Subtle Grid Background */}
      <div className="absolute inset-0 h-full w-full bg-background bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 container mx-auto flex items-center justify-between p-4 bg-background/80 backdrop-blur-sm border-b border-border">
        <TrackademicLogo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href={"/dashboard"}>Log In</Link>
          </Button>
          <Button>
            Request Demo <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <section className="flex-grow flex flex-col items-center justify-center container mx-auto px-4 z-10">
        {/* Hero Section */}
        <section className="text-center py-24 md:py-32">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-tight md:leading-tight">
            The Operating System for
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-pink-500 animate-gradient">
              Academic Intelligence
            </span>
          </h2>
          <p className="mt-6 max-w-xl mx-auto text-lg text-muted-foreground">
            Automate data collection, streamline accreditation, and unlock
            real-time insights into your institution's research and
            achievements.
          </p>
          <div className="mt-8">
            <Button size="lg" asChild>
              <Link href="#how-it-works">
                See The Workflow
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>

        {/* --- THIS IS THE REPLACED "HOW IT WORKS" SECTION --- */}
        <section className="relative grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* --- INPUT WINDOW --- */}
          <TerminalWindow
            title="STEP 1: INPUT"
            className="lg:col-span-1 h-full"
          >
            <div className="flex flex-col items-center justify-center h-full text-center">
              <FileText className="w-16 h-16 text-primary mb-4" />
              <h3 className="font-semibold text-gray-200">Upload Documents</h3>
              <p className="text-xs text-gray-500 mt-1">
                CVs, Certificates, Reports
              </p>
            </div>
          </TerminalWindow>

          {/* --- Static Connector --- */}
          <div className="hidden lg:flex flex-col items-center justify-center">
            <ChevronsRight className="w-12 h-12 text-gray-600" />
          </div>

          {/* --- PROCESSING WINDOW --- */}
          <TerminalWindow
            title="STEP 2: PROCESSING"
            className="lg:col-span-1 h-full"
          >
            <div className="flex flex-col items-center justify-center h-full text-center">
              <Cpu className="w-16 h-16 text-primary mb-4" />
              <h3 className="font-semibold text-gray-200">AI Extracts Data</h3>
              <p className="text-xs text-gray-500 mt-1">NLP & OCR Engine</p>
            </div>
          </TerminalWindow>

          {/* --- Static Connector --- */}
          <div className="hidden lg:flex flex-col items-center justify-center">
            <ChevronsRight className="w-12 h-12 text-gray-600" />
          </div>

          {/* --- OUTPUT WINDOW --- */}
          <TerminalWindow
            title="STEP 3: OUTPUT"
            className="lg:col-span-1 h-full"
          >
            <div className="flex flex-col items-center justify-center h-full text-center">
              <BarChart2 className="w-16 h-16 text-primary mb-4" />
              <h3 className="font-semibold text-gray-200">Generate Reports</h3>
              <p className="text-xs text-gray-500 mt-1">NBA, NAAC, & CVs</p>
            </div>
          </TerminalWindow>
        </section>
        {/* --- END OF REPLACED SECTION --- */}

        {/* Final CTA */}
        <section className="text-center py-24 md:py-32">
          <h3 className="text-3xl md:text-4xl font-bold tracking-tighter">
            Eliminate Manual Work. Focus on Excellence.
          </h3>
          <p className="mt-4 max-w-xl mx-auto text-lg text-muted-foreground">
            Ready to see Trackademic in action? Get a personalized demo for your
            institution.
          </p>
          <div className="mt-8">
            <Button size="lg">Schedule Your Demo</Button>
          </div>
        </section>
      </section>

      {/* Footer */}
      <footer className="container mx-auto p-4 z-10">
        <div className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Trackademic. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
