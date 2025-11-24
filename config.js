 require('dotenv').config();

 const config = {
    url:{
       laravelBaseApi: process.env.LARAVEL_BASE_URL,
       nodeBaseApi: process.env.NODE_BASE_URL,
    }
 }

 console.log(config.url.laravelBaseApi);
 module.exports.config;
