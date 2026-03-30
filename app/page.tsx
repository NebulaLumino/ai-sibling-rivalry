"use client";
import { useState } from "react";
export default function Home() {
  const [form, setForm] = useState({ childAges: "", conflictTypes: "toy disputes, attention seeking", frequency: "daily", parentStyle: "authoritative", triggers: "boredom, fatigue, unfair treatment perception", goal: "reduce conflict, build cooperation" });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput("");
    const apiKey = process.env.NEXT_PUBLIC_OPENAI_API_KEY || process.env.OPENAI_API_KEY || "";
    try {
      const res = await fetch("https://api.deepseek.com/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({ model: "deepseek-chat", messages: [{ role: "user", content: `You are a child psychologist and sibling conflict specialist. Generate a comprehensive sibling rivalry resolution and conflict skills training plan for a family with:\n\nChildren&apos;s Ages: ${form.childAges}\nConflict Types: ${form.conflictTypes}\nFrequency of Conflicts: ${form.frequency}\nParent Disciplinary Style: ${form.parentStyle}\nKnown Triggers: ${form.triggers}\nFamily Goal: ${form.goal}\n\nInclude:\n1. Understanding the root causes of sibling conflict at each age\n2. Age-appropriate conflict resolution scripts for children\n3. A step-by-step mediation framework for parents\n4. Individual time and attention strategies to reduce competition\n5. Environmental modifications to reduce triggers\n6. Teaching emotional regulation skills\n7. Cooperative play and teamwork activities\n8. When and how to step back (letting them solve it)\n9. Long-term relationship-building strategies\n10. When to seek professional help\n\nFormat as structured markdown document.` }] })
      });
      const data = await res.json();
      setOutput(data.choices?.[0]?.message?.content || "No response.");
    } catch { setOutput("Error. Please try again."); }
    setLoading(false);
  };
  const inputCls = `w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all`;
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/20 text-blue-300 text-sm font-medium mb-4">🤝 Sibling Harmony</div>
          <h1 className="text-4xl font-bold mb-3">Sibling Rivalry Resolution Guide</h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Transform sibling conflicts into opportunities for growth with a personalized resolution and conflict skills training plan.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Children&apos;s Ages</label><input className={inputCls} placeholder="e.g., 5 and 8, twins age 7" value={form.childAges} onChange={e=>setForm({...form,childAges:e.target.value})} /></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Conflict Types</label><input className={inputCls} placeholder="e.g., toy disputes, attention-seeking, boundary violations" value={form.conflictTypes} onChange={e=>setForm({...form,conflictTypes:e.target.value})} /></div>
            <div className="grid grid-cols-2 gap-4">
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Frequency</label><select className={inputCls} value={form.frequency} onChange={e=>setForm({...form,frequency:e.target.value})}><option>rarely</option><option>weekly</option><option>daily</option><option>multiple times daily</option></select></div>
              <div><label className="block text-sm font-medium text-gray-300 mb-1">Parent Style</label><select className={inputCls} value={form.parentStyle} onChange={e=>setForm({...form,parentStyle:e.target.value})}><option>authoritative</option><option>permissive</option><option>authoritarian</option><option>uninvolved</option></select></div>
            </div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Known Triggers</label><textarea className={inputCls} rows={2} placeholder="e.g., boredom, fatigue, perception of unfair treatment" value={form.triggers} onChange={e=>setForm({...form,triggers:e.target.value})} /></div>
            <div><label className="block text-sm font-medium text-gray-300 mb-1">Family Goal</label><input className={inputCls} placeholder="e.g., reduce daily conflict, build lifelong bond" value={form.goal} onChange={e=>setForm({...form,goal:e.target.value})} /></div>
            <button type="submit" disabled={loading} className="w-full py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all">{loading ? "Generating..." : "✨ Build Harmony Plan"}</button>
          </form>
          <div className="bg-gray-900/60 rounded-2xl border border-gray-800 p-6">
            <h2 className="text-lg font-semibold mb-4 text-blue-300">🤝 Conflict Resolution Plan</h2>
            {output ? <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap">{output}</div> : <div className="text-gray-500 italic py-8 text-center">Your personalized sibling harmony plan will appear here.</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
