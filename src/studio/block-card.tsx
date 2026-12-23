import { useState } from "react";
import { Plus, Star } from "lucide-react";
import type { LibraryItemMetadata } from "@/types";
import { familyName } from "./families";

export function BlockCard({
  items,
  favorites,
  onFavorite,
  onAdd,
}: {
  items: LibraryItemMetadata[];
  favorites: string[];
  onFavorite: (id: string) => void;
  onAdd: (id: string) => void;
}) {
  const [selected, select] = useState(items[0].id);
  const item = items.find((i) => i.id === selected) ?? items[0];
  const title = items.length > 1 ? familyName(item) : item.name;
  const favorite = favorites.includes(item.id);
  return (
    <div className="panel wc-block-card">
      <div className="wc-row">
        <h3 className="grow">{title}</h3>
        <button
          aria-label={"Favorite " + item.name}
          aria-pressed={favorite}
          data-active={favorite}
          onClick={() => onFavorite(item.id)}
        >
          <Star />
        </button>
      </div>
      {items.length > 1 && (
        <select
          aria-label={title + " variant"}
          value={item.id}
          onChange={(e) => select(e.target.value)}
        >
          {items.map((i) => (
            <option key={i.id} value={i.id}>
              {i.name}
            </option>
          ))}
        </select>
      )}
      <p>{item.description}</p>
      <button aria-label={"Add " + item.name} onClick={() => onAdd(item.id)}>
        <Plus />
        Add
      </button>
    </div>
  );
}
