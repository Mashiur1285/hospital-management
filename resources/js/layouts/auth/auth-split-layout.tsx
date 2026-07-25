import { Link } from '@inertiajs/react';
import { Activity } from 'lucide-react';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-8 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col p-10 text-white lg:flex dark:border-r overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-all duration-700" 
                    style={{ backgroundImage: 'url("/images/login-doctor.jpg")' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-cyan-950/90 via-cyan-900/40 to-slate-900/60" />
                
                <Link
                    href={home()}
                    className="relative z-20 flex items-center text-lg font-bold tracking-tight text-white drop-shadow-md hover:opacity-90 transition-opacity"
                >
                    <Activity className="mr-2 size-8 text-cyan-400 drop-shadow-sm" />
                    <span className="bg-gradient-to-r from-white via-slate-100 to-cyan-200 bg-clip-text text-transparent">Hospital Management</span>
                </Link>

                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-4 rounded-2xl border border-white/10 bg-white/10 p-8 backdrop-blur-md shadow-2xl">
                        <p className="text-lg font-medium leading-relaxed text-slate-100">
                            "Connecting healthcare professionals with modern workflows to deliver precision care and improve patient outcomes every day."
                        </p>
                        <footer className="text-sm font-semibold text-cyan-300 flex items-center gap-2">
                            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                            Smart Clinical Solutions
                        </footer>
                    </blockquote>
                </div>
            </div>
            <div className="w-full lg:p-8 flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 via-cyan-50/10 to-blue-50/20">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[420px] bg-white p-8 sm:p-10 rounded-3xl border border-slate-100/80 shadow-2xl shadow-slate-100/40">
                    <Link
                        href={home()}
                        className="relative z-20 flex items-center justify-center lg:hidden"
                    >
                        <Activity className="h-10 text-cyan-600 sm:h-12" />
                    </Link>
                    <div className="flex flex-col items-center gap-2 text-center">
                        <div className="hidden lg:flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-md shadow-cyan-500/20 mb-2">
                            <Activity className="h-6 w-6 text-white" />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
                        <p className="text-sm text-balance text-slate-500">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
