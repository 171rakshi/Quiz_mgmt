import Test from "../models/Test.js";

export const createTest = async (req, res) => {
  try {
    const test = await Test.create({
      ...req.body,
      createdBy: req.user.id
    });

    res.json(test);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

export const getTests = async (req, res) => {
  try {
    const tests = await Test.find();
    res.json(tests);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};