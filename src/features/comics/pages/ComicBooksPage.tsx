
import type { Comic } from "../types";
import { mockComics } from "../mockComics";
import ComicList from "../components/ComicList";

function ComicBooksPage() {
  const comics: Comic[] = mockComics;

  return (
    <div className="comic-books-page">
      <h2>Comic Books</h2>
      <p>Manage your second-hand comic book catalogue.</p>

      <ComicList comics={comics} />
    </div>
  );
}

export default ComicBooksPage;
