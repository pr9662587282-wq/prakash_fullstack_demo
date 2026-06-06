const conn = require('./conn');

conn.query('select * from order',
    (err,result)=>{

        if(err)
        {
            console.error('error excut qury',err);
            return;
        }
        console.log('order',result);




    });

    conn.end();
