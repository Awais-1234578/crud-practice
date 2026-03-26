const Item = require('./model.js');


const createItem = async (req, res) => {
	try {

		// const existingItem = await Item.findOne({ id: req.body.id });

		// if (existingItem) {
		// 	return res.status(400).json({
		// 		error: "Item with this ID already exists"
		// 	});
		// }

		const item = new Item(req.body);

		await item.save();

		res.status(201).json(item);

	} catch (err) {
		res.status(400).json({ error: err.message });
	}
};
const getItemById = async (req, res) => {

 try {

    
  const item = await Item.findOne({ id: req.params.id });

  if (!item) {
   return res.status(404).json({ error: "Item not found" });
  }

  res.json(item);

 } catch (err) {

  res.status(500).json({ error: err.message });

 }

};

const updateItem = async (req, res) => {
	try {
        console.log("req. prarams id", req.params.id)
        const isItem = await Item.findById(req.params.id);
        console.log("found this item: ", isItem)
		const item = await Item.findOneAndUpdate(
            { _id: req.params.id },
            req.body,
			{ new: true }
		);

		if (!item) return res.status(404).json({ error: "Item not found" });

		res.json(item);

	} catch (err) {
		res.status(400).json({ error: err.message });
	}
};
const deleteItem = async (req, res) => {
    try {
        // 1. Correct method name: findByIdAndDelete
        // 2. Mongoose automatically maps the string ID to the _id field
        console.log("req. prarams id", req.params.id)
        const item = await Item.findByIdAndDelete(req.params.id);

        if (!item) {
            return res.status(404).json({ error: "Item not found" });
        }

        res.json({ message: "Item deleted successfully" });

    } catch (err) {
        // 500 is good for server/database errors
        res.status(500).json({ error: err.message });
    }
};
const getItems = async (req, res) => {
	try {
        
		const items = await Item.find();
		res.json(items);
	} catch (err) {
		res.status(500).json({ error: err.message });
	}
};


module.exports = {
	createItem,
	getItemById,
	updateItem,
	deleteItem,
	getItems
};

