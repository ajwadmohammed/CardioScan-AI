import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Activity, Calendar, Loader2 } from "lucide-react";
import { User, Session } from "@supabase/supabase-js";
import { format } from "date-fns";

interface ScanResult {
  id: string;
  image_url: string;
  predicted_class: string;
  confidence: number;
  severity: string;
  ai_analysis: string;
  created_at: string;
}

export default function History() {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [results, setResults] = useState<ScanResult[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (!session) {
        navigate("/login");
      }
    });

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (!session) {
        navigate("/login");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  useEffect(() => {
    const fetchHistory = async () => {
      if (!user) return;

      const { data, error } = await supabase
        .from("scan_results")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setResults(data);
      }
      setLoading(false);
    };

    if (user) {
      fetchHistory();
    }
  }, [user]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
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

  const viewResult = (result: ScanResult) => {
    navigate("/results", {
      state: {
        result: {
          predicted_class: result.predicted_class,
          confidence: result.confidence,
          severity: result.severity,
          ai_analysis: result.ai_analysis,
        },
        imageUrl: result.image_url,
      },
    });
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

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
        <div className="max-w-6xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-6 w-6" />
                Scan History
              </CardTitle>
              <CardDescription>
                View your previous X-ray analysis results
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : results.length === 0 ? (
                <div className="text-center py-12">
                  <Activity className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <p className="text-muted-foreground">No scan history yet</p>
                  <Button
                    onClick={() => navigate("/dashboard")}
                    className="mt-4"
                  >
                    Upload Your First X-Ray
                  </Button>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.map((result) => (
                    <Card
                      key={result.id}
                      className="cursor-pointer hover:shadow-lg transition-shadow"
                      onClick={() => viewResult(result)}
                    >
                      <CardContent className="p-4 space-y-3">
                        <img
                          src={result.image_url}
                          alt="X-Ray"
                          className="w-full h-48 object-cover rounded-lg"
                        />
                        <div className="space-y-2">
                          <p className="font-semibold text-sm">
                            {result.predicted_class}
                          </p>
                          <div className="flex items-center justify-between">
                            <Badge className={getSeverityColor(result.severity)}>
                              {result.severity}
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {(result.confidence * 100).toFixed(1)}%
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            {format(new Date(result.created_at), "MMM d, yyyy")}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
