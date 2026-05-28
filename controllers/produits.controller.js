const pool=require ('../config/db')

const getListe=async (req , res)=>{
    try{
        const [produits]=await pool.execute (
            'SELECT * FROM produits ORDER BY created_at DESC'
        )
        res.json(produits)
    } catch(err){
        res.status(500).json({message: 'Erreur serveur.', error: err.message})
    }
}

const ajouter= async (req, res)=>{
    try{
        const {nom, prix, quantite , categorie}= req.body

        if (!nom || !prix || !quantite ){
            return res.status(400).json({message: 'Nom, prix et quantite sont obligatoires.'})
        }

        await pool.execute(
            'INSERT INTO produits (nom, prix, quantite, categorie) VALUE (?, ?, ?, ?)',
            [nom, prix, quantite, categorie || null]
        )
        res.status(201).json({message: 'Produit ajoutee avec succes !'})
    }catch(err){
        res.status(500).json({message:'Erreur serveur.', error: err.message})
    }
}
const modifier= async (req,res)=>{
    try{
        const {id}=req.params      //recupere les parametres de l'URL
        const {nom, prix, quantite, categorie}=req.body

        if(!nom || !prix || !quantite){
            return res.status(400).json({message: 'Nom, prix et quantite sont obligatoires.'})
        }
        const [existe]= await pool.execute(
            'SELECT * FROM produits WHERE id = ?', [id]
        )

        if (existe.length===0){
            return res.status(404).json({message:'Produit introuvable.'})
        }
        await pool.execute(
            'UPDATE produits SET nom=?, prix=?, quantite=?, categorie=? WHERE id=?',
            [nom, prix, quantite, categorie || null, id]
        )
        res.json({message:'Produit modifiee avec succes !'})
    }catch(err){
        res.status(500).json({message: 'Erreur serveur.', error:err.message})
    }
}

const supprimer = async (req , res)=>{
    try{
        const {id}= req.params    
        const {nom, prix, quantite, categorie}= req.body

        if (!nom || !prix || !quantite){
            return res.status(400).json({message: 'Nom, prix et quantite sont obligatoires.'})
        }

        const [existe]= await pool.execute(
            'SELECT * FROM produits WHERE id=?', [id]
        )
        if(existe.length===0){
            return res.status(404).json({message: 'Produit introuvable.'})
        }

        await pool.execute('DELETE FROM produits WHERE id =?', [id])
        res.json({message:'Produit supprimee avec succes !'})
    } catch(err){
        res.status(500).json({message: 'Erreur serveur.', error: err.message})
    }
}
module.exports={getListe, ajouter , modifier, supprimer}



 