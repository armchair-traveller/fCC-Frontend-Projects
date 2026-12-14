import { Link as RouterLink } from "react-router";
import Button from "@mui/material/Button";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";

export default function Footer() {
  return (
    <footer>
      <Button
        component="a"
        href="https://github.com/armchair-traveller/fCC-Frontend-Projects"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub repository"
      >
        <GitHubIcon />
      </Button>

      <Button component={RouterLink} to="/quotes">
        Quotes
      </Button>

      <Button component={RouterLink} to="/previewer">
        M
        <ArrowDownwardIcon sx={{ fontSize: 17 }} />
        Previewer
      </Button>
    </footer>
  );
}
