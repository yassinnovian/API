const express = require("express");
const router = express.Router();
const dosen = require("../controllers/dosenController");

router.get("/", dosen.getAllDosen);
router.get("/:id", dosen.getDosenById);
router.post("/", dosen.createDosen);
router.put("/:id", dosen.updateDosen);
router.delete("/:id", dosen.deleteDosen);

module.exports = router;
