import User from "../models/user.js"

const userservice = {
    getAllUsers: async () => {
        try {
            const users = await User.find();
            return users;
        } catch (error) {
            console.log("Error fetching users: ", error);
            throw error;
        }
    },

    getUserById: async (id) => {
        try {
            const user = await User.findById(id);
            return user;
        } catch (error) {
            console.log("Error fetching user by ID: ", error);
            throw error;
        }
    },

    createUser: async (userData) => {
        try {
            const user = new User(userData);
            return await user.save();
        } catch (error) {
            console.log("Error creating user: ", error);
            throw error;
        }
    },

    updateUser: async (id, userData) => {
        try {
            const updatedUser = await User.findByIdAndUpdate(id, userData, { new: true });
            return updatedUser;
        } catch (error) {
            console.log("Error updating user: ", error);
            throw error;
        }
    },

    deleteUser: async (id) => {
        try {
            const deletedUser = await User.findByIdAndDelete(id);
            return deletedUser;
        } catch (error) {
            console.log("Error deleting user: ", error);
            throw error;
        }
    }
}


export default userservice;