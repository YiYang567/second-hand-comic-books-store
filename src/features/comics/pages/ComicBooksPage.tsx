import { useState } from "react";
import type { Comic } from "../types";
import { mockComics } from "../mockComics";
import ComicList from "../components/ComicList";

function ComicBooksPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPublisher, setSelectedPublisher] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");

  const comics: Comic[] = mockComics;

  const filteredComics = comics.filter((comic) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      comic.title.toLowerCase().includes(search) ||
      comic.author.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "" || comic.category === selectedCategory;

    const matchesPublisher =
      selectedPublisher === "" || comic.publisher === selectedPublisher;

    const matchesCondition =
      selectedCondition === "" || comic.condition === selectedCondition;

    return (
      matchesSearch && matchesCategory && matchesPublisher && matchesCondition
    );
  });

  return (
    <div className="comic-books-page">
      <h2>Comic Books</h2>
      <p>Manage your second-hand comic book catalogue.</p>

      <div className="comic-search">
        <input
          type="text"
          placeholder="Search by comic title or author..."
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
        />
      </div>

      <div className="comic-filters">
        <select
          value={selectedCategory}
          onChange={(event) => setSelectedCategory(event.target.value)}
        >
          <option value="">All Categories</option>
          <option value="Superhero">Superhero</option>
          <option value="Adventure">Adventure</option>
          <option value="Action">Action</option>
        </select>

        <select
          value={selectedPublisher}
          onChange={(event) => setSelectedPublisher(event.target.value)}
        >
          <option value="">All Publishers</option>
          <option value="Marvel">Marvel</option>
          <option value="DC Comics">DC Comics</option>
          <option value="Shueisha">Shueisha</option>
        </select>

        <select
          value={selectedCondition}
          onChange={(event) => setSelectedCondition(event.target.value)}
        >
          <option value="">All Conditions</option>
          <option value="Good">Good</option>
          <option value="Very Good">Very Good</option>
          <option value="Fair">Fair</option>
        </select>
      </div>

      <p>Showing {filteredComics.length} comic book(s)</p>

      <ComicList comics={filteredComics} />
    </div>
  );
}

export default ComicBooksPage;
