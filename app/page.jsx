
"use client";
import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";


export default function Page() {
const router = useRouter();
const slidesSample = [
{ id: 1, type: "image", src: "/images/person1-1.jpg", caption: "Photo 1" },
{ id: 2, type: "image", src: "/images/person1-2.jpg", caption: "Photo 2" },
{ id: 3, type: "video", src: "/videos/person1-1.mp4", caption: "Short clip" }
];


const [slideIndex, setSlideIndex] = useState(0);
const [transition, setTransition] = useState("slideIn");

// Romantic sound
const soundRef = useRef(null);
function playSound() {
if (soundRef.current) {
soundRef.current.currentTime = 0;
soundRef.current.play().catch(() => {});
}
}


function go(direction, fn) {
playSound();
setTransition(direction === "next" ? "slideOutLeft" : "slideOutRight");
setTimeout(() => {
fn();
setTransition(direction === "next" ? "slideInRight" : "slideInLeft");
}, 200);
}


function goNext() {
go("next", () => {
if (slideIndex < slidesSample.length) setSlideIndex((i) => i + 1);
});
}
function goPrev() {
go("prev", () => {
if (slideIndex > 0) setSlideIndex((i) => i - 1);
});
}


function onAnswer(ans) {
playSound();
router.push(`/plan?answer=${ans}&t=${Date.now()}`);
}


const isQuestion = slideIndex >= slidesSample.length;
const slide = slidesSample[slideIndex];

return (
<main className="min-h-screen bg-gray-100 pt-safe pb-safe px-4 flex justify-center items-center">
{/* Romantic Sound Element */}
<audio ref={soundRef} src="/audio/romantic.mp3" preload="auto"></audio>


<div className={`w-full max-w-md animate-${transition}`}>
{!isQuestion ? (
<div className="bg-white rounded-2xl shadow-lg overflow-hidden">
{slide.type === "image" ? (
<img src={slide.src} className="w-full h-96 object-cover" />
) : (
<video src={slide.src} className="w-full h-96 object-cover" controls />
)}
<div className="p-4 flex justify-between items-center text-sm">
<span>{slide.caption}</span>
<div className="space-x-2">
<button onClick={goPrev} className="px-3 py-2 border rounded-lg active:scale-95">Prev</button>
<button onClick={goNext} className="px-3 py-2 border rounded-lg active:scale-95">Next</button>
</div>
</div>
</div>
) : (
<div className="bg-white rounded-2xl shadow-lg p-6 text-center animate-fadeIn">
<h2 className="text-2xl font-bold mb-4">Чи надтай болзоонд явмаар байна уу?</h2>
<div className="flex justify-center gap-4">
<button onClick={() => onAnswer("yes")} className="px-6 py-3 bg-green-500 text-white rounded-xl active:scale-95">Тийм</button>
<button onClick={() => onAnswer("no")} className="px-6 py-3 bg-gray-200 rounded-xl active:scale-95">Үгүй</button>
</div>
<button onClick={() => router.push("/surprise")} className="mt-6 text-pink-500 underline text-sm">😍 Нууц сюрприз</button>
</div>
)}
</div>
</main>
);
}