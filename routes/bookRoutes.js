const router = require("express").Router();
const multer = require("multer");
const auth = require("../middleware/authMiddleware");
const { createBook, getBooks, updateBook, deleteBook } = require("../controllers/bookController");

// Multer setup
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// CRUD
router.post("/", auth, upload.single("image"), createBook);
router.get("/", getBooks);
router.put("/:id", auth, updateBook);
router.delete("/:id", auth, deleteBook);

module.exports = router;
