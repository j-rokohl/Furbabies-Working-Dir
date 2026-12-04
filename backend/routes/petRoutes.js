import express from "express";

import {
  getAllPets,
  getPet,
  createPet,
  updatePet,
  deletePet,
} from "../controllers/petController.js";
import {
  checkPet,
  validatePetBody,
} from "../middleware/petMiddleware.js";

const router = express.Router();

// Runs automatically whenever an API route contains :id.
router.param("id", checkPet);

router.route("/").get(getAllPets).post(validatePetBody, createPet);

router
  .route("/:id")
  .get(getPet)
  .patch(validatePetBody, updatePet)
  .delete(deletePet);

export default router;