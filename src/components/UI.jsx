import React from "react";

export const Card = ({ children, className="" }) => (
    <div className={`rounded-2xl shadow-lg bg-white border border-zinc-200 ${className}`}>
        {children}
    </div>
)

export const CardHeader = ({ title, action }) => (
   <div className="flex justify-between items-center p-5 border-b border-zinc-200">
       <h2 className="text-xl font-semibold">{title}</h2>
       <div>{action}</div>
   </div>
)

export const CardBody = ({ children }) => (
   <div className="p-5">
       {children}
   </div>
)
export const Button = ({ children, onClick, variant="primary", type="button", disabled}) => {
    const base = "px-4 py-2 rounded font-medium text-sm focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
    const variants = {
        primary: "bg-indigo-600 text-white hover:bg-indigo-700",
        outline: "border border-zinc-300 text-zinc-800 hover:bg-zinc-50",
        danger: "bg-rose-600 text-white hover:bg-rose-700",
    };
    return (
        <button
            type={type}
            onClick={onClick}
            className={`${base} ${variants[variant]}`}
            disabled={disabled}
        >
            {children}
        </button>
    );
}
export const Input = ({ label,  ...props }) => (
  <label className="flex flex-col gap-1">
      <span className="text-sm  text-zinc-700">{label}</span>
      <input {...props} className="w-full rounded border px-3 py-2 text-sm border-zinc-300 "/>
      
  </label>
)

export const TextArea = ({ label,  ...props }) => (
  <label className="flex flex-col gap-1">
      <span className="text-sm  text-zinc-600">{label}</span>
      <textarea {...props} className="w-full rounded border px-3 py-2 text-sm border-zinc-300 "/>
  </label>
)

export const Select = ({ label, children, ...props }) => (
  <label className="flex flex-col gap-1">
      <span className="text-sm  text-zinc-600">{label}</span>
      <select {...props} className=" w-full border px-3 py-2 border-zinc-300 text-sm rounded">
          {children}
      </select>
  </label>
)
