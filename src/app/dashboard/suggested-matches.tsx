'use client';

import { generateSuggestedMatches, SuggestedMatchesOutput } from '@/ai/flows/generate-suggested-matches';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { mentors, userProfile } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Mentor } from '@/lib/types';
import { Star, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MatchDialog } from './match-dialog';
import { Skeleton } from '@/components/ui/skeleton';

type EnrichedMatch = SuggestedMatchesOutput[0] & Partial<Mentor>;

function formatMentorForAI(mentor: Mentor): string {
    return `Name: ${mentor.name}, Title: ${mentor.title}, Skills: ${mentor.skills.join(', ')}, Experience: ${mentor.experience}, Interests: ${mentor.interests.join(', ')}`;
}

export function SuggestedMatches() {
  const [matches, setMatches] = useState<EnrichedMatch[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedMentor, setSelectedMentor] = useState<EnrichedMatch | null>(null);
  const [isMatchDialogOpen, setMatchDialogOpen] = useState(false);

  useEffect(() => {
    const fetchMatches = async () => {
      setLoading(true);
      try {
        const userProfileString = `Skills: ${userProfile.skills.join(', ')}. Career Goals: ${userProfile.careerGoals}`;
        const mentorProfileStrings = mentors.map(formatMentorForAI);

        const result = await generateSuggestedMatches({
          userProfile: userProfileString,
          mentorProfiles: mentorProfileStrings,
        });

        const enrichedMatches = result
          .map((match) => {
            const originalMentor = mentors.find((m) => formatMentorForAI(m) === match.mentorProfile);
            return { ...match, ...originalMentor };
          })
          .sort((a, b) => b.compatibilityScore - a.compatibilityScore);
        
        setMatches(enrichedMatches);
      } catch (error) {
        console.error("Error generating matches:", error);
        // Fallback to showing all mentors if AI fails
        const fallbackMatches = mentors.map(m => ({
          ...m,
          mentorProfile: formatMentorForAI(m),
          compatibilityScore: Math.random() // Assign random score for display
        }));
        setMatches(fallbackMatches);
      } finally {
        setLoading(false);
      }
    };
    fetchMatches();
  }, []);

  const handleMatchClick = (mentor: EnrichedMatch) => {
    setSelectedMentor(mentor);
    setMatchDialogOpen(true);
  };

  if (loading) {
    return <SuggestedMatchesSkeleton />;
  }

  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {matches?.map((mentor) => {
          const mentorImage = PlaceHolderImages.find((img) => img.id === mentor.avatarId);
          return (
            <Card key={mentor.id} className="flex flex-col">
              <CardHeader className="flex flex-row items-start gap-4">
                <Avatar className="h-16 w-16 border">
                  {mentorImage && <AvatarImage src={mentorImage.imageUrl} alt={mentor.name} data-ai-hint={mentorImage.imageHint} />}
                  <AvatarFallback className="text-xl">{mentor.name?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <CardTitle>{mentor.name}</CardTitle>
                  <CardDescription>{mentor.title}</CardDescription>
                  <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-500" />
                    <span>Compatibilidade: <strong>{Math.round(mentor.compatibilityScore * 100)}%</strong></span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{mentor.experience}</p>
                <div className="flex flex-wrap gap-2">
                  {mentor.skills?.slice(0, 4).map((skill) => (
                    <Badge key={skill} variant="secondary">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
              <CardFooter>
                <Button className="w-full" onClick={() => handleMatchClick(mentor)}>
                  <Zap className="mr-2 h-4 w-4" />
                  Conectar
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>
      {selectedMentor && <MatchDialog mentor={selectedMentor} open={isMatchDialogOpen} onOpenChange={setMatchDialogOpen} />}
    </>
  );
}


export function SuggestedMatchesSkeleton() {
    return (
        <div className="grid gap-6 md:grid-cols-2">
            {[...Array(4)].map((_, i) => (
                <Card key={i} className="flex flex-col">
                    <CardHeader className="flex flex-row items-start gap-4">
                        <Skeleton className="h-16 w-16 rounded-full" />
                        <div className="flex-1 space-y-2">
                            <Skeleton className="h-6 w-3/4" />
                            <Skeleton className="h-4 w-1/2" />
                            <Skeleton className="h-4 w-1/3 mt-2" />
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <div className="flex flex-wrap gap-2">
                            <Skeleton className="h-6 w-20 rounded-full" />
                            <Skeleton className="h-6 w-24 rounded-full" />
                            <Skeleton className="h-6 w-16 rounded-full" />
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Skeleton className="h-10 w-full" />
                    </CardFooter>
                </Card>
            ))}
        </div>
    );
}
