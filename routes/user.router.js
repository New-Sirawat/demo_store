import userController from "../controller/user.controller.js";

const userRouter = (router) =>{

    router.get('/', userController.home)
    router.get('/toy', userController.toy)
    router.get('/new', userController.new) 

    router.get('/user', userController.getUser)
    router.post('/user', userController.createUser)
    router.put('/user', userController.editUser)
    router.delete('/user', userController.deleteUser)

}

export default userRouter;