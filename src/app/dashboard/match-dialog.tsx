'use client';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Mentor } from '@/lib/types';
import { CheckCircle } from 'lucide-react';

interface MatchDialogProps {
  mentor: Partial<Mentor>;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MatchDialog({ mentor, open, onOpenChange }: MatchDialogProps) {
  const { toast } = useToast();
  const mentorImage = PlaceHolderImages.find((img) => img.id === mentor.avatarId);

  const handleConfirmMatch = () => {
    toast({
      title: "Match realizado com sucesso!",
      description: `Você e ${mentor.name} estão conectados.`,
      action: <CheckCircle className="text-green-500" />,
    });
    onOpenChange(false);
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="h-16 w-16">
              {mentorImage && <AvatarImage src={mentorImage.imageUrl} alt={mentor.name} data-ai-hint={mentorImage.imageHint}/>}
              <AvatarFallback>{mentor.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <AlertDialogTitle>Confirmar Conexão</AlertDialogTitle>
              <AlertDialogDescription>
                Deseja enviar um pedido de mentoria para {mentor.name}?
              </AlertDialogDescription>
            </div>
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction onClick={handleConfirmMatch}>Confirmar</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
