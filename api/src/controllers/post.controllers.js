const posts = require('../data/posts');


const getAllPosts = (req, res) => { //req es que consultamos (request) y res es la respuesta que enviamos
    res.status(200).json(posts);   //200 indica todo ok
};

module.exports = {
    getAllPosts
};
