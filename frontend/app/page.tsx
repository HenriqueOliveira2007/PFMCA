"use client";

import { useState, type FormEvent } from "react";

import Image from "next/image";

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // TODO: Integrar com o serviço de autenticação.
    // Ex.: Auth.js, Supabase Auth ou outro provedor.
  }

  return (
    <main className="min-h-screen bg-white text-[#202B25]">
      <div className="grid min-h-screen lg:grid-cols-2">
        {/* LEFT: LOGIN */}
        <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12 lg:px-16 xl:px-24">
          <div className="w-full max-w-[420px]">
            {/* HEADING */}
            <div className="mb-10">
              <h2 className="text-3xl font-semibold tracking-tight text-[#202B25] sm:text-[34px]">
                Bem-vindo de volta!
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#64776B]">
                Acesse sua conta para acompanhar os experimentos e monitorar o
                desenvolvimento das mudas.
              </p>
            </div>

            {/* LOGIN FORM */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* EMAIL */}
              <div className="space-y-2">
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-[#202B25]"
                >
                  E-mail institucional
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="seu.email@exemplo.com"
                  autoComplete="email"
                  required
                  className="h-12 w-full rounded-lg border border-[#D8E2D8] bg-white px-4 text-sm text-[#202B25] outline-none transition-all placeholder:text-[#A5B0A7] hover:border-[#A9BDAE] focus:border-[#238653] focus:ring-4 focus:ring-[#238653]/10"
                />
              </div>

              {/* PASSWORD */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-medium text-[#202B25]"
                  >
                    Senha
                  </label>

                  <a
                    href="/recuperar-senha"
                    className="text-xs font-medium text-[#238653] transition-colors hover:text-[#174D36]"
                  >
                    Esqueceu sua senha?
                  </a>
                </div>

                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Digite sua senha"
                    autoComplete="current-password"
                    required
                    className="h-12 w-full rounded-lg border border-[#D8E2D8] bg-white px-4 pr-12 text-sm text-[#202B25] outline-none transition-all placeholder:text-[#A5B0A7] hover:border-[#A9BDAE] focus:border-[#238653] focus:ring-4 focus:ring-[#238653]/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={
                      showPassword ? "Ocultar senha" : "Mostrar senha"
                    }
                    className="absolute inset-y-0 right-0 flex items-center px-4 text-[#64776B] transition-colors hover:text-[#238653]"
                  >
                    {showPassword ? (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        className="h-5 w-5"
                      >
                        <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                        <path d="M9.9 5.2A11 11 0 0 1 12 5c5.5 0 9 7 9 7a16 16 0 0 1-3 3.8M6.2 6.2C3.9 7.8 3 12 3 12s3.5 7 9 7c1.2 0 2.3-.3 3.3-.8" />
                      </svg>
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        className="h-5 w-5"
                      >
                        <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </div>

              {/* REMEMBER ME */}
              <div className="flex items-center gap-2">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-[#D8E2D8] accent-[#238653] focus:ring-[#238653]"
                />

                <label
                  htmlFor="remember"
                  className="cursor-pointer text-xs text-[#64776B]"
                >
                  Manter conectado
                </label>
              </div>

              {/* SUBMIT */}
              <button
                type="submit"
                className="flex h-12 w-full items-center justify-center rounded-lg bg-[#238653] text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#174D36] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#238653]/20 active:scale-[0.99]"
              >
                Entrar na plataforma
              </button>
            </form>

            {/* FOOTER */}
            <div className="mt-10 space-y-3 text-center">
              <p className="text-sm text-[#64776B]">
                Acesso destinado à equipe de pesquisa.
              </p>

              <p className="text-xs text-[#9AA69D]">
                Programa de Melhoramento Genético da Cana-de-Açúcar
                <br />
                PMGCA / RIDESA
              </p>
            </div>
          </div>
        </section>

        {/* RIGHT: VISUAL IDENTITY */}
        <section className="relative hidden min-h-screen px-4 lg:block">
          <div className="relative flex h-full min-h-[600px] flex-col overflow-hidden rounded-[24px] bg-[#EAF0E9]">
            {/* IMAGE */}
            <Image
              src="/bg-login.png"
              alt="Mudas de cana-de-açúcar em casa de vegetação"
              fill
              sizes="50vw"
              className="object-cover"
            />

            
          </div>
        </section>
      </div>
    </main>
  );
}
