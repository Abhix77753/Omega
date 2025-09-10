import express from "express";
import path from "path";

const app=express();
const PORT=3000;

app.use(express.static(path.join('.', 'my-omega')));

app.listen(PORT, ()=>console.log(`Server running on http://localhost:${PORT}`));