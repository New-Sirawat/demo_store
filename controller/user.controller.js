import userservice from "../services/user.service.js";

const userController = {
    home: (req, res) => {
    res.send('Hello World!')
    },

    toy: (req, res) => {
    res.send('Hello Toy')
    },

    new: (req, res) => {
    res.send('Hello new user')
    },

    getUser : async(req, res) => {
        try {
            const { id } = req.query;
            const userId = id || req.body?.id || req.body?._id;
            if (userId) {
                const user = await userservice.getUserById(userId);
                if (!user) {
                    return res.status(404).json({ message: "User not found" });
                }
                return res.status(200).json(user);
            } else {
                const users = await userservice.getAllUsers();
                return res.status(200).json(users);
            }
        } catch (error) {
            console.log("Error fetching users: ", error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    },
    createUser: async(req, res) =>{
        try {
            const newUser = await userservice.createUser(req.body)
            res.status(201).json(newUser);
        } catch (error) {
            console.log("Error creating user: ", error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    },
    editUser: async(req, res) => {
        try {
            const { id } = req.query;
            const userId = id || req.body?.id || req.body?._id;
            if (!userId) {
                return res.status(400).json({ message: "User ID is required" });
            }
            const updatedUser = await userservice.updateUser(userId, req.body);
            if (!updatedUser) {
                return res.status(404).json({ message: "User not found" });
            }
            res.status(200).json(updatedUser);
        } catch (error) {
            console.log("Error updating user: ", error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    },
    deleteUser: async(req, res) => {
        try {
            const { id } = req.query;
            const userId = id || req.body?.id || req.body?._id;
            if (!userId) {
                return res.status(400).json({ message: "User ID is required" });
            }
            const deletedUser = await userservice.deleteUser(userId);
            if (!deletedUser) {
                return res.status(404).json({ message: "User not found" });
            }
            res.status(200).json({ message: "User deleted successfully", deletedUser });
        } catch (error) {
            console.log("Error deleting user: ", error);
            res.status(500).json({ message: "Internal Server Error" });
        }
    }
}

export default userController;