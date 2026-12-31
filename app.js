import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {
  getAuth,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {
  getFirestore,
  doc,
  collection,
  setDoc,
  updateDoc,
  onSnapshot,
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const db = getFirestore(firebaseApp);

const $ = (id) => document.getElementById(id);
const DEF = [
  { id: "food", name: "食べ物" },
  { id: "sub", name: "サブスク" },
  { id: "goods", name: "雑貨" },
  { id: "trans", name: "交通費" },
];
const P = {
  "bowl-food":
    '<path d="M224,112a96,96,0,0,1-56,87.3V208a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-8.7A96,96,0,0,1,32,112Z" opacity="0.2"/><path d="M224,104h-8.37a88,88,0,0,0-175.26,0H32a8,8,0,0,0-8,8,104.35,104.35,0,0,0,56,92.28V208a16,16,0,0,0,16,16h64a16,16,0,0,0,16-16v-3.72A104.35,104.35,0,0,0,232,112,8,8,0,0,0,224,104ZM173.48,56.23q2.75,2.25,5.27,4.75a87.92,87.92,0,0,0-49.15,43H100.1A72.26,72.26,0,0,1,168,56C169.83,56,171.66,56.09,173.48,56.23Zm15.91,18.2A71.45,71.45,0,0,1,199.54,104H148.12A71.84,71.84,0,0,1,189.39,74.43ZM128,40a71.87,71.87,0,0,1,19,2.57A88.36,88.36,0,0,0,83.33,104H56.46A72.08,72.08,0,0,1,128,40Zm36.66,152A8,8,0,0,0,160,199.3V208H96v-8.7A8,8,0,0,0,91.34,192a88.29,88.29,0,0,1-51-72H215.63A88.29,88.29,0,0,1,164.66,192Z"/>',
  cake: '<path d="M104,48c0-24,24-40,24-40s24,16,24,40a24,24,0,0,1-48,0ZM208,96H48a16,16,0,0,0-16,16v23.33c0,17.44,13.67,32.18,31.1,32.66A32,32,0,0,0,96,136a32,32,0,0,0,64,0,32,32,0,0,0,32.9,32c17.43-.48,31.1-15.22,31.1-32.66V112A16,16,0,0,0,208,96Z" opacity="0.2"/><path d="M232,112a24,24,0,0,0-24-24H136V79a32.06,32.06,0,0,0,24-31c0-28-26.44-45.91-27.56-46.66a8,8,0,0,0-8.88,0C122.44,2.09,96,20,96,48a32.06,32.06,0,0,0,24,31v9H48a24,24,0,0,0-24,24v23.33a40.84,40.84,0,0,0,8,24.24V200a24,24,0,0,0,24,24H200a24,24,0,0,0,24-24V159.57a40.84,40.84,0,0,0,8-24.24ZM112,48c0-13.57,10-24.46,16-29.79,6,5.33,16,16.22,16,29.79a16,16,0,0,1-32,0ZM40,112a8,8,0,0,1,8-8H208a8,8,0,0,1,8,8v23.33c0,13.25-10.46,24.31-23.32,24.66A24,24,0,0,1,168,136a8,8,0,0,0-16,0,24,24,0,0,1-48,0,8,8,0,0,0-16,0,24,24,0,0,1-24.68,24C50.46,159.64,40,148.58,40,135.33Zm160,96H56a8,8,0,0,1-8-8V172.56A38.77,38.77,0,0,0,62.88,176a39.69,39.69,0,0,0,29-11.31A40.36,40.36,0,0,0,96,160a40,40,0,0,0,64,0,40.36,40.36,0,0,0,4.13,4.67A39.67,39.67,0,0,0,192,176c.38,0,.76,0,1.14,0A38.77,38.77,0,0,0,208,172.56V200A8,8,0,0,1,200,208Z"/>',
  television:
    '<path d="M152,72V208H40a8,8,0,0,1-8-8V80a8,8,0,0,1,8-8Z" opacity="0.2"/><path d="M216,64H147.31l34.35-34.34a8,8,0,1,0-11.32-11.32L128,60.69,85.66,18.34A8,8,0,0,0,74.34,29.66L108.69,64H40A16,16,0,0,0,24,80V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64ZM40,80H144V200H40ZM216,200H160V80h56V200Zm-16-84a12,12,0,1,1-12-12A12,12,0,0,1,200,116Zm0,48a12,12,0,1,1-12-12A12,12,0,0,1,200,164Z"/>',
  "shopping-bag":
    '<path d="M224,56V200a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H216A8,8,0,0,1,224,56Z" opacity="0.2"/><path d="M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40Zm0,160H40V56H216V200ZM176,88a48,48,0,0,1-96,0,8,8,0,0,1,16,0,32,32,0,0,0,64,0,8,8,0,0,1,16,0Z"/>',
  train:
    '<path d="M208,72v56H48V72Z" opacity="0.2"/><path d="M184,24H72A32,32,0,0,0,40,56V184a32,32,0,0,0,32,32h8L65.6,235.2a8,8,0,1,0,12.8,9.6L100,216h56l21.6,28.8a8,8,0,1,0,12.8-9.6L176,216h8a32,32,0,0,0,32-32V56A32,32,0,0,0,184,24ZM56,120V80h64v40Zm80-40h64v40H136ZM72,40H184a16,16,0,0,1,16,16v8H56V56A16,16,0,0,1,72,40ZM184,200H72a16,16,0,0,1-16-16V136H200v48A16,16,0,0,1,184,200ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm88,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z"/>',
  coffee:
    '<path d="M208,88v48a88,88,0,0,1-51.3,80H83.3A88,88,0,0,1,32,136V88Z" opacity="0.2"/><path d="M80,56V24a8,8,0,0,1,16,0V56a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,120,64Zm32,0a8,8,0,0,0,8-8V24a8,8,0,0,0-16,0V56A8,8,0,0,0,152,64Zm96,56v8a40,40,0,0,1-37.51,39.91,96.59,96.59,0,0,1-27,40.09H208a8,8,0,0,1,0,16H32a8,8,0,0,1,0-16H56.54A96.3,96.3,0,0,1,24,136V88a8,8,0,0,1,8-8H208A40,40,0,0,1,248,120ZM200,96H40v40a80.27,80.27,0,0,0,45.12,72h69.76A80.27,80.27,0,0,0,200,136Zm32,24a24,24,0,0,0-16-22.62V136a95.78,95.78,0,0,1-1.2,15A24,24,0,0,0,232,128Z"/>',
  "beer-stein":
    '<path d="M192,72V208a8,8,0,0,1-8,8H56a8,8,0,0,1-8-8V72Z" opacity="0.2"/><path d="M104,104v80a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm40-8a8,8,0,0,0-8,8v80a8,8,0,0,0,16,0V104A8,8,0,0,0,144,96Zm96,16v64a24,24,0,0,1-24,24H200v8a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V72c0-30.88,28.71-56,64-56,16.77,0,32.91,5.8,44.82,16H160a40,40,0,0,1,40,40V88h16A24,24,0,0,1,240,112ZM57,64H182.62A24,24,0,0,0,160,48H145.74a8,8,0,0,1-5.53-2.22C131.06,37,117.87,32,104,32,80.82,32,61.43,45.76,57,64ZM184,208V192.17c0-.06,0-.11,0-.17s0-.11,0-.17V80H56V208H184Zm40-96a8,8,0,0,0-8-8H200v80h16a8,8,0,0,0,8-8Z"/>',
  "t-shirt":
    '<path d="M247.11,78.77l-19.27,36.81a8.44,8.44,0,0,1-7.5,4.42H192V40l51.78,28.25A7.81,7.81,0,0,1,247.11,78.77Zm-238.22,0,19.27,36.81a8.44,8.44,0,0,0,7.5,4.42H64V40L12.22,68.25A7.81,7.81,0,0,0,8.89,78.77Z" opacity="0.2"/><path d="M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112ZM184,208H72V48h16.8a40,40,0,0,0,78.38,0H184Zm36.75-96.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z"/>',
  sparkle:
    '<path d="M194.82,151.43l-55.09,20.3-20.3,55.09a7.92,7.92,0,0,1-14.86,0l-20.3-55.09-55.09-20.3a7.92,7.92,0,0,1,0-14.86l55.09-20.3,20.3-55.09a7.92,7.92,0,0,1,14.86,0l20.3,55.09,55.09,20.3A7.92,7.92,0,0,1,194.82,151.43Z" opacity="0.2"/><path d="M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z"/>',
  "book-open":
    '<path d="M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z" opacity="0.2"/><path d="M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"/>',
  "game-controller":
    '<path d="M216.86,207.57a28,28,0,0,1-24.66-7.77L150.09,152H172a51.94,51.94,0,0,0,51.2-61h0l16.36,84.17A28,28,0,0,1,216.86,207.57Z" opacity="0.2"/><path d="M176,112H152a8,8,0,0,1,0-16h24a8,8,0,0,1,0,16ZM104,96H96V88a8,8,0,0,0-16,0v8H72a8,8,0,0,0,0,16h8v8a8,8,0,0,0,16,0v-8h8a8,8,0,0,0,0-16ZM241.48,200.65a36,36,0,0,1-54.94,4.81c-.12-.12-.24-.24-.35-.37L146.48,160h-37L69.81,205.09l-.35.37A36.08,36.08,0,0,1,44,216,36,36,0,0,1,8.56,173.75a.68.68,0,0,1,0-.14L24.93,89.52A59.88,59.88,0,0,1,83.89,40H172a60.08,60.08,0,0,1,59,49.25c0,.06,0,.12,0,.18l16.37,84.17a.68.68,0,0,1,0,.14A35.74,35.74,0,0,1,241.48,200.65ZM172,144a44,44,0,0,0,0-88H83.89A43.9,43.9,0,0,0,40.68,92.37l0,.13L24.3,176.59A20,20,0,0,0,58,194.3l41.92-47.59a8,8,0,0,1,6-2.71Zm59.7,32.59-8.74-45A60,60,0,0,1,172,160h-4.2L198,194.31a20.09,20.09,0,0,0,17.46,5.39,20,20,0,0,0,16.23-23.11Z"/>',
  ticket:
    '<path d="M200,128a32,32,0,0,0,32,32v32a8,8,0,0,1-8,8H96V56H224a8,8,0,0,1,8,8V96A32,32,0,0,0,200,128Z" opacity="0.2"/><path d="M232,104a8,8,0,0,0,8-8V64a16,16,0,0,0-16-16H32A16,16,0,0,0,16,64V96a8,8,0,0,0,8,8,24,24,0,0,1,0,48,8,8,0,0,0-8,8v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160a8,8,0,0,0-8-8,24,24,0,0,1,0-48ZM32,167.2a40,40,0,0,0,0-78.4V64H88V192H32Zm192,0V192H104V64H224V88.8a40,40,0,0,0,0,78.4Z"/>',
  tag: '<path d="M237.66,153,153,237.66a8,8,0,0,1-11.31,0L42.34,138.34A8,8,0,0,1,40,132.69V40h92.69a8,8,0,0,1,5.65,2.34l99.32,99.32A8,8,0,0,1,237.66,153Z" opacity="0.2"/><path d="M243.31,136,144,36.69A15.86,15.86,0,0,0,132.69,32H40a8,8,0,0,0-8,8v92.69A15.86,15.86,0,0,0,36.69,144L136,243.31a16,16,0,0,0,22.63,0l84.68-84.68a16,16,0,0,0,0-22.63Zm-96,96L48,132.69V48h84.69L232,147.31ZM96,84A12,12,0,1,1,84,72,12,12,0,0,1,96,84Z"/>',
  house:
    '<path d="M216,120v96H152V152H104v64H40V120a8,8,0,0,1,2.34-5.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,216,120Z" opacity="0.2"/><path d="M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z"/>',
  "calendar-dots":
    '<path d="M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z" opacity="0.2"/><path d="M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Zm-68-76a12,12,0,1,1-12-12A12,12,0,0,1,140,132Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,132ZM96,172a12,12,0,1,1-12-12A12,12,0,0,1,96,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,140,172Zm44,0a12,12,0,1,1-12-12A12,12,0,0,1,184,172Z"/>',
  plus: '<path d="M128 48v160M48 128h160" fill="none" stroke="currentColor" stroke-width="24" stroke-linecap="round"/>',
  "chart-pie-slice":
    '<path d="M96,37.5v72l-62.4,36A96,96,0,0,1,96,37.5Z" opacity="0.2"/><path d="M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"/>',
  "gear-six":
    '<path d="M230.1,108.76,198.25,90.62c-.64-1.16-1.31-2.29-2-3.41l-.12-36A104.61,104.61,0,0,0,162,32L130,49.89c-1.34,0-2.69,0-4,0L94,32A104.58,104.58,0,0,0,59.89,51.25l-.16,36c-.7,1.12-1.37,2.26-2,3.41l-31.84,18.1a99.15,99.15,0,0,0,0,38.46l31.85,18.14c.64,1.16,1.31,2.29,2,3.41l.12,36A104.61,104.61,0,0,0,94,224l32-17.87c1.34,0,2.69,0,4,0L162,224a104.58,104.58,0,0,0,34.08-19.25l.16-36c.7-1.12,1.37-2.26,2-3.41l31.84-18.1A99.15,99.15,0,0,0,230.1,108.76ZM128,168a40,40,0,1,1,40-40A40,40,0,0,1,128,168Z" opacity="0.2"/><path d="M128,80a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Zm109.94-52.79a8,8,0,0,0-3.89-5.4l-29.83-17-.12-33.62a8,8,0,0,0-2.83-6.08,111.91,111.91,0,0,0-36.72-20.67,8,8,0,0,0-6.46.59L128,41.85,97.88,25a8,8,0,0,0-6.47-.6A111.92,111.92,0,0,0,54.73,45.15a8,8,0,0,0-2.83,6.07l-.15,33.65-29.83,17a8,8,0,0,0-3.89,5.4,106.47,106.47,0,0,0,0,41.56,8,8,0,0,0,3.89,5.4l29.83,17,.12,33.63a8,8,0,0,0,2.83,6.08,111.91,111.91,0,0,0,36.72,20.67,8,8,0,0,0,6.46-.59L128,214.15,158.12,231a7.91,7.91,0,0,0,3.9,1,8.09,8.09,0,0,0,2.57-.42,112.1,112.1,0,0,0,36.68-20.73,8,8,0,0,0,2.83-6.07l.15-33.65,29.83-17a8,8,0,0,0,3.89-5.4A106.47,106.47,0,0,0,237.94,107.21Zm-15,34.91-28.57,16.25a8,8,0,0,0-3,3c-.58,1-1.19,2.06-1.81,3.06a7.94,7.94,0,0,0-1.22,4.21l-.15,32.25a95.89,95.89,0,0,1-25.37,14.3L134,199.13a8,8,0,0,0-3.91-1h-.19c-1.21,0-2.43,0-3.64,0a8.1,8.1,0,0,0-4.1,1l-28.84,16.1A96,96,0,0,1,67.88,201l-.11-32.2a8,8,0,0,0-1.22-4.22c-.62-1-1.23-2-1.8-3.06a8.09,8.09,0,0,0-3-3.06l-28.6-16.29a90.49,90.49,0,0,1,0-28.26L61.67,97.63a8,8,0,0,0,3-3c.58-1,1.19-2.06,1.81-3.06a7.94,7.94,0,0,0,1.22-4.21l.15-32.25a95.89,95.89,0,0,1,25.37-14.3L122,56.87a8,8,0,0,0,4.1,1c1.21,0,2.43,0,3.64,0a8,8,0,0,0,4.1-1l28.84-16.1A96,96,0,0,1,188.12,55l.11,32.2a8,8,0,0,0,1.22,4.22c.62,1,1.23,2,1.8,3.06a8.09,8.09,0,0,0,3,3.06l28.6,16.29A90.49,90.49,0,0,1,222.9,142.12Z"/>',
};
const ICONS = [
  "bowl-food",
  "cake",
  "television",
  "shopping-bag",
  "train",
  "coffee",
  "beer-stein",
  "t-shirt",
  "sparkle",
  "book-open",
  "game-controller",
  "ticket",
  "tag",
];
const BASE = {
  food: "bowl-food",
  sub: "television",
  goods: "shopping-bag",
  trans: "train",
};
const OLD = {
  "🍰": "cake",
  "📺": "television",
  "🛍️": "shopping-bag",
  "🚃": "train",
  "☕": "coffee",
  "🍺": "beer-stein",
  "👗": "t-shirt",
  "💄": "sparkle",
  "📚": "book-open",
  "🎮": "game-controller",
  "🎫": "ticket",
  "🏷️": "tag",
};
const TINT = ["#ffe3c2", "#d9e6ff", "#ffdbe5", "#d5f1e3", "#eadffc", "#fff0b8"];
const COLORS = [
  "#14539f",
  "#e9a91b",
  "#e56b84",
  "#4d82c4",
  "#8d6bb8",
  "#d9703f",
  "#6c9a3b",
  "#7b8794",
];

const defaultApp = () => ({
  groups: DEF,
  showKcal: false,
  look: "bank",
  sound: true,
  goal: null,
  cover: "navy",
  owner: "",
  mode: "auto",
  newIcon: "tag",
});

let app = defaultApp();
let months = {};
let appRef = null;
let colRef = null;
let unsubApp = null;
let unsubMonths = null;
let ready = { a: false, m: false };
let span = 1,
  anchor = ym(new Date()),
  calMonth = ym(new Date()),
  day = null;
let view = "home",
  selGroup = "food",
  stageTheme = null,
  page = 0;
let atm = null,
  editing = null,
  queue = Promise.resolve();
let newIcon = "tag";
let authMode = "login";

function svg(n) {
  const t = document.createElement("template");
  t.innerHTML =
    '<svg class="ic" viewBox="0 0 256 256" aria-hidden="true">' +
    (Object.hasOwn(P, n) ? P[n] : P.tag) +
    "</svg>";
  return t.content.firstChild;
}
function pad(n) {
  return String(n).padStart(2, "0");
}
function ym(d) {
  return d.getFullYear() + "-" + pad(d.getMonth() + 1);
}
function today() {
  const d = new Date();
  return ym(d) + "-" + pad(d.getDate());
}
function shift(m, n) {
  const [y, mo] = m.split("-").map(Number);
  return ym(new Date(y, mo - 1 + n, 1));
}
function jp(m) {
  const [y, mo] = m.split("-");
  return y + "年" + Number(mo) + "月";
}
const yen = (n) => "¥" + Math.round(n).toLocaleString("ja-JP");
function el(tag, props, ...kids) {
  const e = document.createElement(tag);
  Object.assign(e, props);
  e.append(...kids);
  return e;
}
const all = () =>
  Object.values(months).flatMap((m) =>
    Object.entries(m.items || {})
      .filter(([, v]) => v && !v.del)
      .map(([id, v]) => ({ ...v, id })),
  );
const sum = (a, k) => a.reduce((s, e) => s + (Number(e[k]) || 0), 0);
const gname = (id) =>
  (app.groups.find((g) => g.id === id) || {}).name || "その他";
const ok = () => ready.a && ready.m;
const group = (id) => app.groups.find((g) => g.id === id);
const iconName = (id) => {
  const i = (group(id) || {}).icon;
  return OLD[i] || i || BASE[id] || "tag";
};
function badge(id, name) {
  const b = el("span", { className: "badge" }, svg(name || iconName(id)));
  const n = app.groups.findIndex((g) => g.id === id);
  b.style.background = TINT[(n < 0 ? 5 : n) % TINT.length];
  b.style.color = "#1c3560";
  return b;
}
const newest = (a, b) => b.date.localeCompare(a.date) || b.at - a.at;
const empty = (t) => el("li", { className: "muted", textContent: t });
const line = (l, r) =>
  el(
    "div",
    { className: "row" },
    el("span", { textContent: l }),
    el("span", { className: "num", textContent: r }),
  );
const press = (b, on) => {
  b.setAttribute("aria-pressed", on);
  return b;
};
const kcalText = (a) =>
  "回避カロリー " + sum(a, "kin").toLocaleString() + " kcal";

function go(v) {
  view = v;
  ["home", "add", "cal", "report", "set"].forEach(
    (k) => ($("v-" + k).hidden = k !== v),
  );
  tabs();
  scrollTo(0, 0);
}
function tabs() {
  $("tabs").replaceChildren(
    ...[
      ["home", "house", "ホーム"],
      ["cal", "calendar-dots", "カレンダー"],
      ["add", "plus", "記録"],
      ["report", "chart-pie-slice", "レポート"],
      ["set", "gear-six", "設定"],
    ].map(([k, i, t]) =>
      press(
        el(
          "button",
          {
            type: "button",
            className: k === "add" ? "add" : "",
            onclick: () => {
              if (k === "add") {
                if (editing) {
                  reset();
                  $("date").value = today();
                }
                if (app.look !== "none") return openAtm();
              }
              go(k);
            },
          },
          el("span", {}, svg(i)),
          t,
        ),
        view === k,
      ),
    ),
  );
}

function remove(e) {
  if (editing && editing.id === e.id) reset();
  return write(() =>
    updateDoc(doc(colRef, e.date.slice(0, 7)), {
      [`items.${e.id}`]: { del: true },
    }),
  );
}
function sureButton(label, sure, fn, cls) {
  const b = el("button", {
    type: "button",
    className: cls || "",
    textContent: label,
  });
  b.onclick = () => {
    if (b.dataset.sure) {
      b.disabled = true;
      fn();
    } else {
      b.dataset.sure = 1;
      b.textContent = sure;
      setTimeout(() => {
        delete b.dataset.sure;
        b.textContent = label;
      }, 3000);
    }
  };
  return b;
}
function item(e, actions) {
  let info = e.date.replaceAll("-", "/") + " ・ " + gname(e.group);
  if (app.showKcal && e.kin) info += " ・ 回避 " + e.kin + " kcal";
  const head = line(e.name, yen(e.yen));
  head.firstChild.className = "name";
  head.firstChild.prepend(badge(e.group));
  head.style.alignItems = "center";
  const li = el(
    "li",
    {},
    head,
    el("div", { className: "muted", textContent: info }),
  );
  if (actions)
    li.append(
      el(
        "div",
        { className: "acts" },
        el("button", {
          type: "button",
          textContent: "編集",
          onclick: () => edit(e),
        }),
        sureButton("取り消す", "本当に取り消す", () => remove(e), "danger"),
      ),
    );
  return li;
}

function renderHome(list) {
  const m = list.filter((e) => e.date.startsWith(ym(new Date()))),
    total = sum(list, "yen");
  $("homeMonth").textContent = yen(sum(m, "yen"));
  $("homeKcal").textContent = app.showKcal ? kcalText(m) : "";
  $("homeAll").textContent = yen(total);
  if (app.goal) {
    const i = el("i");
    i.style.width = Math.min(100, (total / app.goal) * 100) + "%";
    $("goalBox").replaceChildren(
      el("div", { className: "bar" }, i),
      el("div", {
        className: "muted",
        textContent:
          total >= app.goal
            ? "目標 " + yen(app.goal) + " を達成しました"
            : "目標 " + yen(app.goal) + " まであと " + yen(app.goal - total),
      }),
    );
  } else {
    $("goalBox").replaceChildren(
      el("div", {
        className: "muted",
        textContent: "設定で目標金額を決めると、達成度が出ます。",
      }),
    );
  }
  renderPassbook(list);
}
function book(list, pg, newId, undo) {
  const rows = [...list].sort(
    (a, b) => a.date.localeCompare(b.date) || a.at - b.at,
  );
  let bal = 0;
  const lines = rows.map((e) => ({ e, bal: (bal += Number(e.yen) || 0) }));
  const pages = Math.max(1, Math.ceil(lines.length / 8));
  let shown;
  if (newId) {
    const i = lines.findIndex((l) => l.e.id === newId);
    shown = lines.slice(Math.max(0, i - 5), i + 1);
  } else {
    pg = Math.min(pg, pages - 1);
    const n = pages - 1 - pg;
    shown = lines.slice(n * 8, n * 8 + 8);
  }
  const tr = (cells, tag) =>
    el("tr", {}, ...cells.map((c) => el(tag || "td", { textContent: c })));
  const wareki = (d) => pad(Number(d.slice(0, 4)) - 2018) + "-" + d.slice(5);
  const body = shown.map((l) => {
    const r = tr([
      wareki(l.e.date),
      "振込 " + l.e.name,
      "*" + Number(l.e.yen).toLocaleString(),
      "*" + l.bal.toLocaleString(),
    ]);
    if (l.e.id === newId) r.className = "new";
    if (undo) {
      const c = el(
        "td",
        {},
        sureButton("取消", "確定?", () => remove(l.e)),
      );
      r.append(c);
    }
    return r;
  });
  const blank = (t) => tr(["", t, "", "", ...(undo ? [""] : [])]);
  if (!body.length) body.push(blank("まだ記帳はありません"));
  if (!newId) while (body.length < 8) body.push(blank(""));
  return {
    node: el(
      "div",
      { className: "book" },
      el(
        "div",
        { className: "cap" },
        el("span", { textContent: "普通預金" }),
        el("span", { textContent: "裏貯金銀行" }),
      ),
      el(
        "table",
        {},
        el(
          "thead",
          {},
          tr(
            ["年月日", "摘要", "お預り金額", "差引残高", ...(undo ? [""] : [])],
            "th",
          ),
        ),
        el("tbody", {}, ...body),
      ),
    ),
    pages,
    page: pg,
  };
}
function renderPassbook(list) {
  const b = book(list, page, null, true);
  page = b.page;
  $("passbook").replaceChildren(b.node);
  $("pNo").textContent = b.pages - page + " / " + b.pages;
  $("pOld").disabled = page >= b.pages - 1;
  $("pNew").disabled = page <= 0;
}
function renderCal(list) {
  const [y, mo] = calMonth.split("-").map(Number),
    inMonth = list.filter((e) => e.date.startsWith(calMonth));
  $("crange").textContent = jp(calMonth) + "  " + yen(sum(inMonth, "yen"));
  const cells = ["日", "月", "火", "水", "木", "金", "土"].map((t) =>
    el("div", { className: "muted", textContent: t }),
  );
  for (let i = new Date(y, mo - 1, 1).getDay(); i > 0; i--)
    cells.push(el("div", {}));
  for (let d = 1; d <= new Date(y, mo, 0).getDate(); d++) {
    const date = calMonth + "-" + pad(d),
      v = sum(
        inMonth.filter((e) => e.date === date),
        "yen",
      );
    cells.push(
      press(
        el(
          "button",
          {
            type: "button",
            onclick: () => {
              day = day === date ? null : date;
              render();
            },
          },
          String(d),
          el("small", { textContent: v ? v.toLocaleString() : "\u00a0" }),
        ),
        day === date,
      ),
    );
  }
  $("cal").replaceChildren(...cells);
  const shown = (day ? inMonth.filter((e) => e.date === day) : inMonth).sort(
    newest,
  );
  $("listTitle").textContent = day
    ? Number(day.slice(8)) + "日の明細"
    : "この月の明細";
  $("list").replaceChildren(
    ...(shown.length
      ? shown.map((e) => item(e, true))
      : [empty("記録はありません。")]),
  );
}
function renderReport(list) {
  const from = shift(anchor, 1 - span),
    cur = list.filter((e) => {
      const m = e.date.slice(0, 7);
      return m >= from && m <= anchor;
    }),
    total = sum(cur, "yen");
  $("periods").replaceChildren(
    ...[
      [1, "1ヶ月"],
      [6, "6ヶ月"],
      [12, "1年"],
    ].map(([n, t]) =>
      press(
        el("button", {
          type: "button",
          textContent: t,
          onclick: () => {
            span = n;
            render();
          },
        }),
        span === n,
      ),
    ),
  );
  $("range").textContent =
    span === 1 ? jp(anchor) : jp(from) + " 〜 " + jp(anchor);
  $("total").textContent = yen(total);
  $("kcalSum").textContent = app.showKcal ? kcalText(cur) : "";
  const ids = [
    ...new Set([
      ...app.groups.filter((g) => !g.hidden).map((g) => g.id),
      ...cur.map((e) => e.group),
    ]),
  ];
  const rows = ids
    .map((id, i) => {
      const a = cur.filter((e) => e.group === id);
      return { id, a, yen: sum(a, "yen"), color: COLORS[i % COLORS.length] };
    })
    .sort((a, b) => b.yen - a.yen);
  let at = 0;
  const parts = rows
    .filter((r) => r.yen)
    .map((r) => {
      const s = at;
      at += (r.yen / total) * 100;
      return r.color + " " + s + "% " + at + "%";
    });
  $("donut").style.background = parts.length
    ? "conic-gradient(" + parts.join(",") + ")"
    : "var(--line)";
  $("donutText").textContent = total ? cur.length + "回" : "記録なし";
  $("byGroup").replaceChildren(
    el(
      "ul",
      {},
      ...rows.map((r) => {
        const l = line(
          gname(r.id),
          yen(r.yen) +
            (total ? " (" + Math.round((r.yen / total) * 100) + "%)" : ""),
        );
        const dot = el("i", { className: "dot" });
        dot.style.background = r.color;
        l.firstChild.className = "name";
        l.firstChild.prepend(dot, badge(r.id));
        l.style.alignItems = "center";
        const li = el("li", {}, l);
        if (app.showKcal && sum(r.a, "kin"))
          li.append(
            el("div", { className: "muted", textContent: kcalText(r.a) }),
          );
        return li;
      }),
    ),
  );
  const ms = [...new Set(list.map((e) => e.date.slice(0, 7)))].sort().reverse();
  $("history").replaceChildren(
    ms.length
      ? el(
          "ul",
          {},
          ...ms.map((m) =>
            el(
              "li",
              {},
              line(
                jp(m),
                yen(
                  sum(
                    list.filter((e) => e.date.startsWith(m)),
                    "yen",
                  ),
                ),
              ),
            ),
          ),
        )
      : el("p", {
          className: "muted",
          textContent: "記録すると、月ごとの合計がここに残ります。",
        }),
  );
}
function render() {
  const list = all();
  renderHome(list);
  renderCal(list);
  renderReport(list);
  const seen = new Set(),
    recent = [...list]
      .sort((a, b) => b.at - a.at)
      .filter((e) => !seen.has(e.name) && seen.add(e.name))
      .slice(0, 5);
  $("quick").replaceChildren(
    ...recent.map((e) =>
      el("button", {
        type: "button",
        textContent: e.name + " " + yen(e.yen),
        onclick: () => fill({ ...e, date: today() }),
      }),
    ),
  );
  $("quick").style.marginBottom = recent.length ? "10px" : "0";
}
function renderGroups() {
  const vis = app.groups.filter((g) => !g.hidden);
  if (!editing && !vis.some((g) => g.id === selGroup)) selGroup = vis[0].id;
  const choices = vis.map((g) => g.id);
  if (!choices.includes(selGroup)) choices.push(selGroup);
  $("group").replaceChildren(
    ...choices.map((id) =>
      press(
        el(
          "button",
          {
            type: "button",
            onclick: () => {
              selGroup = id;
              renderGroups();
            },
          },
          el("span", {}, badge(id)),
          gname(id),
        ),
        selGroup === id,
      ),
    ),
  );
}
function renderPicker() {
  $("newIcon").replaceChildren(
    ...ICONS.map((n) => {
      const b = el(
        "button",
        {
          type: "button",
          onclick: () => {
            newIcon = n;
            renderPicker();
          },
        },
        svg(n),
      );
      b.setAttribute("aria-label", n);
      return press(b, newIcon === n);
    }),
  );
}
function renderSettings() {
  const vis = app.groups.filter((g) => !g.hidden);
  renderGroups();
  renderPicker();
  if (app.mode === "auto") delete document.documentElement.dataset.mode;
  else document.documentElement.dataset.mode = app.mode;
  $("modes").replaceChildren(
    ...[
      ["auto", "自動"],
      ["light", "ライト"],
      ["dark", "ダーク"],
    ].map(([k, t]) =>
      press(
        el("button", {
          type: "button",
          textContent: t,
          disabled: !ok(),
          onclick: () => saveApp({ mode: k }),
        }),
        app.mode === k,
      ),
    ),
  );
  $("groups").replaceChildren(
    ...vis.map((g) => {
      const inp = el("input", {
        value: g.name,
        maxLength: 20,
        disabled: !ok(),
      });
      inp.setAttribute("aria-label", "グループ名");
      inp.onchange = () => {
        const v = inp.value.trim();
        if (v)
          saveApp({
            groups: app.groups.map((x) =>
              x.id === g.id ? { ...x, name: v } : x,
            ),
          });
        else inp.value = g.name;
      };
      const del = el("button", {
        type: "button",
        className: "danger",
        textContent: "削除",
        disabled: !ok() || vis.length < 2,
      });
      del.style.whiteSpace = "nowrap";
      del.onclick = () => {
        if (del.dataset.sure)
          saveApp({
            groups: app.groups.map((x) =>
              x.id === g.id ? { ...x, hidden: true } : x,
            ),
          });
        else {
          del.dataset.sure = 1;
          del.textContent = "本当に削除";
        }
      };
      return el(
        "li",
        {},
        el("div", { className: "row" }, badge(g.id), inp, del),
      );
    }),
  );
  $("showKcal").checked = app.showKcal;
  $("kcalFields").hidden = !app.showKcal;
  if (document.activeElement !== $("goal")) $("goal").value = app.goal || "";
}

const PIG =
  `<svg viewBox="0 0 300 230" aria-hidden="true"><g class="pig"><path d="M70 185h34v30H78zM190 185h34l-8 30h-26z" fill="#e8798f"/><ellipse cx="150" cy="135" rx="110" ry="72" fill="#f598aa"/><path d="M65 95L60 45l48 30z" fill="#e8798f"/><rect x="118" y="68" width="64" height="9" rx="4" fill="#7d2f42"/><circle cx="90" cy="115" r="7" fill="#43161f"/><ellipse cx="55" cy="145" rx="30" ry="24" fill="#e8798f"/><circle cx="46" cy="145" r="5" fill="#7d2f42"/><circle cx="65" cy="145" r="5" fill="#7d2f42"/></g>` +
  [0, 0.25, 0.5]
    .map(
      (d) =>
        `<g class="coin" style="animation-delay:${d}s"><circle cx="150" cy="58" r="17" fill="#f2bd45" stroke="#a97407" stroke-width="3"/><text x="150" y="65" text-anchor="middle" font-size="20" font-weight="700" fill="#7a5305">¥</text></g>`,
    )
    .join("") +
  `</svg>`;
const COVERS = {
  navy: {
    n: "紺",
    a: "#2a64ad",
    b: "#0f2f62",
    ink: "#f6dc8e",
    line: "#cfe0ff",
  },
  sakura: {
    n: "さくら",
    a: "#fbd3dd",
    b: "#ee9fb4",
    ink: "#7c2845",
    line: "#fff",
  },
  mint: {
    n: "ミント",
    a: "#cdeee0",
    b: "#86cbb3",
    ink: "#15503f",
    line: "#fff",
  },
};
let coverNo = 0;
function coverEl() {
  const c = COVERS[Object.hasOwn(COVERS, app.cover) ? app.cover : "navy"],
    g = "cv" + ++coverNo;
  const waves = Array.from(
    { length: 9 },
    (_, i) =>
      `<path d="M14 ${96 + i * 7}C70 ${60 + i * 9} 130 ${150 + i * 3} 190 ${108 + i * 6}S262 ${70 + i * 8} 290 ${92 + i * 7}"/>`,
  ).join("");
  const t = document.createElement("template");
  t.innerHTML = `<svg class="cover" viewBox="0 0 300 192" role="img" aria-label="普通預金通帳の表紙"><defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.a}"/><stop offset="1" stop-color="${c.b}"/></linearGradient><clipPath id="${g}c"><rect x="3" y="3" width="294" height="184" rx="12"/></clipPath></defs>
<rect x="5" y="7" width="293" height="184" rx="12" fill="#000" opacity=".18"/><rect x="3" y="3" width="294" height="184" rx="12" fill="url(#${g})"/>
<g clip-path="url(#${g}c)"><g fill="none" stroke="${c.line}" stroke-width=".8" opacity=".3">${waves}</g><rect x="3" y="3" width="15" height="184" fill="#000" opacity=".18"/></g>
<rect x="28" y="13" width="259" height="164" rx="7" fill="none" stroke="${c.ink}" stroke-width="1.2" opacity=".65"/>
<g fill="${c.ink}" font-family="'Zen Maru Gothic','Hiragino Mincho ProN',serif" text-anchor="middle">
<text x="157" y="47" font-size="23" font-weight="900" letter-spacing="4">普通預金通帳</text>
<circle cx="157" cy="90" r="27" fill="none" stroke="${c.ink}" stroke-width="2"/><circle cx="157" cy="90" r="22" opacity=".16"/><text x="157" y="100" font-size="28" font-weight="900">裏</text>
<text x="157" y="134" font-size="13" font-weight="700" letter-spacing="3">裏貯金銀行</text></g>
<rect x="75" y="144" width="164" height="25" rx="4" fill="#fff" opacity=".93"/>
<text class="owner" x="219" y="161" text-anchor="end" font-size="13" fill="#1f2a44" font-family="'DotGothic16',monospace"></text>
<text x="224" y="161" font-size="11" fill="#1f2a44">様</text></svg>`;
  const node = t.content.firstChild;
  node.querySelector(".owner").textContent = app.owner || "";
  return node;
}

let audio = null;
function tone(f, t, len, type, vol) {
  const o = audio.createOscillator(),
    g = audio.createGain(),
    at = audio.currentTime + t;
  o.type = type;
  o.frequency.value = f;
  g.gain.setValueAtTime(vol, at);
  g.gain.exponentialRampToValueAtTime(0.001, at + len);
  o.connect(g).connect(audio.destination);
  o.start(at);
  o.stop(at + len);
}
function sound(kind) {
  if (!app.sound) return;
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    audio.resume();
    if (kind === "pig")
      [0.45, 0.7, 0.95].forEach((t) => {
        tone(1976, t, 0.12, "triangle", 0.25);
        tone(2637, t + 0.05, 0.4, "triangle", 0.2);
      });
    else if (kind === "key") tone(1400, 0, 0.08, "square", 0.06);
    else if (kind === "slot")
      for (let i = 0; i < 14; i++)
        tone(110 + (i % 2) * 25, i * 0.06, 0.07, "sawtooth", 0.09);
    else if (kind === "print")
      for (let i = 0; i < 22; i++)
        tone(i % 6 < 4 ? 2200 : 700, i * 0.075, 0.035, "square", 0.05);
    else if (kind === "done") {
      tone(1047, 0, 0.2, "sine", 0.25);
      tone(1319, 0.18, 0.2, "sine", 0.25);
      tone(1568, 0.36, 0.6, "sine", 0.25);
    }
  } catch (e) {}
}
function stageKey() {
  return app.look + "|" + app.cover + "|" + app.owner;
}
function drawStage() {
  stageTheme = stageKey();
  const s = $("stage");
  s.classList.remove("play");
  s.hidden = app.look === "none";
  s.innerHTML =
    (app.look === "pig" ? PIG : "") +
    '<b id="gain"></b><span class="muted">' +
    (app.look === "pig" ? "タップして貯金する" : "タップして通帳を入れる") +
    "</span>";
  if (app.look === "bank") s.prepend(coverEl());
}
function renderFx() {
  if (stageTheme !== stageKey()) drawStage();
  $("coverBox").hidden = app.look !== "bank";
  $("covers").replaceChildren(
    ...Object.entries(COVERS).map(([k, c]) =>
      press(
        el("button", {
          type: "button",
          textContent: c.n,
          disabled: !ok(),
          onclick: () => saveApp({ cover: k }),
        }),
        app.cover === k,
      ),
    ),
  );
  if (document.activeElement !== $("owner")) $("owner").value = app.owner;
  $("themes").replaceChildren(
    ...[
      ["bank", "通帳ATM"],
      ["pig", "貯金箱"],
      ["none", "シンプル"],
    ].map(([k, t]) =>
      press(
        el("button", {
          type: "button",
          textContent: t,
          disabled: !ok(),
          onclick: () => saveApp({ look: k }),
        }),
        app.look === k,
      ),
    ),
  );
  $("sound").checked = app.sound;
  if (!editing) $("save").textContent = "記録する";
}
function refresh() {
  renderFx();
  ["save", "addGroup", "showKcal", "sound", "goal", "owner"].forEach(
    (i) => ($(i).disabled = !ok()),
  );
  renderSettings();
  render();
}

function openAtm() {
  if (!ok()) return;
  atm = { amount: "", group: null, name: "", pig: app.look === "pig" };
  $("kin").value = "";
  $("atm").hidden = false;
  document.body.style.overflow = "hidden";
  atmStep(atm.pig ? "group" : "insert");
}
function closeAtm() {
  const k = $("kcalFields");
  $("form").insertBefore(k, $("save"));
  atm = null;
  $("atm").hidden = true;
  document.body.style.overflow = "";
  go("home");
}
function atmStep(step) {
  $("form").insertBefore($("kcalFields"), $("save"));
  const me = atm,
    box = el("div", { className: "in" });
  const btn = (t, fn, c) =>
    el("button", {
      type: "button",
      textContent: t,
      className: c || "",
      onclick: () => {
        sound("key");
        fn();
      },
    });
  const title = (t) => box.append(el("h2", { textContent: t }));
  const quit = () => box.append(btn("取りやめ", closeAtm, "quit"));
  if (step === "insert") {
    title("通帳を入れてください");
    const b = el("button", { type: "button", className: "bookbtn" });
    b.append(coverEl());
    b.setAttribute("aria-label", "通帳を入れる");
    b.onclick = () => {
      b.disabled = true;
      b.classList.add("into");
      sound("slot");
      setTimeout(() => {
        if (atm === me) atmStep("group");
      }, 1100);
    };
    box.append(
      el("div", { className: "slot" }),
      el("div", { className: "feed" }, b),
      el("div", { textContent: "通帳をタップすると吸い込まれます" }),
    );
    quit();
  }
  if (step === "group") {
    title(me.pig ? "何を我慢しましたか?" : "お振込先を選んでください");
    box.append(
      el(
        "div",
        { className: "grid" },
        ...app.groups
          .filter((g) => !g.hidden)
          .map((g) =>
            el(
              "button",
              {
                type: "button",
                onclick: () => {
                  sound("key");
                  me.group = g.id;
                  atmStep("amount");
                },
              },
              el("span", {}, badge(g.id)),
              me.pig ? g.name : g.name + "口座",
            ),
          ),
      ),
    );
    quit();
  }
  if (step === "amount") {
    title("金額を入力してください");
    const show = el("div", { className: "screen amount" }),
      next = btn("確認", () => atmStep("memo"), "go");
    const draw = () => {
      show.textContent = (Number(me.amount) || 0).toLocaleString() + " 円";
      next.disabled = !Number(me.amount);
    };
    box.append(
      show,
      el(
        "div",
        { className: "keys" },
        ...["1", "2", "3", "4", "5", "6", "7", "8", "9", "訂正", "0", "00"].map(
          (k) =>
            btn(k, () => {
              me.amount =
                k === "訂正"
                  ? me.amount.slice(0, -1)
                  : (me.amount + k).replace(/^0+/, "").slice(0, 8);
              draw();
            }),
        ),
      ),
      next,
    );
    draw();
    quit();
  }
  if (step === "memo") {
    title(me.pig ? "我慢したもの" : "ご依頼内容(我慢したもの)");
    const inp = el("input", {
      value: me.name,
      maxLength: 60,
      placeholder: "例:コンビニのスイーツ",
    });
    inp.setAttribute("aria-label", "我慢したもの");
    const next = btn(
      "確認",
      () => {
        me.name = inp.value.trim();
        atmStep("confirm");
      },
      "go",
    );
    next.disabled = !me.name;
    inp.oninput = () => {
      me.name = inp.value.trim();
      next.disabled = !me.name;
    };
    const names = [
      ...new Set(
        all()
          .filter((e) => e.group === me.group)
          .sort((a, b) => b.at - a.at)
          .map((e) => e.name),
      ),
    ].slice(0, 4);
    box.append(
      inp,
      el(
        "div",
        { className: "chips" },
        ...names.map((n) =>
          btn(n, () => {
            inp.value = n;
            inp.oninput();
          }),
        ),
      ),
    );
    if (app.showKcal) box.append($("kcalFields"));
    box.append(
      next,
      btn("金額を訂正する", () => atmStep("amount")),
    );
    quit();
  }
  if (step === "confirm") {
    title(me.pig ? "貯金箱に入れますか?" : "この内容でお振込みしますか?");
    box.append(
      el(
        "div",
        { className: "screen" },
        el(
          "div",
          {},
          badge(me.group),
          el("div", {
            textContent: gname(me.group) + (me.pig ? "の我慢" : "口座へ"),
          }),
        ),
        el("div", {
          className: "amount",
          textContent: Number(me.amount).toLocaleString() + " 円",
        }),
        el("div", { textContent: me.name }),
      ),
      btn(me.pig ? "チャリンと入れる" : "振り込む", () => atmSend(), "go"),
      btn("訂正する", () => atmStep("memo")),
    );
    quit();
  }
  $("atm").replaceChildren(box);
  $("atm").scrollTop = 0;
}
function atmSend() {
  const me = atm,
    id = Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
    date = today();
  const v = {
    name: me.name,
    date,
    yen: Number(me.amount),
    group: me.group,
    at: Date.now(),
    kin: app.showKcal ? Number($("kin").value) || 0 : 0,
    del: false,
  };
  const msg = el("h2", {
      textContent: me.pig ? "貯金しています…" : "通帳に記帳しています…",
    }),
    box = el("div", { className: "in" }, msg);
  $("form").insertBefore($("kcalFields"), $("save"));
  $("atm").replaceChildren(box);
  if (!me.pig) {
    box.append(el("div", { className: "slot" }));
    sound("print");
  } else {
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      audio.resume();
    } catch (e) {}
  }
  let saved = false;
  const slow = setTimeout(() => {
    if (atm === me) {
      msg.textContent = "通信に時間がかかっています";
      box.append(
        el("button", {
          type: "button",
          textContent: "閉じてあとで確認する",
          onclick: closeAtm,
        }),
      );
    }
  }, 9000);
  const wait = new Promise((r) => setTimeout(r, me.pig ? 200 : 1900));
  Promise.all([
    write(async () => {
      await putEntry(date.slice(0, 7), id, v);
      saved = true;
    }),
    wait,
  ]).then(() => {
    clearTimeout(slow);
    if (atm !== me) return;
    if (!saved) {
      box.replaceChildren(
        el("h2", { textContent: "お取り扱いできませんでした" }),
        el("button", {
          type: "button",
          textContent: "もう一度",
          onclick: () => atmStep("confirm"),
        }),
        el("button", {
          type: "button",
          className: "quit",
          textContent: "取りやめ",
          onclick: closeAtm,
        }),
      );
      return;
    }
    anchor = calMonth = date.slice(0, 7);
    day = null;
    page = 0;
    render();
    sound(me.pig ? "pig" : "done");
    const list = all()
        .filter((e) => e.id !== id)
        .concat({ ...v, id }),
      total = sum(list, "yen");
    const undo = () =>
      sureButton(
        "この記録を取り消す",
        "本当に取り消す",
        () =>
          remove({ id, date }).then(() => {
            if (atm === me) closeAtm();
          }),
        "quit",
      );
    if (me.pig) {
      const pig = el("div", { className: "anim play screen" });
      pig.innerHTML = PIG;
      box.replaceChildren(
        el("h2", { textContent: "チャリン! 裏貯金成功" }),
        pig,
        el("div", { className: "amount", textContent: "+" + yen(v.yen) }),
        el("div", { textContent: "累計 " + yen(total) }),
        el("button", {
          type: "button",
          className: "go",
          textContent: "閉じる",
          onclick: closeAtm,
        }),
        undo(),
      );
      return;
    }
    box.replaceChildren(
      el("h2", { textContent: "お振込みが完了しました" }),
      el("div", { className: "slot" }),
      el("div", { className: "out" }, book(list, 0, id).node),
      el("div", { className: "amount", textContent: "残高 " + yen(total) }),
      el("button", {
        type: "button",
        className: "go",
        textContent: "通帳を受け取る",
        onclick: closeAtm,
      }),
      undo(),
    );
  });
}

