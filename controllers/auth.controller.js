const bcrypt=require('bcryptjs')
const jwt=require('jsonwebtoken')
const pool=require('../config/db')

const register=async (req , res)=>{
    try{
        const {username, password} =req.body
        if(!username || !password){
            return res.status(400).json({message: 'Tous les champs sont obligatoires. '})
        }

        //verifie que la username existe deja
        const [existe]= await pool.execute(
            'SELECT * FROM users WHERE username=?',
            [username]
        )
        if(existe.length>0){
            return res.status(400).json({message: 'Ce username est deja pris.'})
        }

        const hash=await bcrypt.hash(password, 10)
        await pool.execute(
            'INSERT INTO users (username, password) VALUES (?, ?)',
            [username, password]
        )

        res.status(201).json({message: 'Compte cree avec succes !'})
    } catch (err){
        res.status(500).json({message: 'Erreur serveur.', error: err.message})
    }
}

const login= async (req, res)=> {
    try{
        const {username, password}=req.body

        if(!username || !password){
            return res.status(400).json({message: 'Tous les champs sont obligatoires'})
        }

        const [users]= await pool.execute(
            'SELECT * FROM users  WHERE username = ?',
            [username]
        )

        if (users.length===0){
            return res.status(401).json({message: 'Username ou mot de passe incorect'})
        }

        const user=users[0]

        const mdpValide=await bcrypt.compare(password, user.password)
        if(!mdpValide){
            return res.status(401).json({message: 'Username ou mot de passe incorrect .'})
        }

        const token= jwt.sign(
            {user_id: user.id, username: user.username},
            process.env.JWT_SECRET,
            {expiresIn: '24h'}
        )
        res.json({
            message: 'Connectee avec succes !',
            token,
            user : {id:user.id, username: user.username}
        })
    }catch(err){
        res.status(500).json({message : 'Erreur serveur. ', error:err.message})
    }
}
module.exports={register, login}