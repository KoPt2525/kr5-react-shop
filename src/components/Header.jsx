import {
  AppBar,
  Badge,
  Button,
  IconButton,
  Toolbar,
  Tooltip,
} from "@mui/material";
import DarkMode from "@mui/icons-material/DarkMode";
import LightMode from "@mui/icons-material/LightMode";
import ShoppingBagOutlined from "@mui/icons-material/ShoppingBagOutlined";
import { Link, NavLink } from "react-router-dom";
import { useShop } from "../context/ShopContext";
export default function Header({ mode, onToggleTheme }) {
  const { totals } = useShop();
  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar className="header-inner">
        <Link to="/" className="brand" aria-label="OnlyFollowers — главная">
          Only<span>Followers</span>
          <small>Авторские фотографии</small>
        </Link>
        <nav className="main-nav" aria-label="Основная навигация">
          <Button component={NavLink} to="/" end>
            Главная
          </Button>
          <Button component={NavLink} to="/catalog">
            Каталог
          </Button>
          <Button component={NavLink} to="/order">
            Заявка
          </Button>
        </nav>
        <div className="header-actions">
          <Tooltip title={mode === "light" ? "Тёмная тема" : "Светлая тема"}>
            <IconButton onClick={onToggleTheme} aria-label="Переключить тему">
              {mode === "light" ? <DarkMode /> : <LightMode />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Корзина">
            <IconButton
              component={NavLink}
              to="/cart"
              aria-label={`Корзина: ${totals.count}`}
            >
              <Badge badgeContent={totals.count} color="primary">
                <ShoppingBagOutlined />
              </Badge>
            </IconButton>
          </Tooltip>
        </div>
      </Toolbar>
    </AppBar>
  );
}
