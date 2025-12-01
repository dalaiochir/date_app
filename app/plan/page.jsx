"use client";
import React, { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";


export default function PlanPage() {
const router = useRouter();
const search = useSearchParams();
const answer = search.get("answer") || "none";


const dateIdeas = [
"Coffee and walk in a park",
"Visit a cozy cafe and chat",
"Museum / gallery visit",
"Picnic by the river",
"Cook a meal together"
];


const [chosen, setChosen] = useState([]);


function toggle(i) {
setChosen((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
}


function goFinal(ans) {
router.push(`/final?ans=${ans}&ideas=${chosen.join(',')}&t=${Date.now()}`);
}

return (
<main className="min-h-screen bg-gray-100 pt-safe pb-safe px-4 flex justify-center items-center animate-slideIn">
<div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-6">
<h2 className="text-2xl font-bold mb-4">Болзооны санаанууд</h2>
<p className="text-gray-600 mb-4 text-sm">Өмнөх хариу: {answer}</p>


<ul className="space-y-3 mb-6">
{dateIdeas.map((idea, i) => (
<li key={i} className="flex justify-between p-3 border rounded-xl">
<span>{idea}</span>
<input type="checkbox" checked={chosen.includes(i)} onChange={() => toggle(i)} />
</li>
))}
</ul>


<div className="flex justify-center gap-3">
<button onClick={() => router.back()} className="px-5 py-2 border rounded-xl">Back</button>
<button onClick={() => goFinal("no")} className="px-5 py-2 border rounded-xl">Үгүй</button>
<button onClick={() => goFinal("yes")} className="px-5 py-2 bg-blue-600 text-white rounded-xl">Тийм</button>
</div>
</div>
</main>
);
}