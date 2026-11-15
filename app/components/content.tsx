"use client";
import { createContext, useContext } from "react";
import type { SiteContent } from "../../lib/admin/content-model";
const ContentContext=createContext<SiteContent|null>(null);
export function ContentProvider({value,children}:{value:SiteContent;children:React.ReactNode}) {return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;}
export function useSiteContent(){const content=useContext(ContentContext);if(!content)throw new Error("Website content is missing.");return content;}
export function textKey(value:string){let h=2166136261;for(let i=0;i<value.length;i++){h^=value.charCodeAt(i);h=Math.imul(h,16777619);}return "t"+(h>>>0).toString(16);}
export function SiteText({fallback}:{fallback:React.ReactNode}){const content=useSiteContent();return <>{typeof fallback==="string"?(content.text[textKey(fallback)]??fallback):fallback}</>;}
export function ContentImage({contentId,...props}:React.ImgHTMLAttributes<HTMLImageElement>&{contentId:string}){const content=useSiteContent();const saved=content.images[contentId];return <img {...props} src={saved?.src??props.src} alt={saved?.alt??props.alt}/>;}
