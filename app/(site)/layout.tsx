import { Header,Footer } from "../components/chrome";
import { MotionSystem } from "../components/experience";
import { ContentProvider } from "../components/content";
import { getSiteContent } from "../../lib/site-content";
import { cookies } from "next/headers";
import { PreviewBanner } from "../components/preview-banner";
export async function generateMetadata(){const {settings}=await getSiteContent();return {icons:{icon:settings.favicon,shortcut:settings.favicon,apple:"/brand/apple-touch-icon.png"},openGraph:{siteName:settings.name,images:[{url:settings.socialImage,width:1200,height:630}]},twitter:{card:"summary_large_image" as const,images:[settings.socialImage]}};}
export default async function SiteLayout({children}:{children:React.ReactNode}){const content=await getSiteContent();const preview=(await cookies()).get("wt-draft-preview")?.value==="1";return <ContentProvider value={content}>{preview?<PreviewBanner/>:null}<a className="skip-link" href="#main">Skip to content</a><Header/>{children}<Footer/><MotionSystem/></ContentProvider>;}
