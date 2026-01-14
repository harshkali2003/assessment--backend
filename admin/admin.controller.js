const user = require("../models/user");
const task = require("../models/task");

exports.allUser = async (req, resp) => {
  try {
    const data = await user.find();
    if (data.length === 0) {
      return resp.status(404).json({ message: "No user found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.getUserById = async (req, resp) => {
  try {
    const { id } = req.params;
    const data = await user.findById(id);

    if (!data) {
      return resp.status(404).json({ message: "No user found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.deleteUser = async (req, resp) => {
  try {
    const { id } = req.params;

    const data = await user.findByIdAndDelete(id);

    if (!data) {
      return resp.stratus(404).json({ message: "No user found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.getAllTask = async (req, resp) => {
  try {
    const data = await task.find();
    if (data.length === 0) {
      return resp.status(404).json({ message: "No task found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};

exports.deleteTask = async (req, resp) => {
  try {
    const { id } = req.params;

    const data = await task.findByIdAndDelete(id);

    if (!data) {
      return resp.stratus(404).json({ message: "No task found" });
    }

    resp.status(200).json({ message: "success", data });
  } catch (err) {
    console.log(err);
  }
};
