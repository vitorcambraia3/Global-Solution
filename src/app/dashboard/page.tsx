import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { userProfile } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import { SuggestedMatches, SuggestedMatchesSkeleton } from './suggested-matches';

export default function DashboardPage() {
  const userImage = PlaceHolderImages.find((img) => img.id === 'user-avatar');

  return (
    <div className="container mx-auto p-4 md:p-8">
      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main content: Matches */}
        <div className="lg:col-span-2 space-y-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline">Seja bem-vindo, {userProfile.name.split(' ')[0]}!</h1>
            <p className="text-muted-foreground">Aqui estão suas sugestões de mentores.</p>
          </div>
          
          <Suspense fallback={<SuggestedMatchesSkeleton />}>
            <SuggestedMatches />
          </Suspense>
        </div>

        {/* Sidebar: Profile and Paths */}
        <aside className="space-y-8">
          {/* User Profile Card */}
          <Card className="overflow-hidden">
            <CardHeader className="bg-muted/30 p-4 flex-row items-center gap-4">
              <Avatar className="h-16 w-16 border-2 border-background">
                {userImage && <AvatarImage src={userImage.imageUrl} alt={userProfile.name} data-ai-hint={userImage.imageHint} />}
                <AvatarFallback className="text-xl">{userProfile.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div>
                <CardTitle className="text-lg">{userProfile.name}</CardTitle>
                <CardDescription>Aprendiz</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="p-4 space-y-4">
              <div>
                <h4 className="text-sm font-semibold mb-2">Minhas Habilidades</h4>
                <div className="flex flex-wrap gap-2">
                  {userProfile.skills.map(skill => (
                    <div key={skill} className="text-xs bg-primary/10 text-primary-foreground-muted px-2 py-1 rounded-full">{skill}</div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-semibold mb-2">Progresso Geral</h4>
                 <Progress value={userProfile.progress} className="h-2" />
                 <p className="text-xs text-muted-foreground mt-1">{userProfile.progress}% completo</p>
              </div>
            </CardContent>
          </Card>

          {/* Explore Paths Card */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle>Explore Novas Trilhas de Aprendizado</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Expanda seus horizontes e adquira novas competências com nossos guias de carreira.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="secondary" className="w-full">
                <Link href="/paths">
                  Explorar Trilhas <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
