import React from "react";
import { Box, Typography, Link, Stack, IconButton } from "@mui/material";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "#0F2854",
        color: "white",
        py: 4,
        px: { xs: 2, sm: 6 },
        mt: "auto",
        marginTop: '8rem'
      }}
    >
      {/* Links section */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="center"
        spacing={4}
        mb={2}
        alignItems="center"
      >
        <Link href="#" color="inherit" underline="hover">Home</Link>
        <Link href="#" color="inherit" underline="hover">About</Link>
        <Link href="#" color="inherit" underline="hover">Products & Services</Link>
        <Link href="#" color="inherit" underline="hover">Contact</Link>
      </Stack>

      {/* Social icons */}
      <Stack direction="row" justifyContent="center" spacing={2} mb={2}>
        <IconButton color="inherit" href="#"><FacebookIcon /></IconButton>
        <IconButton color="inherit" href="#"><TwitterIcon /></IconButton>
        <IconButton color="inherit" href="#"><InstagramIcon /></IconButton>
      </Stack>

      {/* Copyright */}
      <Typography variant="body2" align="center">
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </Typography>
    </Box>
  );
}
