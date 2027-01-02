import { useQuery } from '@tanstack/react-query';
import { getNotes } from '../api/tasky-api';

function NotesPage() {
  const { data: notes = [], isPending } = useQuery({
    queryKey: ['notes'],
    queryFn: getNotes,
  });

  if (isPending) return <p>Loading...</p>;

  return (
    <>
      <h2>My notes</h2>
      {/* TODO 1: map over notes, showing title and body */}
      {/* TODO 2: a form to add a note */}
    </>
  );
}

export default NotesPage;