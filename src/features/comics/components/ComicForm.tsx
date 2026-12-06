import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import type { Comic } from "../types";

interface ComicFormProps {
  onSave: (comic: Omit<Comic, "id">) => void;
  onCancel: () => void;
  initialComic?: Comic;
}

type FormData = Omit<Comic, "id" | "image">;
type FormField = keyof FormData;

function ComicForm({ onSave, onCancel, initialComic }: ComicFormProps) {
  const [formData, setFormData] = useState<FormData>({
    title: initialComic?.title ?? "",
    author: initialComic?.author ?? "",
    publisher: initialComic?.publisher ?? "",
    category: initialComic?.category ?? "",
    condition: initialComic?.condition ?? "",
    price: initialComic?.price ?? 0,
    description: initialComic?.description ?? "",
  });

  function handleChange(
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) {
    const { name, value } = event.target;
    const field = name as FormField;

    setFormData((previous) => ({
      ...previous,
      [field]: field === "price" ? Number(value) : value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSave(formData);
  }

  return (
    <form className="comic-form" onSubmit={handleSubmit}>
      <h3>{initialComic ? "Edit Comic" : "Add New Comic"}</h3>

      <div className="comic-form-grid">
        <div className="comic-form-field">
          <label htmlFor="title">Title</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="comic-form-field">
          <label htmlFor="author">Author</label>
          <input
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            required
          />
        </div>

        <div className="comic-form-field">
          <label htmlFor="publisher">Publisher</label>
          <input
            id="publisher"
            name="publisher"
            value={formData.publisher}
            onChange={handleChange}
            required
          />
        </div>

        <div className="comic-form-field">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Superhero">Superhero</option>
            <option value="Adventure">Adventure</option>
            <option value="Action">Action</option>
          </select>
        </div>

        <div className="comic-form-field">
          <label htmlFor="condition">Condition</label>
          <select
            id="condition"
            name="condition"
            value={formData.condition}
            onChange={handleChange}
            required
          >
            <option value="">Select Condition</option>
            <option value="Very Good">Very Good</option>
            <option value="Good">Good</option>
            <option value="Fair">Fair</option>
          </select>
        </div>

        <div className="comic-form-field">
          <label htmlFor="price">Price (EUR)</label>
          <input
            id="price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            required
          />
        </div>

        <div className="comic-form-field comic-form-description">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="comic-form-actions">
        <button type="submit">
          {initialComic ? "Update Comic" : "Save Comic"}
        </button>
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default ComicForm;
