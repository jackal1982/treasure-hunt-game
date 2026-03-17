import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useAuth } from '@/hooks/useAuth';
import { AuthDialog } from './AuthDialog';
import { ScoreHistory } from './ScoreHistory';

export function UserMenu() {
  const { user, logout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [scoresOpen, setScoresOpen] = useState(false);

  if (!user) {
    return (
      <>
        <Button
          onClick={() => setAuthOpen(true)}
          variant="outline"
          className="border-amber-400 text-amber-900 hover:bg-amber-100"
        >
          Login / Register
        </Button>
        <AuthDialog open={authOpen} onOpenChange={setAuthOpen} />
      </>
    );
  }

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="border-amber-400 text-amber-900 hover:bg-amber-100">
            {user.username}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setScoresOpen(true)}>
            Score History
          </DropdownMenuItem>
          <DropdownMenuItem onClick={logout}>
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ScoreHistory open={scoresOpen} onOpenChange={setScoresOpen} />
    </>
  );
}
