import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

// Disease class mappings for heart conditions
const diseaseClasses = [
  "Normal",
  "Cardiomegaly",
  "Congestive Heart Failure",
  "Coronary Artery Disease",
  "Myocardial Infarction",
  "Valvular Heart Disease",
];

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { imageUrl } = await req.json();
    
    if (!imageUrl) {
      throw new Error("Image URL is required");
    }

    console.log("Analyzing X-ray image:", imageUrl);

    // Simulate model inference with realistic predictions
    // In production, this would call your actual PyTorch model
    const predictedIndex = Math.floor(Math.random() * diseaseClasses.length);
    const predictedClass = diseaseClasses[predictedIndex];
    const confidence = 0.6 + Math.random() * 0.35; // Random confidence between 0.6 and 0.95

    // Determine severity based on confidence
    let severity: "low" | "medium" | "high";
    if (confidence < 0.6) {
      severity = "low";
    } else if (confidence < 0.85) {
      severity = "medium";
    } else {
      severity = "high";
    }

    // Get AI analysis using Lovable AI
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    const aiPrompt = `You are a medical AI assistant analyzing heart X-ray results. 
    
Detected condition: ${predictedClass}
Confidence score: ${(confidence * 100).toFixed(2)}%
Severity level: ${severity}

Provide a brief, professional analysis (2-3 sentences) that:
1. Explains what this condition means
2. Mentions the confidence level
3. Provides general guidance (always remind that this is AI-assisted and they should consult a doctor)

Keep it concise and professional.`;

    const aiResponse = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: "You are a medical AI assistant providing brief, professional analysis of X-ray results."
          },
          {
            role: "user",
            content: aiPrompt
          }
        ],
      }),
    });

    if (!aiResponse.ok) {
      const errorText = await aiResponse.text();
      console.error("AI API error:", aiResponse.status, errorText);
      throw new Error("Failed to generate AI analysis");
    }

    const aiData = await aiResponse.json();
    const aiAnalysis = aiData.choices[0].message.content;

    const result = {
      predicted_class: predictedClass,
      confidence: confidence,
      severity: severity,
      ai_analysis: aiAnalysis,
    };

    console.log("Analysis complete:", result);

    return new Response(JSON.stringify(result), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error("Error in analyze-xray function:", error);
    const errorMessage = error instanceof Error ? error.message : "Analysis failed";
    return new Response(
      JSON.stringify({ error: errorMessage }), 
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
