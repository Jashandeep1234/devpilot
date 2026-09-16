"use client"
import React, { Suspense, useEffect } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, TerminalSquare } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";
import { useCurrentUser } from "@/hooks/use-auth";

function LoginLoading() {
    return (
        <div className="flex min-h-svh items-center justify-center bg-background">
            <Spinner className="size-8 text-primary" />
        </div>
    )
}

const LoginContent = () => {
    const router = useRouter();
    const params = useSearchParams();
    const error = params.get("error");
    const next = params.get("next") || "/dashboard";

   const {data:user,isLoading}=useCurrentUser();

    useEffect(() => {
        if (user) {
            router.push(next);
        }
    }, [user, router, next]);

    if (isLoading) {
        return <LoginLoading />
    }
// doubtful
    const handleGithubLogin = () => {
        // Redirect to your Spring Boot backend OAuth2 endpoint
        window.location.href = `http://localhost:8080/oauth2/authorization/github?next=${encodeURIComponent(next)}`;
    };

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4 sm:p-8">
            <div className="absolute top-4 right-4 sm:top-8 sm:right-8">
                <ModeToggle />
            </div>

            <div className="w-full max-w-[400px] animate-in fade-in slide-in-from-bottom-4 duration-500 ease-out">
                <div className="mb-8 flex flex-col items-center justify-center text-center">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 shadow-inner backdrop-blur-md">
                        <TerminalSquare className="size-10 text-primary" />
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-foreground">
                        Welcome to DevPilot
                    </h1>
                    <p className="mt-2 text-sm text-muted-foreground">
                        Sign in to access your dashboard and projects
                    </p>
                </div>

                <Card className="border-muted/50 bg-background/60 shadow-xl backdrop-blur-xl">
                    <CardHeader className="space-y-1 pb-4">
                        <CardTitle className="text-xl">Sign in</CardTitle>
                        <CardDescription>
                            Use your GitHub account to continue
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {error && (
                            <Alert variant="destructive" className="animate-in fade-in slide-in-from-top-2">
                                <AlertCircle className="h-4 w-4" />
                                <AlertTitle>Authentication Failed</AlertTitle>
                                <AlertDescription>
                                    {error === "oauth_failed"
                                        ? "GitHub authentication failed or was cancelled."
                                        : "An error occurred during sign in. Please try again."}
                                </AlertDescription>
                            </Alert>
                        )}
                        
                        <button
                            onClick={handleGithubLogin}
                            className={cn(
                                buttonVariants({ variant: "default", size: "lg" }),
                                "w-full group relative overflow-hidden transition-all hover:shadow-md"
                            )}
                        >
                            <span className="absolute inset-0 bg-primary/10 transition-colors group-hover:bg-primary/20" />
                            <GithubIcon className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                            Continue with GitHub
                        </button>

                        <div className="relative mt-2 text-center text-xs text-muted-foreground">
                            By continuing, you agree to our{" "}
                            <Link href="/terms" className="underline underline-offset-4 hover:text-primary transition-colors">
                                Terms of Service
                            </Link>{" "}
                            and{" "}
                            <Link href="/privacy" className="underline underline-offset-4 hover:text-primary transition-colors">
                                Privacy Policy
                            </Link>.
                        </div>
                    </CardContent>
                </Card>
            </div>
            
            {/* Decorative background blur elements */}
            <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute -top-[25%] -left-[10%] h-[50%] w-[50%] rounded-full bg-primary/10 blur-[120px]" />
                <div className="absolute -bottom-[25%] -right-[10%] h-[50%] w-[50%] rounded-full bg-primary/10 blur-[120px]" />
            </div>
        </div>
    );
};

export default function LoginPage() {
    return (
        <Suspense fallback={<LoginLoading />}>
            <LoginContent />
        </Suspense>
    );
}
