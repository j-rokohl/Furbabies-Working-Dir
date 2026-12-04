import { getPetsCollection } from "../data/mongoClient.js"


export async function getAllPets(req, res, next) {
    try {
        const pets = await getPetsCollection().find({}).toArray();
        res.status(200).json({
            status: "success",
            results: pets.length,
            requestedAt: req.requestTime,
            data: { pets },
        });
    } catch (error){
        next(error);
    }
}

export function getPet(req, res) {
    res.status(200).json({
        status: "success",
        data: { pet: req.pet },
    });
}

export async function createPet (req, res, next) {
    try {
        const pets = getPetsCollection();

        const newPet = {
            animalId: req.body.animalId,
            name: req.body.name,
            species: req.body.species,
            breed: req.body.breed ?? "",
            ageMonths: Number(req.body.ageMonths),
            ageLabel: req.body.ageLabel,
            color: req.body.color,
            sex: req.body.sex,
            intakeDate: req.body.intakeDate,
            adoptionFee: Number(req.body.adoptionFee),
            status: req.body.status ?? "Available",
            location: req.body.location ?? "Fur-Babies Animal Shelter",
            description: req.body.description ?? "",
            photo: req.body.photo,
        };

        const results = await pets.insertOne(newPet);
        const createPet = await pets.findOne({
            _id: results.insertedId,
        })

        res.status(201).json({
            status: "success",
            data: { pet: createPet},
        });
    } catch (error) {
        next(error);
    }
}

export async function updatePet (req, res, next) {
        try {
            const updates = { ...req.body };
            delete updates._id;
            if (updates.ageMonths !== undefined) {
                updates.ageMonths = Number(updates.ageMonths);
            }
            if (updates.adoptionFee !== undefined) {
                    updates.adoptionFee = Number(updates.adoptionFee);
            }

        await getPetsCollection().updateOne(
            { _id: req.pet._id },
            { $set: updates },
        );

        const updatedPet = await getPetsCollection().findOne({
            _id: req.pet._id,
        });

        res.status(200).json({
            status: "success",
            data: { pet: updatedPet },
        });
    } catch (error) {
        next(error);
    }
}

export async function deletePet (req, res, next) {
    try {
        await getPetsCollection().deleteOne({
            _id: req.pet._id,
        })

        res.status(204).send();
    } catch (error) {
        next(error);
    }
}