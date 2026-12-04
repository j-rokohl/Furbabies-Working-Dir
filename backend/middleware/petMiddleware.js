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
                message: "Pet not found!",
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
    
    const { name, species, ageMonths, color, sex, intakeDate, adoptionFee } = req.body;

    if ( isCreate && (!name || !species || ageMonths === undefined || !color || !sex || !intakeDate || adoptionFee === undefined)) {
        return res.status(400).json({
            status: "fail",
            message:
                "name, species, ageMonths, color, sex, intakeDate, and adoptionFee are required.",
        });
    }

    if (ageMonths !== undefined) {
        const numericAge = Number(ageMonths);

        if (Number.isNaN(numericAge) || numericAge < 0) {
            return res.status(400).json({
                status: "fail",
                message: "ageMonths must be a non-negative number.",
            });
        }
    }

    if (adoptionFee !== undefined) {
        const numericFee = Number(adoptionFee);

        if (Number.isNaN(numericFee) || numericFee < 0) {
            return res.status(400).json({
                status: "fail",
                message: "adoptionFee must be a non-negative number.",
            });
        }
    }

    next();
}