"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";


const FLAGGER = () => {


  const [terms, setTerms] = useState("");
  const [analysis, setAnalysis] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");




async function analyzeTerms() {
  if (!terms.trim()) {
    setError("Please paste your Terms and Conditions first.");
    return;
  }

  setLoading(true);
  setError("");
  setAnalysis("");

  try {
    const response = await fetch("/api/analyse", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ terms }),
    });

    const result = await response.text();

    console.log("Response status:", response.status);
    console.log("Response body:", result);

    let data;

    try {
      data = JSON.parse(result);
    } catch {
      throw new Error(
        "The server returned an invalid response. Check your VS Code terminal."
      );
    }

    if (!response.ok) {
      throw new Error(data.error || "Analysis failed.");
    }

    setAnalysis(data.analysis);
  } catch (err) {
    setError(err.message);
  } finally {
    setLoading(false);
  }
}


  return ( 



    <>
   <div className="maincontainer">


     <div className="flagger">

      <h1>

 AI-powered Terms and Conditions Analyzer 
      </h1>

      <p>Paste Text Below to Get  Results</p>
<textarea name="" id="" cols="50" rows="10"
value={terms}
  onChange={(e) => setTerms(e.target.value)}

></textarea><br></br><br></br>
      
      
 <button onClick={analyzeTerms} disabled={loading}>
  {loading ? "ANALYZING..." : "ANALYZE"}
</button>
    </div>
    
    <div className="results">
    <h2>ANALYSIS</h2>

      {loading && <p>Analyzing your Terms and Conditions...</p>}

  {error && <p>{error}</p>}

{analysis && (
  <div className="analysis-text">
    <ReactMarkdown>{analysis}</ReactMarkdown>
  </div>
)}
    </div>
   </div>
    </>
   );
}
 
export default FLAGGER;