import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Activity, Brain, Shield, Zap } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">CardioScan AI</h1>
          </div>
          <div className="flex gap-2">
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      <main>
        <section className="container mx-auto px-4 py-24 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-5xl font-bold tracking-tight">
              AI-Powered Cardio Scanning
            </h1>
            <p className="text-xl text-muted-foreground">
              Upload your heart X-ray and get instant AI analysis with detailed insights
              and confidence scores
            </p>
            <div className="flex gap-4 justify-center pt-6">
              <Link to="/register">
                <Button size="lg">
                  Start Free Analysis
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-24">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4 p-6 rounded-lg border bg-card">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Brain className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">AI-Powered Analysis</h3>
              <p className="text-muted-foreground">
                Advanced deep learning model trained on thousands of X-ray images
                for accurate disease detection
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-lg border bg-card">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Instant Results</h3>
              <p className="text-muted-foreground">
                Get comprehensive analysis within seconds, including confidence
                scores and severity levels
              </p>
            </div>

            <div className="text-center space-y-4 p-6 rounded-lg border bg-card">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold">Secure & Private</h3>
              <p className="text-muted-foreground">
                Your medical data is encrypted and stored securely with
                enterprise-grade security
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 py-24 text-center">
          <div className="max-w-2xl mx-auto space-y-6">
            <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
            <p className="text-muted-foreground">
              Join thousands of users already using AI for Cardio Scanning
            </p>
            <Link to="/register">
              <Button size="lg">
                Create Free Account
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>© 2025 By Team Innovex | CardioScan AI. All rights reserved.</p>
          <p className="mt-2">AI can help you understand your scans, but only doctors can diagnose accurately.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
