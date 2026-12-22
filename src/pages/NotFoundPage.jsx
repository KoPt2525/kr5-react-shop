import { Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <div className="not-found">
      <p className="eyebrow">404 / вне кадра</p>
      <Typography component="h1" variant="h2">
        Страница не найдена
      </Typography>
      <p>Кажется, этот момент ещё не снят.</p>
      <Button component={Link} to="/catalog" variant="contained">
        Вернуться в каталог
      </Button>
    </div>
  );
}
