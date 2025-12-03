import type { FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Login() {
  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // depois vamos chamar /auth/login aqui
    console.log("login submit");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
      <div className="w-full max-w-sm border border-slate-800 rounded-xl p-6 bg-slate-900 shadow">
        <h1 className="text-2xl font-semibold mb-2">Entrar</h1>
        <p className="text-sm text-slate-400 mb-6">
          Use o usuário padrão configurado na API NestJS.
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-1">
            <label className="text-sm" htmlFor="email">
              E-mail
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder="admin@example.com"
              required
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm" htmlFor="password">
              Senha
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••"
              required
            />
          </div>

          <Button type="submit" className="w-full mt-2">
            Entrar
          </Button>
        </form>
      </div>
    </div>
  );
}
