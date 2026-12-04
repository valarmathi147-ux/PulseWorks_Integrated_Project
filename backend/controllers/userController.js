const User = require("../models/user");
const bcrypt = require("bcrypt");

exports.createUser = async (req, res) => {
  try {
    const { email, name, password } = req.body;
    if (!email || !name || !password) return res.status(400).json({ success: false, message: "Please provide name, email and password" });
    const normalizedEmail = email.toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ success: false, message: "Email is already registered" });
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ email: normalizedEmail, name, password: hashedPassword, status: true, role: "user" });
    return res.status(201).json({ success: true, message: "User created successfully",
      data: { _id: user._id, name: user.name, email: user.email, role: user.role, status: user.status } });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: "user" }).select("-password").sort({ name: 1 });
    return res.status(200).json({ success: true, data: users, message: "Users fetched successfully" });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.blockUsers = async (req, res) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, message: "Please provide userId" });
    const user = await User.findById(userId);
    if (!user || user.role === "admin") return res.status(404).json({ success: false, message: "User not found" });
    user.status = !user.status;
    await user.save();
    return res.status(200).json({ success: true, message: "User status updated", status: user.status });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.deleteUsers = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) return res.status(400).json({ success: false, message: "Please provide user id" });
    const user = await User.findOneAndDelete({ _id: id, role: "user" });
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    return res.status(200).json({ success: true, message: "User is deleted" });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};

exports.updateProfile = async (req, res) => {
  try {
    const name = (req.body.name || "").trim();
    if (!name) return res.status(400).json({ success: false, message: "Name is required" });
    const user = await User.findByIdAndUpdate(req.user._id, { name }, { new: true }).select("-password");
    return res.status(200).json({ success: true, message: "Profile updated",
      user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (err) { return res.status(500).json({ success: false, message: err.message }); }
};
