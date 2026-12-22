import { Alert, Button, Skeleton } from "@mui/material";
export default function LoadState({ isLoading, error, reload }) {
  if (isLoading)
    return (
      <div role="status" aria-label="Загрузка фотографий">
        <div className="products-grid">
          {[1, 2, 3].map((id) => (
            <Skeleton key={id} variant="rounded" height={350} />
          ))}
        </div>
      </div>
    );
  if (error)
    return (
      <Alert
        severity="error"
        action={
          <Button color="inherit" onClick={reload}>
            Повторить
          </Button>
        }
      >
        {error}
      </Alert>
    );
  return null;
}
