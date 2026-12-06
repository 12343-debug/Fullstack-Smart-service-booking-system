import { Box, Container } from "@mui/material";

const PageWrapper = ({
  children,
  sx,
  containerSx,
  maxWidth = "lg",
  disableContainer = false,
  theme: _theme,
  ...props
}) => {
  const content = disableContainer ? (
    children
  ) : (
    <Container maxWidth={maxWidth} sx={{ position: "relative", zIndex: 1, ...containerSx }}>
      {children}
    </Container>
  );

  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        pt: { xs: 14, md: 16 },
        pb: { xs: 5, md: 7 },
        minHeight: "100vh",
        background: "#f5f5f5",
        ...sx,
      }}
      {...props}
    >
      {content}
    </Box>
  );
};

export default PageWrapper;
