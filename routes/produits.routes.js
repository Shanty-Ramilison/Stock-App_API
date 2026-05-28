const express= require('express')
const router= express.Router()

const produitsController=require('../controllers/produits.controller')
const authMiddleware= require('../middlewares/auth.middleware')//pour protection des routes

router.get('/', authMiddleware, produitsController.getListe)
router.post('/', authMiddleware, produitsController.ajouter)
router.put('/:id', authMiddleware, produitsController.modifier)
router.delete('/:id', authMiddleware, produitsController.supprimer)

module.exports=router