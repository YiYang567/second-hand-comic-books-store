
import type { Comic } from "../types";

interface ComicCardProps {
  comic: Comic;
}

function ComicCard({ comic }: ComicCardProps) {
  return (
    <div className="comic-card">
      {comic.image && (
        <img
          src={comic.image}
          alt={comic.title}
          className="comic-card-image"
        />
      )}

      <div className="comic-card-content">
        <h3>{comic.title}</h3>

        <p>Author: {comic.author}</p>
        <p>Publisher: {comic.publisher}</p>
        <p>Category: {comic.category}</p>
        <p>Condition: {comic.condition}</p>

        <p className="comic-card-price">
          Price: EUR {comic.price.toFixed(2)}
        </p>

        <p>{comic.description}</p>
      </div>
    </div>
  );
}

export default ComicCard;
