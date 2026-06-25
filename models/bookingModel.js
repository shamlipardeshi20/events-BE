let { MongoClient, ObjectId } = require("mongodb");
let url = "mongodb://shamlipardeshi09_db_user:shamli09_db_user@ac-ypq0eny-shard-00-00.pfpio3v.mongodb.net:27017,ac-ypq0eny-shard-00-01.pfpio3v.mongodb.net:27017,ac-ypq0eny-shard-00-02.pfpio3v.mongodb.net:27017/?ssl=true&replicaSet=atlas-aajats-shard-0&authSource=admin&appName=Cluster0";
let addBooking=(obj,res)=>
{ 
    let client = new MongoClient(url);
    let db = client.db("shamli");
    let collec = db.collection("events");
    collec.insertOne(obj)
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}
let getAllBooking=(res)=>
{
    let client = new MongoClient(url);
    let db = client.db("shamli");
    let collec = db.collection("events");
    collec.find().toArray()
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}

let updateBooking = (id,data,res)=>
{
let client = new MongoClient(url);
    let db= client.db("shamli");
    let collec=db.collection("events");
    //id
    //data
    collec.updateOne({_id : new ObjectId(id) },{ $set: data})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
    
}
let deleteBooking = (id,res)=>
{
    let client = new MongoClient(url);
    let db = client.db("shamli");
    let collec = db.collection("events");

    collec.deleteOne({_id : new ObjectId(id)})
    .then((result)=>res.send(result))
    .catch((err)=>res.send(err))
    .finally(()=>client.close())
}
module.exports = { addBooking , getAllBooking, updateBooking, deleteBooking };