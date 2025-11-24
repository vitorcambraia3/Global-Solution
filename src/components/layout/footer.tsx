import { Globe, Heart } from 'lucide-react';
import Link from 'next/link';
import { Logo } from '../icons';

export function Footer() {
  return (
    <footer className="w-full border-t bg-card text-card-foreground">
      <div className="container mx-auto py-8 px-4 md:px-6">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="h-6 w-6" />
              <span className="text-lg font-bold">SkillBridge</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Conectando gerações, construindo futuros.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Globe className="h-4 w-4" />
              <span>Alinhado com os Objetivos de Desenvolvimento Sustentável da ONU.</span>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:col-span-2">
            <div className="space-y-2">
              <h4 className="font-semibold">Plataforma</h4>
              <ul className="space-y-1">
                <li><Link href="/dashboard" className="text-sm hover:underline">Dashboard</Link></li>
                <li><Link href="/paths" className="text-sm hover:underline">Trilhas</Link></li>
                <li><Link href="#" className="text-sm hover:underline">Mentores</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Empresa</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-sm hover:underline">Sobre Nós</Link></li>
                <li><Link href="#" className="text-sm hover:underline">Carreiras</Link></li>
                <li><Link href="#" className="text-sm hover:underline">Contato</Link></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold">Legal</h4>
              <ul className="space-y-1">
                <li><Link href="#" className="text-sm hover:underline">Termos de Serviço</Link></li>
                <li><Link href="#" className="text-sm hover:underline">Política de Privacidade</Link></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t pt-4 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} SkillBridge. Todos os direitos reservados. Feito com <Heart className="inline-block h-4 w-4 text-red-500" /> pela comunidade.
        </div>
      </div>
    </footer>
  );
}
