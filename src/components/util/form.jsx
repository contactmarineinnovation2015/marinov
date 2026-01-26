import React, { useState } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import SendIcon from '@mui/icons-material/Send';

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Form submitted!");
    // Here you can call an API or send data somewhere
  };

  return (
    <Paper
      sx={{
        mx: "auto",
        mt: 4,
        p: 4,
        boxShadow: 3,
        borderRadius: 2,
        height: '40rem'
      }}
    >

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 3 }}
      >
        {/* Name Field */}
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          variant="outlined"
          required
          style={{marginTop: 20}}
        />

        {/* Contact Field */}
        <TextField
          label="Contact"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          variant="outlined"
          required
        />

        {/* Contact Field */}
        <TextField
          label="Email"
          name="email"
          value={formData.contact}
          onChange={handleChange}
          variant="outlined"
          required
        />

        {/* Message Field */}
        <TextField
          label="Message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          variant="outlined"
          multiline
          rows={12}
          required
        />

        {/* Submit Button */}
        <Button type="submit" variant="contained" style={{backgroundColor: '#1D546D'}}>
          Send your Query 
          <SendIcon style={{marginLeft: 10}} />
        </Button>
      </Box>
    </Paper>
  );
}
