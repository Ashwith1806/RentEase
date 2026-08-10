const User = require("../models/User");

exports.getProfile = async (req, res) => {

    try {

        const user = await User.findByPk(req.user.id, {

            attributes: ["id", "name", "email", "role"]

        });

        if (!user) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        res.json(user);

    }

    catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};