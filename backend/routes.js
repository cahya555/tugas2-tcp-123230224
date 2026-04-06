const express = require("express");
const router = express.Router();
const db = require("./db");

// GET ALL
router.get("/", (req,res)=>{
    db.query("SELECT * FROM notes ORDER BY id DESC",
    (err,result)=>{
        if(err) throw err;
        res.json(result);
    });
});

// GET ONE
router.get("/:id",(req,res)=>{
    db.query("SELECT * FROM notes WHERE id=?",
    [req.params.id],
    (err,result)=>{
        res.json(result[0]);
    });
});

// CREATE
router.post("/",(req,res)=>{
    const {judul, isi} = req.body;
    db.query(
        "INSERT INTO notes (judul, isi) VALUES (?,?)",
        [judul,isi],
        ()=> res.json({message:"Created"})
    );
});

// UPDATE
router.put("/:id",(req,res)=>{
    const {judul, isi} = req.body;
    db.query(
        "UPDATE notes SET judul=?, isi=? WHERE id=?",
        [judul,isi,req.params.id],
        ()=> res.json({message:"Updated"})
    );
});

// DELETE
router.delete("/:id",(req,res)=>{
    db.query(
        "DELETE FROM notes WHERE id=?",
        [req.params.id],
        ()=> res.json({message:"Deleted"})
    );
});

module.exports = router;