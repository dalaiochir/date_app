"use client";
import React from "react";
import { useRouter } from "next/navigation";


export default function SurprisePage() {
const router = useRouter();
return (
<main className="min-h-screen pt-safe pb-safe px-4 flex items-center justify-center bg-gradient-to-br from-pink-500 via-purple-400 to-indigo-400 animate-fadeIn">
<div className="text-center text-white max-w-sm">
<h1 className="text-4xl font-bold mb-4">😍 Surprise!</h1>
<p className="mb-6 text-lg">Зөвхөн чамд зориулсан жижигхэн сюрприз. Чамтай уулзахыг үнэхээр их хүсэж байна ❤️</p>
<button onClick={() => router.push("/")} className="px-6 py-3 bg-white text-pink-600 rounded-xl active:scale-95">Буцах</button>
</div>
</main>
);
}