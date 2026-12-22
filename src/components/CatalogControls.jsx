import {
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { categories } from "../utils/productUtils";
export default function CatalogControls({ filters, onChange, onReset }) {
  return (
    <div className="catalog-controls">
      <div className="filter-fields">
        <TextField
          label="Поиск по названию"
          value={filters.search}
          onChange={(e) => onChange("q", e.target.value)}
          type="search"
          fullWidth
        />
        <FormControl fullWidth>
          <InputLabel id="category-label">Категория</InputLabel>
          <Select
            labelId="category-label"
            label="Категория"
            value={filters.category}
            onChange={(e) => onChange("category", e.target.value)}
          >
            {Object.entries(categories).map(([key, value]) => (
              <MenuItem key={key} value={key}>
                {value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        <FormControl fullWidth>
          <InputLabel id="sort-label">Сортировка</InputLabel>
          <Select
            labelId="sort-label"
            label="Сортировка"
            value={filters.sort}
            onChange={(e) => onChange("sort", e.target.value)}
          >
            {Object.entries({
              default: "По умолчанию",
              "price-asc": "Сначала дешевле",
              "price-desc": "Сначала дороже",
              title: "По названию",
              rating: "По рейтингу",
            }).map(([key, value]) => (
              <MenuItem key={key} value={key}>
                {value}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="filter-toggles">
        <FormControlLabel
          control={
            <Checkbox
              checked={filters.available}
              onChange={(e) =>
                onChange("available", e.target.checked ? "1" : "")
              }
            />
          }
          label="Только в наличии"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={filters.favoritesOnly}
              onChange={(e) =>
                onChange("favorites", e.target.checked ? "1" : "")
              }
            />
          }
          label="Избранное"
        />
        <Button onClick={onReset}>Сбросить фильтры</Button>
      </div>
    </div>
  );
}
