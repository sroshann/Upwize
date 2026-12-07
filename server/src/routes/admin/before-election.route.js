import expres from 'express'
import { 
    
    addAssociation, addPosition, getAssociations, removeAssociation, 
    getPositions, removePosition, updateAssociation, updatePosition, 
    getOneAssociation, getOnePosition

} from '../../controller/admin/before-election.controller.js'
const router = expres.Router()

// Association
router.post('/association', addAssociation)
router.delete('/association', removeAssociation)
router.get('/association', getAssociations )
router.put('/association', updateAssociation)
router.get('/association/:id', getOneAssociation)

// Position
router.get('/position', getPositions)
router.post('/position', addPosition)
router.delete('/position', removePosition)
router.put('/position', updatePosition)
router.get('/position/:id', getOnePosition)

export default router