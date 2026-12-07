import type { Comic } from "../types";

interface ComicCardProps {
  comic: Comic;
  onEdit: (comic: Comic) => void;
  onDelete: (comic: Comic) => void;
  onDetails: (comic: Comic) => void;
}

function ComicCard({ comic, onEdit, onDelete, onDetails }: ComicCardProps) {
  return (
    <div className="comic-card">
      {comic.image && (
        <img src={comic.image} alt={comic.title} className="comic-card-image" />
      )}

      <div className="comic-card-content">
        <h3>{comic.title}</h3>
        <p>Author: {comic.author}</p>
        <p>Publisher: {comic.publisher}</p>
        <p>Category: {comic.category}</p>
        <p>Condition: {comic.condition}</p>
        <p className="comic-card-price">Price: EUR {comic.price.toFixed(2)}</p>
        <p>{comic.description}</p>

        <div className="comic-card-actions">
          <button type="button" onClick={() => onDetails(comic)}>
            View Details
          </button>

          <button type="button" onClick={() => onEdit(comic)}>
            Edit
          </button>

          <button
            type="button"
            className="comic-delete-button"
            onClick={() => onDelete(comic)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ComicCard;
