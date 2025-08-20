import { Router } from 'express';


const router = Router()


router.post('/api/task',cadastrarTask)
router.get('/api/task',listarAsTask)

export default router;