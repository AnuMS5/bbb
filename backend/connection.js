const mongoose = require('mongoose');

mongoose.connect('mongodb://anums:anusanthosh@ac-oeeb50w-shard-00-00.ly3mda5.mongodb.net:27017,ac-oeeb50w-shard-00-01.ly3mda5.mongodb.net:27017,ac-oeeb50w-shard-00-02.ly3mda5.mongodb.net:27017/?ssl=true&replicaSet=atlas-12q5qy-shard-0&authSource=admin&appName=Cluster0')
  .then(() => console.log('Connected!'))
  .catch((err)=>console.log(err))