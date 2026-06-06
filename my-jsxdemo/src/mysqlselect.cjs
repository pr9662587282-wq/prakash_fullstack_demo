const mysql = require("mysql");

const conn = mysql.createConnection({

  host:'localhost',
  user:"root",
  password: '',
  database:"prakash"

});

  // connection checked qury....
    
/*conn.connect((err)=>{

     if(err){
        console.error('error conection mysql',err);
        return;
     }

     console.log('connection mysql ready');*/
//------------------------------------------------


       //  select data query.........

  conn.query('select * from om',
    (err,result)=>{

         if(err) throw err;
           console.warn(result); 
    });
  //-----------------------------------------------


     // insert data query..............
   
       /* conn.query(
          'insert into om (id, nm) values(?,?)',
            ['11','maher'],
            (err,result)=>
            {
                     console.warn('inserted data',result.insertId);
            }

                 // secnd wayyyy.....insert .......

               cnst id -1 ;
               cnst name =abc;
               cnt sql = 'innst innt tablename (id,name) values (?.?)';


);  */           
     //---------------------------------------------------------------
     
     
              // update data.........

    /* conn.query(
      'update om set nm = ? where id =?',
        ['aaaaaa','11'],
        (err,result)=>
        {
                 console.warn('row updated',result.affectedRows);
        }

      );

//---------------------------------------------------------------------





conn.query(
  'delete from om where id= ?',
    ['11'],
    (err,result)=>
    {
             console.warn('row deleted',result.insertId);
    }
  );


*/