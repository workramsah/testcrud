import express from "express"
import prisma from "../lib/prisma.js"
const router = express.Router()

router.get("/", async(req,res)=>{
   const user = await prisma.user.findMany();
   
    res.send(user)
})
router.post("/", async(req,res)=>{
   const body = req.body
   const user = await prisma.user.create({
    data:{
        name:body.name,
        email:body.email
    }
   })
   
    res.send(user)
})

router.get("/:id",async(req,res)=>{
    const id  = req.params.id
    const user = await prisma.user.findUnique({
        where:{id:Number(id)},
        
    })
 res.send(user)
})

router.put("/:id",async(req,res)=>{
    const id = req.params.id
    const body = req.body
    const user = await prisma.user.findUnique({
        where:{id:Number(id)}
    })

    if(!user){
        res.send("not found")
    }

    const updateuser = await prisma.user.update({
        where:{id:Number(id)},
        data:{
            name:body.name,
            email:body.email
        }
    })

    res.send(updateuser)
})

router.delete("/:id",async(req,res)=>{
const id = req.params.id
const user = await prisma.user.delete({
    where:{id:Number(id)}
})
res.send(user)
})

export default router