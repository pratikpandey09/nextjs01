// "use client";
// import { useState } from "react";
// import { signIn } from "next-auth/react"; // NextAuth ka main function
// import { Github, Mail } from "lucide-react"; // Icons ke liye lucide-react use karein

// export default function SignUp() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log("Custom SignUp Data:", formData);
//     // Yaha aap apna custom backend logic (Spring Boot ya Next API) call kar sakte hain
//   };

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-[#0f172a] p-4">
//       {/* Main Card */}
//       <div className="w-full max-w-md p-8 space-y-8 bg-[#1e293b] rounded-2xl shadow-2xl border border-slate-700">
        
//         <div className="text-center">
//           <h2 className="text-3xl font-extrabold text-white">Create Account</h2>
//           <p className="mt-2 text-sm text-slate-400">Join our community today</p>
//         </div>

//         {/* Social Logins */}
//         <div className="grid grid-cols-2 gap-4">
//           <button
//             onClick={() => signIn("github")}
//             className="flex items-center justify-center gap-2 py-2.5 border border-slate-600 rounded-xl text-white hover:bg-slate-700 transition-all duration-200"
//           >
//             <Github size={20} />
//             <span className="text-sm font-medium">GitHub</span>
//           </button>
          
//           <button
//             onClick={() => signIn("google")}
//             className="flex items-center justify-center gap-2 py-2.5 border border-slate-600 rounded-xl text-white hover:bg-slate-700 transition-all duration-200"
//           >
//             {/* Google Icon SVG */}
//             <svg className="w-5 h-5" viewBox="0 0 24 24">
//               <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
//               <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
//               <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
//               <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
//             </svg>
//             <span className="text-sm font-medium">Google</span>
//           </button>
//         </div>

//         <div className="relative">
//           <div className="absolute inset-0 flex items-center">
//             <span className="w-full border-t border-slate-700"></span>
//           </div>
//           <div className="relative flex justify-center text-xs uppercase">
//             <span className="bg-[#1e293b] px-2 text-slate-400">Or continue with email</span>
//           </div>
//         </div>

//         {/* Credentials Form */}
//         <form onSubmit={handleSubmit} className="space-y-5">
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-300">Name</label>
//             <input
//               type="text"
//               name="name"
//               placeholder="Pratik Pandey"
//               onChange={handleChange}
//               className="w-full px-4 py-3 bg-[#0f172a] border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
//               required
//             />
//           </div>
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-300">Email address</label>
//             <input
//               type="email"
//               name="email"
//               placeholder="name@company.com"
//               onChange={handleChange}
//               className="w-full px-4 py-3 bg-[#0f172a] border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
//               required
//             />
//           </div>
//           <div className="space-y-1">
//             <label className="text-sm font-medium text-slate-300">Password</label>
//             <input
//               type="password"
//               name="password"
//               placeholder="••••••••"
//               onChange={handleChange}
//               className="w-full px-4 py-3 bg-[#0f172a] border border-slate-700 rounded-xl text-white focus:ring-2 focus:ring-blue-500 outline-none transition-all"
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="w-full py-3 px-4 bg-gradient-to-red from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold rounded-xl shadow-lg transform transition active:scale-95"
//           >
//             Create Account
//           </button>
//         </form>

//         <p className="text-center text-sm text-slate-400">
//           Already have an account? <a href="#" className="text-blue-400 hover:underline">Log in</a>
//         </p>
//       </div>
//     </div>
//   );
// }


import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-950">
      <SignUp />
    </div>
  );
}