function write(fn) {
  queue = queue
    .then(fn)
    .then(() => {
      $("status").textContent = "";
    })
    .catch(() => {
      $("status").textContent =
        "保存できませんでした。通信を確認して、もう一度操作してください。";
    });
  return queue;
}
function saveApp(patch) {
  app = { ...app, ...patch };
  refresh();
  if (!appRef) return;
  const data = app;
  write(() => setDoc(appRef, data));
}
function putEntry(month, id, v) {
  const mRef = doc(colRef, month);
  return months[month]
    ? updateDoc(mRef, { [`items.${id}`]: v })
    : setDoc(mRef, { items: { [id]: v } });
}

function fill(e) {
  $("name").value = e.name;
  $("yen").value = e.yen;
  $("date").value = e.date;
  if (editing || app.groups.some((g) => g.id === e.group && !g.hidden)) {
    selGroup = e.group;
    renderGroups();
  }
  $("kin").value = e.kin || "";
}
function edit(e) {
  editing = e;
  fill(e);
  $("formTitle").textContent = "記録を編集する";
  $("save").textContent = "変更を保存";
  $("cancel").hidden = false;
  go("add");
}
function reset() {
  editing = null;
  const d = $("date").value;
  $("form").reset();
  $("date").value = d || today();
  $("msg").textContent = "";
  $("formTitle").textContent = "我慢を記録する";
  $("cancel").hidden = true;
  renderFx();
  renderSettings();
}

