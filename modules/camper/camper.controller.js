import Camper from "../camper/camper.model.js";

export const createCamper = async (req, res) => {
  try {
    const { name, type, description, pricePerDay, maxGuests } = req.body;
    const image = req.file ? req.file.path.replace(/\\/g, "/") : "";

    const camper = new Camper({
      name,
      type,
      description,
      pricePerDay,
      maxGuests,
      image,
    });

    await camper.save();
    res.status(201).json({ message: "Camper created successfully", camper });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getAllCampers = async (req, res) => {
  try {
    const { minPrice, maxPrice, guests, type } = req.query;
    const filter = {};

    if (minPrice || maxPrice) {
      filter.pricePerDay = {};
      if (minPrice) filter.pricePerDay.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerDay.$lte = Number(maxPrice);
    }

    if (guests) {
      filter.maxGuests = { $gte: Number(guests) };
    }

    if (type) {
      filter.type = type;
    }

    const campers = await Camper.find(filter).sort({ createdAt: -1 });

    const updatedCampers = campers.map(c => ({
      ...c._doc,
      image: c.image ? `/upload/${c.image.split('/').pop()}` : "/upload/default-camper.png",
    }));

    res.status(200).json(updatedCampers);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const getOneCamper = async (req, res) => {
  try {
    const camper = await Camper.findById(req.params.id);
    if (!camper) {
      return res.status(404).json({ message: "Camper not found" });
    }

    camper.image = camper.image
      ? `${req.protocol}://${req.get("host")}/${camper.image.replace(/\\/g, "/")}`
      : "";

    res.status(200).json(camper);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const updateCamper = async (req, res) => {
  try {
    const { name, type, description, pricePerDay, maxGuests } = req.body;
    const camper = await Camper.findById(req.params.id);
    if (!camper) {
      return res.status(404).json({ message: "Camper not found" });
    }

    camper.name = name || camper.name;
    camper.type = type || camper.type;
    camper.description = description || camper.description;
    camper.pricePerDay = pricePerDay || camper.pricePerDay;
    camper.maxGuests = maxGuests || camper.maxGuests;

    if (req.file) {
      camper.image = req.file.path.replace(/\\/g, "/");
    }

    await camper.save();
    res.status(200).json({ message: "Camper updated successfully", camper });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

export const deleteCamper = async (req, res) => {
  try {
    const camper = await Camper.findByIdAndDelete(req.params.id);
    if (!camper) {
      return res.status(404).json({ message: "Camper not found" });
    }
    res.status(200).json({ message: "Camper deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
