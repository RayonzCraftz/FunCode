// Funcode - pustaka.js
// Mengimpor library lokal (Three.js, GSAP, ScrollTrigger, dan Lenis) lewat Vite/npm
// lalu menempelkannya ke window agar semua skrip Funcode dapat memakainya tanpa CDN.

import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

window.THREE = THREE;
window.gsap = gsap;
window.ScrollTrigger = ScrollTrigger;
window.Lenis = Lenis;
