import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 w-100">
      <header className="border-b border-slate-800 px-6 py-4 flex items-center justify-between">
        <h1 className="text-xl font-semibold">GDASH • Dashboard de Clima</h1>
        <span className="text-sm text-slate-400">v0.1.0</span>
      </header>

      <main className="p-6 space-y-6">
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader>
              <CardTitle>Temperatura atual</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">-- °C</p>
              <p className="text-xs text-slate-400">
                Em breve: última leitura da API
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Umidade</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">-- %</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Vento</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">-- km/h</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Condição</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">--</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Insights de IA</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-slate-300">
              Aqui vão aparecer resumos de tendência, alertas e pontuação de
              conforto climático usando os dados históricos de clima.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
