
import type { Comic } from "../types";
import ComicCard from "./ComicCard";

interface ComicListProps {
  comics: Comic[];
}

function ComicList({ comics }: ComicListProps) {
  if (comics.length === 0) {
    return <p>No comic books available yet.</p>;
  }

  return (
    <div className="comic-list">
      {comics.map((comic) => (
        <ComicCard key={comic.id} comic={comic} />
      ))}
    </div>
  );
}

export default ComicList;