$("cancel").onclick = () => {
  reset();
  $("date").value = today();
  go("cal");
};
$("form").onsubmit = (ev) => {
  ev.preventDefault();
  if (!ok()) return;
  const name = $("name").value.trim(),
    date = $("date").value;
  if (!name || !date || !selGroup) return;
  const old = editing,
    id = old
      ? old.id
      : Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const v = {
    name,
    date,
    yen: Number($("yen").value),
    group: selGroup,
    at: old ? old.at : Date.now(),
    kin: app.showKcal ? Number($("kin").value) || 0 : (old && old.kin) || 0,
    del: false,
  };
  const m = date.slice(0, 7);
  write(async () => {
    await putEntry(m, id, v);
    if (old && old.date.slice(0, 7) !== m) {
      await updateDoc(doc(colRef, old.date.slice(0, 7)), {
        [`items.${id}`]: { del: true },
      });
    }
  });
  anchor = calMonth = m;
  day = null;
  reset();
  render();
  go(old ? "cal" : "home");
};
$("groupForm").onsubmit = (ev) => {
  ev.preventDefault();
  const v = $("newGroup").value.trim();
  if (!v || !ok()) return;
  saveApp({
    groups: [
      ...app.groups,
      { id: "g" + Date.now().toString(36), name: v, icon: newIcon },
    ],
  });
  $("newGroup").value = "";
};
$("showKcal").onchange = () => saveApp({ showKcal: $("showKcal").checked });
$("prev").onclick = () => {
  anchor = shift(anchor, -span);
  render();
};
$("next").onclick = () => {
  anchor = shift(anchor, span);
  render();
};
$("stage").onclick = () => openAtm();
$("pOld").onclick = () => {
  page++;
  renderPassbook(all());
};
$("pNew").onclick = () => {
  page--;
  renderPassbook(all());
};
$("goal").onchange = () => {
  const g = Number($("goal").value);
  saveApp({ goal: g > 0 ? g : null });
};
$("cprev").onclick = () => {
  calMonth = shift(calMonth, -1);
  day = null;
  render();
};
$("cnext").onclick = () => {
  calMonth = shift(calMonth, 1);
  day = null;
  render();
};
$("owner").onchange = () => saveApp({ owner: $("owner").value.trim() });
$("sound").onchange = () => saveApp({ sound: $("sound").checked });

