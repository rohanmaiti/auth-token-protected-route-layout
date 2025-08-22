const User = require('../models/user.model');
const { generateToken } = require('../lib/utils');

const handle_login = async (req, res) => {
    const { email, password, userType } = req.body;
    const user = await User.findOne({email, password, userType}); // password should be hashed 
    if (user) {
        const payload = user.toObject();
        delete payload.password;
        generateToken(payload, res);
        res.status(200).json({message: "Login successfull"});
    }
    else {
        res.status(400).json({ message: "Login falied" });
    }
}

const handle_signup = async (req, res) => {
    try {
     const { email, password, userType } = req.body;
     const newUser = new User({
        email,
        password, // should be hashed
        userType
     })
     await newUser.save()
     const payload = newUser.toObject();
     delete payload.password;
     generateToken(payload, res);
     return res.status(200).json({ message: 'Sign up successfull' });
    } catch (error) {
    console.log(error.message);        
    return res.status(400).json( {message: 'Error in signup'} )
    } 
     
}

const check = (req, res) => {
    res.status(200).json( {message: 'Authorised user'} );
}

module.exports = {
    handle_login, 
    handle_signup,
    check
}