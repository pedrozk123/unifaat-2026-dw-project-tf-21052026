import CourseModel from '../../Models/CourseModel.js'

class GetCourseController {
  async handle(req, res) {
    try {
      const { id } = req.params

      const course = await CourseModel.findByPk(id)

      if (!course) {
        return res.status(404).json({
          error: 'Curso não encontrado'
        })
      }

      return res.status(200).json(course)
    } catch (error) {
      return res.status(500).json({
        error: 'Erro ao buscar curso'
      })
    }
  }
}

export default new GetCourseController()