'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { Home, ChevronRight, Shield, AlertCircle } from 'lucide-react';

export default function ToolHeader() {
  const pathname = usePathname();
  const pathSegments = pathname.split('/').filter(Boolean);
  
  const breadcrumbs = pathSegments.map((segment, index) => {
    const href = '/' + pathSegments.slice(0, index + 1).join('/');
    const label = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
    return { href, label };
  });

  return (
    <header className="w-full bg-white border-b border-gray-200 sticky top-0 z-50" style={{ fontFamily: 'Sora, sans-serif' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col py-4 gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#0F172A] rounded-xl flex items-center justify-center shadow-lg shadow-[#0F172A]/10">
                <Shield className="w-7 h-7 text-[#38BDF8]" />
              </div>
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold text-[#0F172A] tracking-tight">
                    ShutoffShield
                  </h1>
                  <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-[#38BDF8]/10 text-[#0F172A] border border-[#38BDF8]/20">
                    <span className="w-1.5 h-1.5 bg-[#38BDF8] rounded-full mr-1.5 animate-pulse"></span>
                    Emergency Active
                  </span>
                </div>
                <p className="text-sm text-gray-600 max-w-lg leading-snug">
                  Emergency utility assistance locator that auto-fills applications for low-income
                </p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center gap-3 text-xs text-gray-500 bg-gray-50 px-4 py-2 rounded-lg border border-gray-100">
              <AlertCircle className="w-4 h-4 text-[#38BDF8]" />
              <span>Avoid $150-300 reconnection fees</span>
            </div>
          </div>
          
          <nav className="flex items-center text-sm text-gray-500 mt-1" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li>
                <Link 
                  href="/" 
                  className="hover:text-[#0F172A] flex items-center gap-1.5 transition-colors duration-200 font-medium"
                >
                  <Home className="w-4 h-4" />
                  <span>Home</span>
                </Link>
              </li>
              
              {breadcrumbs.map((crumb, index) => (
                <li key={crumb.href} className="flex items-center">
                  <ChevronRight className="w-4 h-4 mx-1 text-gray-400" />
                  {index === breadcrumbs.length - 1 ? (
                    <span className="text-[#0F172A] font-semibold ml-1">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link 
                      href={crumb.href}
                      className="hover:text-[#0F172A] transition-colors duration-200 ml-1 font-medium"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </div>
    </header>
  );
}