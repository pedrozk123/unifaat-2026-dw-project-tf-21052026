import CourseModel from '../../Models/CourseModel.js'

class ListCourseController {
  async handle(req, res) {
    try {
      const courses = await CourseModel.findAll()

      return res.status(200).json(courses)
    } catch (error) {
      return res.status(500).json({
        error: 'Erro ao listar cursos'
      })
    }
  }
}

export default new ListCourseController()