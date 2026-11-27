import type {Metadata} from 'next';
import './globals.css';
export const metadata: Metadata={title:'SPARK PHYSICS 3.0',description:'Learn • Explore • Innovate'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="id"><body>{children}</body></html>}
