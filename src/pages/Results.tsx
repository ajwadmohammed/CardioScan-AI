import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Activity, AlertCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { User, Session } from "@supabase/supabase-js";

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const { result, imageUrl } = location.state || {};

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!result || !imageUrl) {
      navigate("/dashboard");
      return;
    }

    // Save result to history
    const saveToHistory = async () => {
      if (!user) return;

      await supabase.from("scan_results").insert({
        user_id: user.id,
        image_url: imageUrl,
        predicted_class: result.predicted_class,
        confidence: result.confidence,
        severity: result.severity,
        ai_analysis: result.ai_analysis,
      });
    };

    if (user) {
      saveToHistory();
    }
  }, [result, imageUrl, navigate, user]);

  if (!result || !imageUrl) {
    return null;
  }

  const getSeverityIcon = () => {
    switch (result.severity) {
      case "low":
        return <CheckCircle2 className="h-5 w-5" />;
      case "medium":
        return <AlertTriangle className="h-5 w-5" />;
      case "high":
        return <AlertCircle className="h-5 w-5" />;
      default:
        return <Activity className="h-5 w-5" />;
    }
  };

  const getSeverityColor = () => {
    switch (result.severity) {
      case "low":
        return "bg-green-500/10 text-green-700 dark:text-green-400";
      case "medium":
        return "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400";
      case "high":
        return "bg-red-500/10 text-red-700 dark:text-red-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate("/dashboard")}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </div>
      </nav>

      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-6 w-6" />
                Analysis Results
              </CardTitle>
              <CardDescription>
                AI-powered disease detection results
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-medium mb-2">X-Ray Image</h3>
                  <img
                    src={imageUrl}
                    alt="X-Ray"
                    className="w-full rounded-lg border"
                  />
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-medium mb-2">Detected Condition</h3>
                    <p className="text-2xl font-bold">{result.predicted_class}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2">Confidence Score</h3>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-muted rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full transition-all"
                          style={{ width: `${result.confidence * 100}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">
                        {(result.confidence * 100).toFixed(2)}%
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-medium mb-2">Severity Level</h3>
                    <Badge className={getSeverityColor()}>
                      <span className="flex items-center gap-1">
                        {getSeverityIcon()}
                        <span className="capitalize">{result.severity}</span>
                      </span>
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-medium mb-2">AI Analysis</h3>
                <Card className="bg-muted/50">
                  <CardContent className="pt-6">
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {result.ai_analysis}
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="flex gap-3">
                <Button onClick={() => navigate("/dashboard")} className="flex-1">
                  Upload Another X-Ray
                </Button>
                <Button variant="outline" onClick={() => navigate("/history")} className="flex-1">
                  View History
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
