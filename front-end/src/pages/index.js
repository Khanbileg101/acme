import Image from "next/image";
import React from 'react';

export default function CV() {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-indigo-100 via-blue-50 to-cyan-100 p-6">
      <div className="w-full max-w-4xl bg-white shadow-xl rounded-2xl overflow-hidden">
        
        <div className="flex items-center gap-6 p-8 border-b border-gray-200">
          <img
            src="https://cdn.pfps.gg/pfps/5124-silly-cat-pfp.png"
            alt="Khanbileg's Profile Picture"
            className="w-32 h-32 rounded-full object-cover border-4 border-blue-400 shadow-md"
          />
          <div>
            <h1 className="text-4xl font-bold text-gray-800">Khanbileg</h1>
            <p className="text-lg text-gray-500">High School Student</p>
          </div>
        </div>

        
        <section className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">Contact</h2>
          <p className="text-gray-700"><strong>Email:</strong> khanbileg7@gmail.com</p>
          <p className="text-gray-700"><strong>Phone:</strong> 89420515</p>
          <p className="text-gray-700"><strong>Location:</strong> Ulaanbaatar, Mongolia</p>
        </section>

       
        <section className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">Education</h2>
          <p className="text-gray-700">School: Nest Education It school</p>
        </section>

     
        <section className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">Skills</h2>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">C++</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Java</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">React</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Next.js</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">Git</span>
          </div>
        </section>

        
        <section className="p-6 border-b border-gray-100">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">Experience</h2>
          <p className="text-gray-700">Responsibilities: baihguee</p>
        </section>

        
        <section className="p-6">
          <h2 className="text-2xl font-semibold text-blue-700 mb-3">Projects</h2>
          <ul className="space-y-2">
            <li className="p-4 bg-gray-50 rounded-lg shadow-sm">
              <p>
                <strong className="text-blue-700">Don't have one yet</strong> 
              </p>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}