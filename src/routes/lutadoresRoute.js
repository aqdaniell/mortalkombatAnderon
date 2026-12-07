import {Router} from 'express';
import * as controller from '../controllers/lutadoresController.js'

const router = Router()

router.get('/', controller.listar);
router.get('/:id', controller.buscar);
router.post('/', controller.criar);

export default router;