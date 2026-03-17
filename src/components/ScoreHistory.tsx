import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getScores } from '@/api/client';

interface Score {
  id: number;
  score: number;
  treasure_found: number;
  boxes_opened: number;
  played_at: string;
}

interface ScoreHistoryProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ScoreHistory({ open, onOpenChange }: ScoreHistoryProps) {
  const [scores, setScores] = useState<Score[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setLoading(true);
      getScores()
        .then((data) => setScores(data.scores))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[550px]">
        <DialogHeader>
          <DialogTitle className="text-amber-900">Score History</DialogTitle>
        </DialogHeader>
        {loading ? (
          <p className="text-center py-4 text-amber-700">Loading...</p>
        ) : scores.length === 0 ? (
          <p className="text-center py-4 text-amber-700">No games played yet.</p>
        ) : (
          <div className="max-h-[400px] overflow-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead>Treasure</TableHead>
                  <TableHead>Boxes</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {scores.map((s) => (
                  <TableRow key={s.id}>
                    <TableCell className="text-sm">
                      {new Date(s.played_at + 'Z').toLocaleString()}
                    </TableCell>
                    <TableCell className={s.score >= 0 ? 'text-green-600' : 'text-red-600'}>
                      ${s.score}
                    </TableCell>
                    <TableCell>{s.treasure_found ? 'Yes' : 'No'}</TableCell>
                    <TableCell>{s.boxes_opened}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
