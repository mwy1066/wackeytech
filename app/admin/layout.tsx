import type { Metadata } from "next";
import "./admin.css";
export const metadata:Metadata={title:{default:"WackeyTech Admin",template:"%s | WackeyTech Admin"},robots:{index:false,follow:false},openGraph:null,twitter:null};
export default function AdminLayout({children}:{children:React.ReactNode}){return <div className="wt-admin">{children}</div>;}
