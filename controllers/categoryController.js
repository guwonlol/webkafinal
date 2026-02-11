const Category = require("../models/Category");

/*
  GET /categories
  Получить все категории (для админа — все, для пользователя — только свои)
*/
exports.getAll = async (req, res) => {
  try {
    const { id, role } = req.user;

    let categories;

    if (role === "admin") {
      categories = await Category.find()
        .populate("createdBy", "username email");
    } else {
      categories = await Category.find({ createdBy: id })
        .populate("createdBy", "username email");
    }

    res.json(categories);

  } catch (error) {
    console.error("Get categories error:", error);
    res.status(500).json({ error: error.message });
  }
};


/*
  GET /categories/my-categories
  Получить только категории текущего пользователя
*/
exports.getUserCategories = async (req, res) => {
  try {
    const { id } = req.user;

    const categories = await Category.find({ createdBy: id })
      .populate("createdBy", "username email");

    res.json(categories);

  } catch (error) {
    console.error("Get user categories error:", error);
    res.status(500).json({ error: error.message });
  }
};


/*
  POST /categories
  Создать новую категорию
*/
exports.create = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { name } = req.body;
    const { id } = req.user;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Category name required" });
    }

    // Проверка на дубликат у текущего пользователя
    const existing = await Category.findOne({
      name: name.trim(),
      createdBy: id
    });

    if (existing) {
      return res.status(400).json({ error: "Category already exists" });
    }

    const category = await Category.create({
      name: name.trim(),
      createdBy: id
    });

    const populatedCategory = await Category.findById(category._id)
      .populate("createdBy", "username email");

    res.status(201).json(populatedCategory);

  } catch (error) {
    console.error("Create category error:", error);
    res.status(500).json({ error: error.message });
  }
};


/*
  DELETE /categories/:id
  Удалить категорию
  Админ может удалить любую, пользователь — только свою
*/
exports.remove = async (req, res) => {
  try {
    const { id: categoryId } = req.params;
    const { id: userId, role } = req.user;

    const category = await Category.findById(categoryId);

    if (!category) {
      return res.status(404).json({ error: "Category not found" });
    }

    if (role !== "admin" && category.createdBy.toString() !== userId) {
      return res.status(403).json({ error: "Not authorized" });
    }

    await Category.findByIdAndDelete(categoryId);

    res.json({ message: "Category deleted successfully" });

  } catch (error) {
    console.error("Delete category error:", error);
    res.status(500).json({ error: error.message });
  }
};
