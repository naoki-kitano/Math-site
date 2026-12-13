import { ProgressProvider } from "../components/Progress";
import Review from "../components/Review";
export const metadata={title:"学習記録"};
export default function Page(){return <ProgressProvider><Review record/></ProgressProvider>;}
