import { BaseModel, column } from '@adonisjs/lucid/orm'

export default class Todos extends BaseModel {
  @column({ isPrimary: true })
  declare id: number

  @column()
  declare title: string
}
