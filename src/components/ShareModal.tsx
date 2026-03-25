import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Copy, Mail, MessageCircle, Twitter } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ShareModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
}

const ShareModal = ({ open, onOpenChange, title = 'My Artlas Route' }: ShareModalProps) => {
  const { toast } = useToast();
  const url = window.location.href;
  const text = `Check out my cultural route: ${title}`;

  const options = [
    {
      label: 'Copy link',
      icon: Copy,
      action: () => {
        navigator.clipboard?.writeText(url);
        toast({ title: 'Link copied', description: 'Paste it anywhere to share.' });
        onOpenChange(false);
      },
    },
    {
      label: 'Email',
      icon: Mail,
      action: () => {
        window.open(`mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text + '\n' + url)}`);
        onOpenChange(false);
      },
    },
    {
      label: 'X / Twitter',
      icon: Twitter,
      action: () => {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`);
        onOpenChange(false);
      },
    },
    {
      label: 'WhatsApp',
      icon: MessageCircle,
      action: () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(text + ' ' + url)}`);
        onOpenChange(false);
      },
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-xl">Share this route</DialogTitle>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-3 mt-2">
          {options.map((opt) => (
            <button
              key={opt.label}
              onClick={opt.action}
              className="flex flex-col items-center gap-2 p-4 rounded-lg border border-border bg-card hover:bg-accent transition-colors"
            >
              <opt.icon size={20} className="text-foreground" />
              <span className="text-sm font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ShareModal;
