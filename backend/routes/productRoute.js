import express from 'express';
import upload from '../middleware/multer.js'
import { listProducts,addProduct,removeProduct, singleProduct} from '../controllers/productController.js';
import adminAuth from '../middleware/adminAuth.js';

const productRouter = express.Router();

productRouter.post('/add',adminAuth,upload.array("images",4),addProduct);
productRouter.post('/remove',adminAuth,removeProduct);
productRouter.post('/single',singleProduct);
productRouter.get('/list',listProducts) 

export default productRouter