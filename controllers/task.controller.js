const tasks = require("../models/task");
const User = require("../models/user")

exports.createTask = async (req, resp) => {
  try {
    const { title, description, assignedTo } = req.body;
    if (!title || !description || !assignedTo) {
      return resp.status(400).json({ message: "All fields are required" });
    }

    const userExists = await User.findById(assignedTo);
    if (!userExists) {
      return resp.status(404).json({
        message: "Assigned user not found",
      });
    }

    const data = await tasks.create({
      title,
      description,
      createdBy: req.user.id,
      assignedTo,
    });

    resp.status(201).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.getOwnTask = async (req, resp) => {
  try {
    const userId = req.user.id
    const data = await tasks.find({createdBy : userId});

    if (data.length === 0) {
      return resp.status(400).json({ message: "No data found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.getTaskById = async (req, resp) => {
  try {
    const { id } = req.params;
    const data = await tasks.findById(id);

    if (!data) {
      return resp.status(400).json({ message: "No data found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.updateTask = async (req, resp) => {
  try {
    const { id } = req.params;
    const { title, description } = req.body;
    if (!title || !description) {
      return resp.status(400).json({ message: "All fields are required" });
    }

    const updatedData = { title, description };

    const data = await tasks.findByIdAndUpdate(
      id,
      { $set: updatedData },
      { new: true }
    );

    if (!data) {
      return resp.status(404).json({ message: "No task found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};
