import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { AlertCircle, ArrowRight, Briefcase, TrendingDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const problemStats = [
  {
    icon: <TrendingDown className="h-8 w-8 text-destructive" />,
    stat: '40%',
    description: 'dos jovens têm dificuldade em encontrar o primeiro emprego.',
  },
  {
    icon: <Briefcase className="h-8 w-8 text-primary" />,
    stat: '65%',
    description: 'das empresas relatam uma lacuna de habilidades nos candidatos.',
  },
  {
    icon: <AlertCircle className="h-8 w-8 text-yellow-500" />,
    stat: '5 anos',
    description: 'é o tempo médio que as habilidades de um profissional levam para se tornarem obsoletas.',
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-background');
  const solutionImage = PlaceHolderImages.find((img) => img.id === 'solution-image');

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full py-20 md:py-32 lg:py-40 bg-card">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover object-center opacity-10"
          />
        )}
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none font-headline">
                  Conectando Gerações, Construindo Futuros
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl">
                  A ponte inteligente entre experiência e potencial. Encontre o mentor ideal para impulsionar sua carreira com nossa plataforma de IA.
                </p>
              </div>
              <div className="w-full max-w-sm space-y-2">
                <Button asChild size="lg">
                  <Link href="/dashboard">
                    Comece Sua Jornada <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O Problema Section */}
      <section id="problema" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">O Desafio</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">O Mercado de Trabalho em Constante Mudança</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Jovens profissionais enfrentam uma lacuna de habilidades e falta de orientação, enquanto empresas lutam para encontrar talentos preparados para o futuro.
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-2 md:gap-12 lg:grid-cols-3 mt-12">
            {problemStats.map((item, index) => (
              <Card key={index} className="transform transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">
                    {item.icon}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-4xl font-bold">{item.stat}</div>
                  <p className="text-xs text-muted-foreground mt-2">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Nossa Solução Section */}
      <section id="solucao" className="w-full py-12 md:py-24 lg:py-32 bg-card">
        <div className="container mx-auto grid items-center gap-6 px-4 md:px-6 lg:grid-cols-2 lg:gap-10">
          <div className="space-y-4">
            <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">Nossa Solução</div>
            <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline">
              Mentoria Inteligente com <span className="text-primary">SkillBridge</span>
            </h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Nossa IA analisa perfis, habilidades e objetivos para criar conexões significativas. Mentores compartilham experiência, aprendizes desenvolvem as competências do futuro.
            </p>
            <ul className="grid gap-2 py-4">
              <li>
                <CheckIcon className="mr-2 inline-block h-4 w-4" />
                Matchmaking preciso baseado em IA.
              </li>
              <li>
                <CheckIcon className="mr-2 inline-block h-4 w-4" />
                Trilhas de aprendizado personalizadas.
              </li>
              <li>
                <CheckIcon className="mr-2 inline-block h-4 w-4" />
                Desenvolvimento de soft e hard skills.
              </li>
            </ul>
          </div>
          <div className="flex justify-center">
            {solutionImage && (
              <Image
                src={solutionImage.imageUrl}
                width={550}
                height={310}
                alt={solutionImage.description}
                data-ai-hint={solutionImage.imageHint}
                className="mx-auto aspect-video overflow-hidden rounded-xl object-cover object-center sm:w-full lg:order-last"
              />
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function CheckIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
