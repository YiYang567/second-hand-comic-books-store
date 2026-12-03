import type { Comic } from "../types";
import ComicCard from "./ComicCard";

interface ComicListProps {
  comics: Comic[];
  onEdit: (comic: Comic) => void;
  onDelete: (comic: Comic) => void;
  onDetails: (comic: Comic) => void;
}

function ComicList({ comics, onEdit, onDelete, onDetails }: ComicListProps) {
  if (comics.length === 0) {
    return <p>No comic books available yet.</p>;
  }

  return (
    <div className="comic-list">
      {comics.map((comic) => (
        <ComicCard
          key={comic.id}
          comic={comic}
          onEdit={onEdit}
          onDelete={onDelete}
          onDetails={onDetails}
        />
      ))}
    </div>
  );
}

export default ComicList;
