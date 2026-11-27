

### Express.js
- It is a Node.js API/Web framework.
- Used to build API
- Minimalist, fast, unopinionated framework.
- It simplifies the HTTP module of node.js

## HTTP Methods
- Get (Read/Fetch)
- Post (Create)
- Put  (update)
- Delete  (Delete)
- PAtch (Partial update)

## Rest API (Representational state transfer) API
JSON.Stringify: js object => json
JSON.Parse: JSON => JS OBJECT


JSON => javaScript  object Notation => Lightweight string format


## LAYERED Architecture

1. API Layer
  a. Routes : Endpoints
  b. Controllers: Request/response
  c. Middlewares: Auth
2. Business Logic Layer
   a. services
3. Data layer
    a. Models: Schemas

## MongoDB
- Non-relational database
- Data are stored in collections & documents
- Database: Main container, all collections and data stored
- collection: Equivalent to table of relational DB
- Document: Equivalent to Row
- Field: Equivalent to Column

## MongoDb queries

- `show dbs`: show list of database
- `use <dnname>`: use existing db or create a new one and use it
- `cls`: Clear screen
- `show collection`: show list of collections

1. create
- `db.users.insetOne({name:"Ram"})`
- `db.users.insetMany([{name:"sita"}, {name:"Gita"}])`

2. Read
- `db.users.find()`
- `db.users.find({age:20})`
- `db.users.findOne({age:20})`

3. update
- `db.users.updateOne({name:"Ram"}, {$set:{age:23}})`

4. Delete
- `db.users.deleteOne({name:"ram"})`

## Complex filters 
1. $eq: db.users.find({name:{$eq:"mina}})
2. $ne:db.users.find({name:{$ne:""mina}})
3. $gt/$gte: db.users.find({age:{$gte:20}})
4. $lt/$lte::db.users.find({age:{$lte:20}})
5. $and:db.users.find({$and:[{name:"mina"}, {age:23}]})
6. $and:db.users.find({$or:[{name:"mina"}, {age:30}]})


a. limit:db.users.find().limit(3)
b. skip: db.users.find().skip(1)
c. sort:db.users.find().sort({name:-1} || ASC (1), desc (-1))

## Mongoose
- ODM (object data modeling)of MongoDb for node.js
- Create schema (properties or rules of a data/entity)
- validate schema
- Create models (usable from of schema ) using schema