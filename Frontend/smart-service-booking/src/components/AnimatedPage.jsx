import { Box } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";

const AnimatedPage = ({ children }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return <Box>{children}</Box>;
  }

  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.18, ease: "easeOut" }}
      sx={{ willChange: "opacity, transform" }}
    >
      {children}
    </Box>
  );
};

export default AnimatedPage;
