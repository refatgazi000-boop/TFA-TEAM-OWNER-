
import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <header className="bg-white shadow">
          <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-indigo-600">AmarClub Template</h1>
            <nav className="flex gap-5 text-sm">
              <Link to="/" className="hover:underline">Home</Link>
              <Link to="/about" className="hover:underline">About</Link>
              <Link to="/contact" className="hover:underline">Contact</Link>
            </nav>
          </div>
        </header>

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/contact" element={<Contact/>}/>
          </Routes>
        </main>

        <footer className="bg-white border-t py-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} AmarClub Template — All Rights Reserved
        </footer>
      </div>
    </BrowserRouter>
  );
}

function Home() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4">Welcome to AmarClub Template</h2>
      <p className="text-gray-600">This is a starter template you can customize.</p>
    </section>
  );
}

function About() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4">About</h2>
      <p className="text-gray-600">This page is fully editable.</p>
    </section>
  );
}

function Contact() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-4">Contact</h2>
      <form className="grid gap-3 max-w-md">
        <input className="border px-3 py-2 rounded" placeholder="Name"/>
        <input className="border px-3 py-2 rounded" placeholder="Email"/>
        <textarea className="border px-3 py-2 rounded" placeholder="Message"></textarea>
        <button className="bg-indigo-600 text-white px-4 py-2 rounded">Send</button>
      </form>
    </section>
  );
}