/* 認証 UI */
function setAuthMode(mode) {
  authMode = mode;
  press($("tabLogin"), mode === "login");
  press($("tabSignup"), mode === "signup");
  $("authSubmit").textContent =
    mode === "login" ? "ログイン" : "アカウントを作成";
  $("authPass").autocomplete =
    mode === "login" ? "current-password" : "new-password";
  $("authError").textContent = "";
}
$("tabLogin").onclick = () => setAuthMode("login");
$("tabSignup").onclick = () => setAuthMode("signup");
$("logoutBtn").onclick = () => signOut(auth);

$("authForm").onsubmit = async (ev) => {
  ev.preventDefault();
  const email = $("authEmail").value.trim();
  const pass = $("authPass").value;
  $("authSubmit").disabled = true;
  $("authError").textContent = "";
  try {
    if (authMode === "signup") {
      await createUserWithEmailAndPassword(auth, email, pass);
    } else {
      await signInWithEmailAndPassword(auth, email, pass);
    }
    $("authForm").reset();
  } catch (err) {
    const code = err?.code || "";
    if (code.includes("email-already-in-use"))
      $("authError").textContent = "このメールアドレスは既に登録されています。";
    else if (code.includes("invalid-email"))
      $("authError").textContent = "メールアドレスの形式を確認してください。";
    else if (code.includes("weak-password"))
      $("authError").textContent = "パスワードは6文字以上にしてください。";
    else if (
      code.includes("invalid-credential") ||
      code.includes("wrong-password") ||
      code.includes("user-not-found")
    ) {
      $("authError").textContent = "メールアドレスまたはパスワードが違います。";
    } else {
      $("authError").textContent =
        "認証に失敗しました。時間をおいてお試しください。";
    }
  } finally {
    $("authSubmit").disabled = false;
  }
};

