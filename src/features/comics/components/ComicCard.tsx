import type { Comic } from "../types";

interface ComicCardProps {
  comic: Comic;
}

function ComicCard({ comic }: ComicCardProps) {
  return (
    <div className="comic-card">
      <h3>{comic.title}</h3>
      <p>Author: {comic.author}</p>
      <p>Publisher: {comic.publisher}</p>
      <p>Category: {comic.category}</p>
      <p>Condition: {comic.condition}</p>
      <p>Price: €{comic.price.toFixed(2)}</p>
    </div>
  );
}

export default ComicCard;