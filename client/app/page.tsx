"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  TerminalSquare,
  Sparkles,
  Database,
  Code2,
  ShieldCheck,
  ArrowRight,
  GitBranch,
  Cpu,
  Zap,
  MessageSquare,
  Layers,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/hooks/use-auth";

export default function HomePage() {
  const router = useRouter();
  const { data: user, isLoading } = useCurrentUser();

  const handleLoginClick = () => {
    router.push("/login");
  };

  const handleDashboardClick = () => {
    router.push(user ? "/dashboard" : "/login");
  };

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-muted/30 text-foreground overflow-x-hidden">
      {/* Decorative ambient background blur elements matching Login Page */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[25%] -left-[10%] h-[50%] w-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -bottom-[25%] -right-[10%] h-[50%] w-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[40%] left-[30%] h-[40%] w-[40%] rounded-full bg-primary/5 blur-[140px]" />
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 w-full border-b border-muted/50 bg-background/60 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 shadow-inner backdrop-blur-md">
              <TerminalSquare className="size-6 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight text-foreground">
              DevPilot
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <ModeToggle />

            {user ? (
              <div className="flex items-center gap-2">
                {/* <button
                  onClick={handleDashboardClick}
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" }),
                    "shadow-sm transition-all hover:shadow-md"
                  )}
                >
                  <LayoutIcon className="mr-1.5 h-4 w-4" />
                  Dashboard
                </button> */}
                <button
                  onClick={handleLoginClick}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "border-muted/50 bg-background/60 hover:text-primary"
                  )}
                >
                  Sign In
                </button>
              </div>
            ) : (
              <button
                onClick={handleLoginClick}
                className={cn(
                  buttonVariants({ variant: "default", size: "sm" }),
                  "group relative overflow-hidden shadow-sm transition-all hover:shadow-md"
                )}
              >
                <span className="absolute inset-0 bg-primary/10 transition-colors group-hover:bg-primary/20" />
                <GithubIcon className="mr-2 h-4 w-4 transition-transform group-hover:scale-110" />
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28 text-center animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
          <div className="mx-auto max-w-3xl space-y-6">
            <Badge
              variant="outline"
              className="border-primary/20 bg-primary/10 text-primary px-3 py-1 text-sm font-medium rounded-full inline-flex items-center gap-1.5 shadow-sm"
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Codebase Intelligence
            </Badge>

            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl text-foreground">
              Chat with your Codebase using <span className="text-primary">DevPilot AI</span>
            </h1>

            <p className="text-base sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Index your GitHub repositories into vector embeddings and get instant, context-aware answers with accurate code line citations powered by Spring AI & Gemini.
            </p>

            {/* Main Call To Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleLoginClick}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "w-full sm:w-auto group relative overflow-hidden px-8 py-6 text-base font-semibold shadow-lg transition-all hover:shadow-xl hover:scale-[1.02]"
                )}
              >
                <span className="absolute inset-0 bg-primary/10 transition-colors group-hover:bg-primary/20" />
                <GithubIcon className="mr-2.5 h-5 w-5 transition-transform group-hover:scale-110" />
                Sign In to DevPilot
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={handleDashboardClick}
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "w-full sm:w-auto border-muted/50 bg-background/60 backdrop-blur-md px-8 py-6 text-base font-medium shadow-sm hover:border-primary/50 hover:bg-background/80 hover:text-primary transition-all"
                )}
              >
                {user ? "Go to Workspace Dashboard" : "View Feature Demo"}
              </button>
            </div>
          </div>
        </section>

        {/* Feature Highlights Grid */}
        <section className="container mx-auto px-4 py-12 sm:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Everything you need to navigate your codebase
            </h2>
            <p className="mt-2 text-muted-foreground text-sm sm:text-base">
              Built with high-performance vector search, background repository chunking, and SSE streaming.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {/* Feature 1 */}
            <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md">
                  <Database className="size-6 text-primary" />
                </div>
                <CardTitle className="text-xl">GitHub Repository Integration</CardTitle>
                <CardDescription>
                 Allows developers to connect their GitHub accounts and access their repositories for code analysis..
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Cosine similarity matching allows DevPilot to locate relevant functions and classes instantly.
              </CardContent>
            </Card>

            {/* Feature 2 */}
            <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md">
                  <MessageSquare className="size-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Real-Time RAG Chat</CardTitle>
                <CardDescription>
                  Ask natural language questions about your repository architecture, bugs, or business logic.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Token-by-token Server-Sent Events (SSE) stream responses directly to your browser.
              </CardContent>
            </Card>

            {/* Feature 3 */}
            <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md">
                  <Code2 className="size-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Precise Code Citations</CardTitle>
                <CardDescription>
                  Every answer includes exact file paths and line ranges so you can verify responses in context.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Directly click citations to navigate line numbers in your codebase view.
              </CardContent>
            </Card>

            {/* Feature 4 */}
            <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md">
                  <GitBranch className="size-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Context-Aware Responses </CardTitle>
                <CardDescription>
                 Generates answers using retrieved repository information rather than relying entirely on general AI knowledge.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Simple one-click login retrieves your repositories and keeps session tokens secure.
              </CardContent>
            </Card>

            {/* Feature 5 */}
            <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md">
                  <Cpu className="size-6 text-primary" />
                </div>
                <CardTitle className="text-xl">Semantic Code Search</CardTitle>
                <CardDescription>
                 Uses vector embeddings to retrieve relevant code sections based on the meaning and context of a query.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Optimized Java reactive processing handles large context windows smoothly.
              </CardContent>
            </Card>

            {/* Feature 6 */}
            <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl transition-all hover:border-primary/30 hover:shadow-2xl">
              <CardHeader className="pb-3">
                <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md">
                  <Zap className="size-6 text-primary" />
                </div>
                <CardTitle className="text-xl">AI-Powered Developer Assistance </CardTitle>
                <CardDescription>
                 Helps developers understand existing codebases and find relevant implementation details.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Track real-time indexing status and file counts right from your project dashboard.
              </CardContent>
            </Card>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="container mx-auto px-4 py-16 sm:px-8">
          <div className="max-w-4xl mx-auto rounded-3xl border border-muted/50 bg-background/60 p-8 sm:p-12 shadow-xl backdrop-blur-xl">
            <div className="text-center mb-10">
              <Badge variant="outline" className="border-primary/20 bg-primary/10 text-primary mb-3">
                Workflow
              </Badge>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                How DevPilot Works
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-xl shadow-inner">
                  1
                </div>
                <h3 className="font-semibold text-lg text-foreground">Sign In</h3>
                <p className="text-sm text-muted-foreground">
                  Authenticate with GitHub to import your repositories into your personal dashboard.
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-xl shadow-inner">
                  2
                </div>
                <h3 className="font-semibold text-lg text-foreground">Index Repo</h3>
                <p className="text-sm text-muted-foreground">
                  DevPilot chunks and stores vector embeddings in PgVector automatically.
                </p>
              </div>

              <div className="flex flex-col items-center space-y-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary font-bold text-xl shadow-inner">
                  3
                </div>
                <h3 className="font-semibold text-lg text-foreground">Ask Questions</h3>
                <p className="text-sm text-muted-foreground">
                  Stream answers and code line citations in real time with Gemini AI.
                </p>
              </div>
            </div>

            {/* Bottom CTA Card Button */}
            <div className="mt-12 text-center">
              <button
                onClick={handleLoginClick}
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "group relative overflow-hidden px-8 py-4 text-base shadow-lg transition-all hover:shadow-xl"
                )}
              >
                <span className="absolute inset-0 bg-primary/10 transition-colors group-hover:bg-primary/20" />
                <GithubIcon className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                Redirect to Login
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-muted/50 bg-background/60 backdrop-blur-xl py-8">
        <div className="container mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10">
              <TerminalSquare className="size-4 text-primary" />
            </div>
            <span className="font-semibold text-foreground">DevPilot</span>
            <span>&copy; {new Date().getFullYear()} All rights reserved.</span>
          </div>

          <div className="flex items-center gap-6">
            <button
              onClick={handleLoginClick}
              className="hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              Sign In
            </button>
            <button
              onClick={handleDashboardClick}
              className="hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              Dashboard
            </button>
            <Link
              href="/privacy"
              className="hover:text-primary transition-colors underline-offset-4 hover:underline"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function LayoutIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 21V9" />
    </svg>
  );
}