function clearListeners() {
  if (unsubApp) {
    unsubApp();
    unsubApp = null;
  }
  if (unsubMonths) {
    unsubMonths();
    unsubMonths = null;
  }
  appRef = null;
  colRef = null;
  ready = { a: false, m: false };
}

tabs();
$("date").value = today();
refresh();

onAuthStateChanged(auth, (user) => {
  clearListeners();
  if (!user) {
    app = defaultApp();
    months = {};
    $("userLabel").textContent = "記録は自分だけに見えます";
    $("logoutBtn").hidden = true;
    $("status").textContent = "";
    $("authModal").hidden = false;
    refresh();
    return;
  }

  $("authModal").hidden = true;
  $("userLabel").textContent = user.email || "ログイン中";
  $("logoutBtn").hidden = false;
  $("status").textContent = "データを読み込み中…";

  appRef = doc(db, "users", user.uid, "meta", "app");
  colRef = collection(db, "users", user.uid, "months");

  const done = () => {
    if (ok()) $("status").textContent = "";
  };
  const fail = () => {
    ready = { a: false, m: false };
    refresh();
    $("status").textContent =
      "データを読み込めませんでした。ページを開き直してください。";
  };

  unsubApp = onSnapshot(
    appRef,
    (s) => {
      if (s.exists()) app = { ...defaultApp(), ...structuredClone(s.data()) };
      ready.a = true;
      refresh();
      done();
    },
    fail,
  );

  unsubMonths = onSnapshot(
    colRef,
    (q) => {
      months = {};
      q.docs.forEach((d) => {
        months[d.id] = d.data();
      });
      ready.m = true;
      refresh();
      done();
    },
    fail,
  );
});
