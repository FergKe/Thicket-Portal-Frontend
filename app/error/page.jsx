import Navbar from "../managers/Components/Navbar";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export default async function ErrorPage({ searchParams }) {
  const params = await searchParams;
  const errorCode = params.code || "Error";
  const errorMessage = params.message || "We couldn't find the page you were looking for or an unexpected error occurred.";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="bg-card p-8 rounded-lg shadow-sm border max-w-md w-full">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-destructive/10 rounded-full">
              <AlertCircle className="size-12 text-destructive" />
            </div>
          </div>
          
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">
            {errorCode}
          </h1>
          <p className="text-muted-foreground mb-8">
            {errorMessage}
          </p>

          <div className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link href="/managers">
                Return to Dashboard
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/login">
                Back to Login
              </Link>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
