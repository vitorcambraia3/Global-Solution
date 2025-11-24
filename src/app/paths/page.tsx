import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { achievements, learningPaths } from '@/lib/data';
import { Cpu, Leaf, Users, Award, Star, Trophy, BadgeCheck, Shield, Calendar } from 'lucide-react';

const icons: { [key: string]: React.ElementType } = {
  Cpu,
  Leaf,
  Users,
  Award,
  Star,
  Trophy,
  BadgeCheck,
  Shield,
};

export default function PathsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight font-headline mb-2">Suas Trilhas de Aprendizado</h1>
        <p className="text-muted-foreground">Continue sua jornada de desenvolvimento e explore novos caminhos.</p>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 mb-16">
        {learningPaths.map((path) => {
          const Icon = icons[path.icon];
          return (
            <Card key={path.id} className="flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
              <CardHeader>
                <div className="flex items-center gap-4">
                  {Icon && <Icon className="w-8 h-8 text-primary" />}
                  <CardTitle>{path.title}</CardTitle>
                </div>
                <CardDescription>{path.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="space-y-2">
                  <Progress value={path.progress} />
                  <p className="text-sm text-muted-foreground">{path.progress}% concluído</p>
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Continuar Trilha</Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      <div>
        <h2 className="text-2xl font-bold tracking-tight font-headline mb-2">Conquistas</h2>
        <p className="text-muted-foreground mb-6">Relembre seus marcos e celebre seu progresso.</p>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {achievements.map((achievement) => {
            const Icon = icons[achievement.icon];
            return (
              <div key={achievement.id} className="flex items-center space-x-4 rounded-lg border bg-card p-4">
                <div className="bg-accent/20 p-3 rounded-full">
                  {Icon && <Icon className="w-6 h-6 text-accent-foreground" />}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium leading-none">{achievement.title}</p>
                  <p className="text-sm text-muted-foreground flex items-center">
                    <Calendar className="w-3 h-3 mr-1.5" />
                    {achievement.date}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
