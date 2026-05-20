import express from 'express'

import ListCourseController from '../../app/Controllers/CourseApi/ListCourseController.js'
import GetCourseController from '../../app/Controllers/CourseApi/GetCourseController.js'
import CreateCourseController from '../../app/Controllers/CourseApi/CreateCourseController.js'
import UpdateCourseController from '../../app/Controllers/CourseApi/UpdateCourseController.js'
import DeleteCourseController from '../../app/Controllers/CourseApi/DeleteCourseController.js'

const router = express.Router()

router.get('/courses', ListCourseController.handle)
router.post('/courses', CreateCourseController.handle)
router.get('/courses/:id', GetCourseController.handle)
router.put('/courses/:id', UpdateCourseController.handle)
router.delete('/courses/:id', DeleteCourseController.handle)

export default router