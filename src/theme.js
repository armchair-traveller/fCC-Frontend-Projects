import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  typography: {
    fontFamily: '"Inter", Arial, Helvetica, sans-serif',
  },
  components: {
    MuiButton: {
      defaultProps: {
        color: "inherit",
      },
    },
  },
});

export default theme;
