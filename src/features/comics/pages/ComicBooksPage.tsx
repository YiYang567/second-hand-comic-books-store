import { useState } from "react";
import type { Comic } from "../types";
import { mockComics } from "../mockComics";
import ComicList from "../components/ComicList";
import ComicForm from "../components/ComicForm";
import ComicDeleteDialog from "../components/ComicDeleteDialog";
import ComicDetails from "../components/ComicDetails";


function ComicBooksPage() {
  const [comics, setComics] = useState<Comic[]>(mockComics);

  const [showForm, setShowForm] = useState(false);
  const [editingComic, setEditingComic] = useState<Comic | null>(null);
  const [deletingComic, setDeletingComic] = useState<Comic | null>(null);
  const [selectedComic, setSelectedComic] = useState<Comic | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedPublisher, setSelectedPublisher] = useState("");
  const [selectedCondition, setSelectedCondition] = useState("");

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

  function handleAddComic(newComic: Omit<Comic, "id">) {
    const comic: Comic = {
      ...newComic,
      id: Math.max(0, ...comics.map((item) => item.id)) + 1,
    };

    setComics((previous) => [...previous, comic]);
    setShowForm(false);
  }

  function handleEditComic(updatedComic: Omit<Comic, "id">) {
    if (!editingComic) return;

    setComics((previous) =>
      previous.map((comic) =>
        comic.id === editingComic.id
          ? { ...updatedComic, id: editingComic.id }
          : comic,
      ),
    );

    setEditingComic(null);
  }

  function handleDeleteComic() {
    if (!deletingComic) return;

    setComics((previous) =>
      previous.filter((comic) => comic.id !== deletingComic.id),
    );

    setDeletingComic(null);
  }

  function handleCancelForm() {
    setShowForm(false);
    setEditingComic(null);
  }

  return (
    <div className="comic-books-page">
      <h2>Comic Books</h2>
      <p>Manage your second-hand comic book catalogue.</p>

      <button
        type="button"
        onClick={() => {
          setEditingComic(null);
          setShowForm(true);
        }}
      >
        Add Comic
      </button>

      {showForm && (
        <ComicForm onSave={handleAddComic} onCancel={handleCancelForm} />
      )}

      {editingComic && (
        <ComicForm
          key={editingComic.id}
          initialComic={editingComic}
          onSave={handleEditComic}
          onCancel={handleCancelForm}
        />
      )}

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
          {[...new Set(comics.map((comic) => comic.publisher))].map(
            (publisher) => (
              <option key={publisher} value={publisher}>
                {publisher}
              </option>
            ),
          )}
        </select>

        <select
          value={selectedCondition}
          onChange={(event) => setSelectedCondition(event.target.value)}
        >
          <option value="">All Conditions</option>
          <option value="Very Good">Very Good</option>
          <option value="Good">Good</option>
          <option value="Fair">Fair</option>
        </select>
      </div>

      <p>Showing {filteredComics.length} comic book(s)</p>

      <ComicList
        comics={filteredComics}
        onEdit={(comic) => {
          setShowForm(false);
          setSelectedComic(null);
          setEditingComic(comic);
        }}
        onDelete={(comic) => {
          setSelectedComic(null);
          setDeletingComic(comic);
        }}
        onDetails={(comic) => {
          setSelectedComic(comic);
        }}
      />

      {selectedComic && (
        <ComicDetails
          comic={selectedComic}
          onClose={() => setSelectedComic(null)}
        />
      )}

      {deletingComic && (
        <ComicDeleteDialog
          comic={deletingComic}
          onConfirm={handleDeleteComic}
          onCancel={() => setDeletingComic(null)}
        />
      )}
    </div>
  );
}

export default ComicBooksPage;
