'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  RotateCcw,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';

interface DemoExperienceWrapperProps {
  children: React.ReactNode;
}

export function DemoExperienceWrapper({ children }: DemoExperienceWrapperProps) {
  const [introState, setIntroState] = useState<'showing' | 'transitioning' | 'completed'>('showing');
  const [progress, setProgress] = useState(0);
  const [isWidgetExpanded, setIsWidgetExpanded] = useState(false);

  useEffect(() => {
    const alreadySeen = typeof window !== 'undefined' ? sessionStorage.getItem('mcp_demo_intro_seen') : null;
    const isDirectSubroute = typeof window !== 'undefined' && 
      (window.location.pathname.startsWith('/admin') || window.location.pathname.includes('/login'));

    if (alreadySeen && isDirectSubroute) {
      setIntroState('completed');
      return;
    }

    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 2.5;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setProgress(100);

        setTimeout(() => {
          triggerLayoutReveal();
        }, 500);
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, 35);

    return () => clearInterval(interval);
  }, []);

  const triggerLayoutReveal = () => {
    setIntroState('transitioning');
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('mcp_demo_intro_seen', 'true');
    }
    setTimeout(() => {
      setIntroState('completed');
    }, 600);
  };

  const handleReplayIntro = () => {
    setProgress(0);
    setIntroState('showing');
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 3;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => {
          triggerLayoutReveal();
        }, 400);
      } else {
        setProgress(Math.floor(currentProgress));
      }
    }, 30);
  };

  return (
    <>
      {/* Intro Glassmorphism Overlay */}
      {introState !== 'completed' && (
        <div
          className={`fixed inset-0 z-[9999] flex flex-col items-center justify-center px-4 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            introState === 'transitioning'
              ? 'opacity-0 scale-[0.98] pointer-events-none blur-sm'
              : 'opacity-100 scale-100'
          }`}
          style={{ background: 'transparent' }}
        >
          {/* Box Exclusivamente Vidro / Pure Glassmorphism */}
          <div
            className="relative max-w-md w-full rounded-3xl p-8 border select-none text-center"
            style={{
              background: 'rgba(255, 255, 255, 0.04)',
              backdropFilter: 'blur(36px) saturate(190%)',
              WebkitBackdropFilter: 'blur(36px) saturate(190%)',
              borderColor: 'rgba(255, 255, 255, 0.18)',
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(255, 255, 255, 0.05)',
            }}
          >
            {/* Top Tag Monocromática */}
            <div className="flex justify-center mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[10px] font-mono tracking-wider text-white/80 uppercase">
                <span>PORTFÓLIO · DEMO INTERATIVA</span>
              </div>
            </div>

            {/* Tipografia Principal Limpa */}
            <div className="mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white uppercase">
                MCP Business OS
              </h1>
              <p className="text-xs text-white/60 font-light mt-1.5 leading-relaxed">
                Plataforma Unificada Corporativa
              </p>
            </div>

            {/* Loading Minimalista e Elegante */}
            <div className="space-y-2 mb-6 text-left">
              <div className="flex items-center justify-between text-[11px] font-mono text-white/50 px-0.5">
                <span>
                  {progress < 100 ? 'Inicializando subsistemas...' : 'Ambiente pronto.'}
                </span>
                <span className="text-white/80 font-medium">{progress}%</span>
              </div>

              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden border border-white/10 p-[1px]">
                <div
                  className="h-full bg-gradient-to-r from-white/60 via-white to-white/90 rounded-full transition-all duration-150 shadow-[0_0_10px_rgba(255,255,255,0.4)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>

            {/* Ação Primária em Vidro Puro */}
            <button
              type="button"
              onClick={triggerLayoutReveal}
              className="w-full flex items-center justify-center gap-2 py-3 px-5 rounded-2xl text-xs font-semibold text-white transition-all cursor-pointer border border-white/20 hover:border-white/35 active:scale-[0.98]"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                backdropFilter: 'blur(16px)',
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.25), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.14)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
              }}
            >
              <span>Explorar Demonstração</span>
              <ArrowRight className="w-3.5 h-3.5 text-white/80" />
            </button>
          </div>
        </div>
      )}

      {/* Conteúdo da Aplicação */}
      <div
        className={`w-full min-h-screen transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          introState === 'showing'
            ? 'opacity-0 scale-[0.99] blur-[2px]'
            : introState === 'transitioning'
            ? 'opacity-80 scale-[0.99] blur-[1px]'
            : 'opacity-100 scale-100 blur-0'
        }`}
      >
        {children}
      </div>

      {/* Floating Demo Controller em Vidro Monocromático */}
      <aside
        aria-label="Controles da Demonstração"
        className="fixed bottom-4 right-4 z-[9990] font-mono text-xs select-none"
      >
        <div
          className="rounded-2xl border border-white/15 overflow-hidden transition-all duration-300"
          style={{
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.2)',
          }}
        >
          {/* Header do Widget */}
          <div className="p-2.5 sm:p-3 flex items-center justify-between gap-3">
            <span className="font-medium text-white/90 text-[11px] tracking-wide">
              Modo Demo
            </span>

            <button
              type="button"
              onClick={() => setIsWidgetExpanded(!isWidgetExpanded)}
              className="text-white/60 hover:text-white transition-colors p-1 rounded-lg hover:bg-white/10 cursor-pointer"
              title={isWidgetExpanded ? 'Recolher opções' : 'Expandir atalhos rápidos'}
            >
              {isWidgetExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronUp className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          {/* Atalhos Rápidos da Demo */}
          {isWidgetExpanded && (
            <div className="p-3 pt-0 border-t border-white/10 space-y-1.5">
              <Link
                href="/admin"
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-all text-[11px]"
              >
                <span>Painel Admin</span>
              </Link>

              <Link
                href="/shop"
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-all text-[11px]"
              >
                <span>Loja &amp; Serviços</span>
              </Link>

              <Link
                href="/comunidade"
                className="flex items-center gap-2 p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white border border-white/10 transition-all text-[11px]"
              >
                <span>Comunidade</span>
              </Link>

              <button
                type="button"
                onClick={handleReplayIntro}
                className="w-full flex items-center justify-center gap-1.5 p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/10 text-[10px] transition-all cursor-pointer mt-1"
              >
                <RotateCcw className="w-3 h-3 text-white/70" />
                <span>Rever Entrada</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
