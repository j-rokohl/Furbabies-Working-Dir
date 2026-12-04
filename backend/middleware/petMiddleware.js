import { ObjectId } from "mongodb";
import { getPetsCollection } from "../data/mongoClient.js";

export async function checkPet(req, res, next, value) {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                status: "fail",
                message: "Invalid pet ID",
            });
        }
        const pet = await getPetsCollection().findOne({
            _id: new ObjectId(id),
        });

        if (!pet) {
            return res.status(404).json({
                status: "fail",
                message: "pet not found!",
            });
        }

        req.pet = pet;
        next();
    } catch (error) {
        next(error);
    }
}

// Ensure required feilds are sent in POST
export function validatePetBody(req, res, next) {
    const isCreate = req.method === "POST";
    const { name, category, price } = req.body;

    if (isCreate && (!name || !category || price === undefined)) {
        return res.status(400).json({
            status: "fail",
            message: "name, category, and price are required."
        });
    }

    if (price !== undefined) {
        const numericPrice = Number(price);

        if (Number.isNaN(numericPrice) || numericPrice < 0) {
            return res.status(400).json({
                status: "fail",
                message: "Price must be a non-negative number."
            });
        }
    }
    next();
}