

const express =require('express');


const mysql =require('mysql');



const app = express();


app.use(express.json());


const db= mysql.createConnection({


    host:'localhost',
    user:"root",
    password: '',
    database:"prakash"
 

});


const insert =(data ,cb) => {

        db.query('insert into a (id,nm) values(?,?)',
          [data.id,data.nm],cb
    
    
    
    );





};

module.exports ={insert};



